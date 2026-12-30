#!/usr/bin/env node
/**
 * Compares official council pages in data/works-watch-urls.json against
 * saved text snapshots in data/works-snapshots/.
 *
 * Never publishes automatically. Outputs a Markdown diff summary for a
 * GitHub Issue when genuine page changes are detected.
 *
 * Usage:
 *   node scripts/watch-works.mjs [--dry-run] [--update-snapshots] [--report /tmp/works-diff.md]
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const URLS_FILE = path.join(ROOT, 'data', 'works-watch-urls.json');
const SNAPSHOTS_DIR = path.join(ROOT, 'data', 'works-snapshots');
const USER_AGENT = 'AResidentsGuideToHove/1.0 (+https://aresidentsguidetohove.vercel.app)';

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const updateSnapshots = args.includes('--update-snapshots');
const reportIdx = args.indexOf('--report');
const reportPath = reportIdx >= 0 ? args[reportIdx + 1] : null;

function isWafOrChallenge(html, status) {
  if (status < 200 || status >= 300) return `HTTP ${status}`;
  if (
    /incapsula|_Incapsula_Resource|Request unsuccessful\. Incapsula incident ID|cf-browser-verification|Just a moment\.\.\./i.test(
      html
    )
  ) {
    return 'WAF or bot challenge page';
  }
  return null;
}

function htmlToPlainLines(html) {
  const mainMatch = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  const body = mainMatch ? mainMatch[1] : html;
  const cleaned = body
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '\n')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '\n')
    .replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, '\n')
    .replace(/<!--[\s\S]*?-->/g, '\n')
    .replace(/<\/(?:p|div|li|h[1-6]|tr|section|article|br)>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&rsquo;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>');

  return cleaned
    .split('\n')
    .map((line) => line.replace(/\s+/g, ' ').trim())
    .filter((line) => line.length > 0);
}

function diffLines(oldLines, newLines) {
  const oldSet = new Set(oldLines);
  const newSet = new Set(newLines);
  const added = newLines.filter((l) => !oldSet.has(l));
  const removed = oldLines.filter((l) => !newSet.has(l));
  return { added, removed };
}

async function fetchPage(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': USER_AGENT,
        Accept: 'text/html,application/xhtml+xml',
      },
      redirect: 'follow',
      signal: controller.signal,
    });
    const html = await res.text();
    return { status: res.status, html };
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  const targets = JSON.parse(await fs.readFile(URLS_FILE, 'utf8'));
  await fs.mkdir(SNAPSHOTS_DIR, { recursive: true });

  const changedSections = [];
  const blockedNotes = [];

  for (const target of targets) {
    const snapPath = path.join(SNAPSHOTS_DIR, `${target.id}.txt`);
    let prevText = null;
    try {
      prevText = await fs.readFile(snapPath, 'utf8');
    } catch {
      prevText = null;
    }

    let fetched;
    try {
      fetched = await fetchPage(target.url);
    } catch (err) {
      blockedNotes.push(`- ${target.title} (${target.url}): fetch error (${err.message})`);
      continue;
    }

    const blockedReason = isWafOrChallenge(fetched.html, fetched.status);
    if (blockedReason) {
      blockedNotes.push(`- ${target.title} (${target.url}): ${blockedReason} (check manually)`);
      continue;
    }

    const nextLines = htmlToPlainLines(fetched.html);
    const nextText = `${nextLines.join('\n')}\n`;

    if (prevText === null) {
      if (!dryRun && updateSnapshots) {
        await fs.writeFile(snapPath, nextText, 'utf8');
      }
      changedSections.push(
        `### ${target.title} (new baseline)\nURL: ${target.url}\nLines captured: ${nextLines.length}\n`
      );
      continue;
    }

    if (prevText !== nextText) {
      const oldLines = prevText.split('\n').filter(Boolean);
      const { added, removed } = diffLines(oldLines, nextLines);
      if (added.length > 0 || removed.length > 0) {
        const snippet = [
          `### ${target.title}`,
          `Project: \`${target.project}\` · URL: ${target.url}`,
          '',
          added.length
            ? `**Added (${added.length} line(s)):**\n${added.slice(0, 15).map((l) => `+ ${l}`).join('\n')}`
            : '_No added lines._',
          '',
          removed.length
            ? `**Removed (${removed.length} line(s)):**\n${removed.slice(0, 15).map((l) => `- ${l}`).join('\n')}`
            : '_No removed lines._',
          '',
        ].join('\n');
        changedSections.push(snippet);
      }
      if (!dryRun && updateSnapshots) {
        await fs.writeFile(snapPath, nextText, 'utf8');
      }
    }
  }

  const today = new Date().toISOString().slice(0, 10);
  const lines = [
    `# Weekly Works Watcher Report (${today})`,
    '',
    'Review any genuine changes below and update `src/data/works.ts` manually if needed. This script never publishes automatically.',
    '',
  ];

  if (changedSections.length > 0) {
    lines.push('## Pages with changes', '', ...changedSections);
  } else {
    lines.push('## Pages with changes', '', 'No content changes detected on accessible pages.', '');
  }

  if (blockedNotes.length > 0) {
    lines.push('## Pages requiring manual check (WAF / HTTP error)', '', ...blockedNotes, '');
  }

  const report = lines.join('\n');
  console.log(report);

  if (reportPath) {
    await fs.writeFile(reportPath, report, 'utf8');
  }

  if (process.env.GITHUB_OUTPUT) {
    const hasChanges = changedSections.length > 0 ? 'true' : 'false';
    await fs.appendFile(process.env.GITHUB_OUTPUT, `has_changes=${hasChanges}\n`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
