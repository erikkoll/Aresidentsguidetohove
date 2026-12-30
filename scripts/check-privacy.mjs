#!/usr/bin/env node
/**
 * Verifies:
 * 1. .gitignore explicitly excludes the source PDF and archive.
 * 2. Zero personal/flat-specific leaks exist across src/, public/, scripts/, .github/, and dist/.
 * 3. src/data/hove-pulse.json stores ONLY headline metadata (no descriptions/article bodies).
 * 4. All internal href/src/anchor links in dist/ resolve cleanly.
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const BANNED_PATTERNS = [
  { label: 'Flat number (14a-14d)', re: /\b14[abcd]\b/i },
  { label: 'Building number (Number 14 / No. 14)', re: /\b(?:number|no\.?)\s*14\b/i },
  { label: 'Private postcode (BN3 2PH/2PD)', re: /\bbn3\s*2p[hd]\b/i },
  { label: 'Private postcode (BN3 2LG)', re: /\bbn3\s*2lg\b/i },
  { label: 'Personal origin (Clapham)', re: /\bclapham\b/i },
  { label: 'Personal vet note (Vetcall)', re: /\bvetcall\b/i },
  { label: 'Personal vet note (Coastway Vets)', re: /\bcoastway\s+vets\b/i },
  { label: 'Pet microchip note', re: /\bmicrochip(?:ping|ped)?\b/i },
  { label: 'Pet note (cat/cats)', re: /\bcats?\b/i },
  { label: 'Personal insurer (BUPA)', re: /\bbupa\b/i },
  { label: 'Personal insurer (WPA)', re: /\bwpa\b/i },
  { label: 'Employer dental cover note', re: /private dental cover/i },
  { label: 'Personal appliance wish list', re: /wish list/i },
  { label: 'Source PDF title leak', re: /welcome guide \(2nd edition\)/i },
];

const TEXT_EXTS = new Set(['.astro', '.ts', '.tsx', '.js', '.mjs', '.css', '.json', '.html', '.yml', '.yaml', '.xml', '.txt', '.svg', '.md']);
const SCAN_DIRS = ['src', 'public', 'scripts', '.github', 'dist'];
const ALLOWED_PULSE_KEYS = new Set(['id', 'title', 'publishedAt', 'link', 'source', 'category']);

async function walkFiles(dir) {
  const results = [];
  let entries;
  try {
    entries = await fs.readdir(dir, { withFileTypes: true });
  } catch {
    return results;
  }
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...(await walkFiles(full)));
    } else if (entry.isFile()) {
      results.push(full);
    }
  }
  return results;
}

async function exists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function main() {
  const errors = [];

  // 1. Check .gitignore
  const gitignorePath = path.join(ROOT, '.gitignore');
  if (!(await exists(gitignorePath))) {
    errors.push('.gitignore is missing!');
  } else {
    const gi = await fs.readFile(gitignorePath, 'utf8');
    if (!gi.includes('Fourth Avenue - Welcome Guide (2nd edition).pdf')) {
      errors.push('.gitignore does not explicitly exclude "Fourth Avenue - Welcome Guide (2nd edition).pdf"');
    }
    if (!gi.includes('Hove_Guide.zip')) {
      errors.push('.gitignore does not explicitly exclude "Hove_Guide.zip"');
    }
  }

  // 2. Privacy scan across project files
  for (const dirName of SCAN_DIRS) {
    const dirPath = path.join(ROOT, dirName);
    const files = await walkFiles(dirPath);
    for (const file of files) {
      const rel = path.relative(ROOT, file);
      // Skip this audit script itself since it defines the regexes
      if (rel === 'scripts/check-privacy.mjs') continue;
      if (!TEXT_EXTS.has(path.extname(file).toLowerCase())) continue;

      const content = await fs.readFile(file, 'utf8');
      for (const { label, re } of BANNED_PATTERNS) {
        const m = content.match(re);
        if (m) {
          errors.push(`PRIVACY LEAK [${label}] "${m[0]}" in ${rel}`);
        }
      }
    }
  }

  // 3. Verify hove-pulse.json schema (no article bodies or descriptions)
  const pulsePath = path.join(ROOT, 'src/data/hove-pulse.json');
  if (!(await exists(pulsePath))) {
    errors.push('src/data/hove-pulse.json is missing');
  } else {
    const pulse = JSON.parse(await fs.readFile(pulsePath, 'utf8'));
    if (!Array.isArray(pulse.items) || pulse.items.length === 0) {
      errors.push('src/data/hove-pulse.json has no items');
    } else {
      for (const item of pulse.items) {
        for (const k of Object.keys(item)) {
          if (!ALLOWED_PULSE_KEYS.has(k)) {
            errors.push(`Unexpected key "${k}" in hove-pulse.json item "${item.id}"`);
          }
        }
        if (typeof item.link !== 'string' || !item.link.startsWith('https://')) {
          errors.push(`Invalid outbound link in hove-pulse.json item "${item.id}"`);
        }
      }
    }
  }

  // 4. Verify internal links & assets in dist/
  const distDir = path.join(ROOT, 'dist');
  if (!(await exists(distDir))) {
    errors.push('dist/ directory missing — run npm run build first');
  } else {
    const distFiles = await walkFiles(distDir);
    const htmlFiles = distFiles.filter((f) => f.endsWith('.html'));

    for (const file of htmlFiles) {
      const rel = path.relative(distDir, file);
      const html = await fs.readFile(file, 'utf8');

      const ids = new Set();
      for (const m of html.matchAll(/\bid="([^"]+)"/g)) {
        ids.add(m[1]);
      }

      // Check href & src
      for (const m of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
        const target = m[1];
        if (
          target.startsWith('http://') ||
          target.startsWith('https://') ||
          target.startsWith('mailto:') ||
          target.startsWith('tel:') ||
          target.startsWith('data:')
        ) {
          continue;
        }

        if (target.startsWith('#')) {
          const anchor = target.slice(1);
          if (anchor && !ids.has(anchor)) {
            errors.push(`Broken anchor "${target}" in dist/${rel}`);
          }
          continue;
        }

        if (target.startsWith('/')) {
          const [pathPart, hashPart] = target.split('#');
          const clean = pathPart.replace(/^\//, '');
          const candidateFile = path.join(distDir, clean);
          const candidateIndex = path.join(distDir, clean, 'index.html');
          const targetFile = (await exists(candidateIndex))
            ? candidateIndex
            : (await exists(candidateFile))
              ? candidateFile
              : null;

          if (!targetFile) {
            errors.push(`Broken internal link "${target}" in dist/${rel}`);
            continue;
          }

          if (hashPart && targetFile.endsWith('.html')) {
            const targetHtml = await fs.readFile(targetFile, 'utf8');
            if (!targetHtml.includes(`id="${hashPart}"`)) {
              errors.push(`Broken cross-page anchor "${target}" in dist/${rel}`);
            }
          }
        }
      }
    }
  }

  if (errors.length > 0) {
    console.error('Audit FAILED:');
    for (const err of errors) console.error('  ✗', err);
    process.exit(1);
  }

  console.log('Audit PASSED:');
  console.log('  ✓ .gitignore excludes source PDF and zip archive');
  console.log('  ✓ Zero personal or flat-specific leaks found across source & dist/');
  console.log('  ✓ hove-pulse.json schema contains headlines, dates, and outbound links only');
  console.log('  ✓ All internal links, assets, and anchors in dist/ resolve cleanly');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
