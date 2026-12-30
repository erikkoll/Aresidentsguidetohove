#!/usr/bin/env node
/**
 * Fetches recent BN3 planning applications from PlanIt (free, donation-run)
 * and prepares draft entries for editor review in a Pull Request.
 *
 * PlanIt etiquette:
 * - At most one request per minute.
 * - Identify this site in the User-Agent header.
 * - Respect Retry-After on HTTP 429 / 503.
 * - Remember seen references in src/data/planning-seen.json because entries
 *   can arrive up to a couple of weeks late.
 * - Street name only (no house/flat numbers), proposal in 15 plain words at
 *   most, never include applicant names.
 *
 * Usage:
 *   node scripts/fetch-planning-notices.mjs [--dry-run] [--report /tmp/planning-pr.md]
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const NOTICES_PATH = path.join(ROOT, 'src', 'data', 'planning-notices.json');
const SEEN_PATH = path.join(ROOT, 'src', 'data', 'planning-seen.json');

const PLANIT_URL =
  'https://www.planit.org.uk/api/applics/json?auth=Brighton&pcode=BN3+3YU&krad=1.5&recent=30&pg_sz=100';
const FALLBACK_REGISTER_URL =
  'https://planningapps.brighton-hove.gov.uk/online-applications/';
const USER_AGENT =
  'AResidentsGuideToHove/1.0 (+https://aresidentsguidetohove.vercel.app)';
const MAX_NOTICES_STORED = 25;

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const reportIdx = args.indexOf('--report');
const reportPath = reportIdx >= 0 ? args[reportIdx + 1] : null;

const STREET_SUFFIXES =
  '(?:Road|Street|Avenue|Drive|Villas|Gardens|Square|Crescent|Place|Terrace|Lane|Close|Way|Mews|Walk|Esplanade|Parade|Grove|Court|Hill|Rise|Row|Green|Park|Quay|Wharf|Broadway|Kingsway)';

function extractStreetOnly(rawAddress) {
  if (!rawAddress || typeof rawAddress !== 'string') return 'Hove (BN3)';

  let cleaned = rawAddress
    .replace(/\bBN\d{1,2}\s*\d[A-Z]{2}\b/gi, '')
    .replace(/\b(?:Hove|Brighton|Portslade|East Sussex|West Sussex)\b/gi, '')
    .replace(/\s+/g, ' ')
    .replace(/,\s*,+/g, ',')
    .trim()
    .replace(/^[,.\-\s]+|[,.\-\s]+$/g, '');

  // Prefer an explicit street-name match (e.g. "Haddington Street", "The Drive", "Kingsway")
  const streetMatch = cleaned.match(
    new RegExp(
      `\\b(?:(?:The|Old|New|Upper|Lower|North|South|East|West|First|Second|Third|Fourth|Grand|St\\.?|Saint)\\s+)?[A-Z][a-zA-Z'\\-]*(?:\\s+[A-Z][a-zA-Z'\\-]*){0,2}\\s+${STREET_SUFFIXES}\\b|\\bKingsway\\b`,
      'i'
    )
  );
  if (streetMatch) {
    return streetMatch[0]
      .replace(/^\d+[a-z]?(?:\s*[-–]\s*\d+[a-z]?)?\s+/i, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // Fallback: strip leading flat/unit/floor/house numbers
  const fallback = cleaned
    .replace(
      /\b(?:Flat|Unit|Basement|Ground|First|Second|Third|Fourth|Top|Lower|Upper|Rear|Front)\s*(?:Floor|Flat|Unit)?\s*\d*[a-z]?\b/gi,
      ''
    )
    .replace(/\b\d+[a-z]?(?:\s*[-–/]\s*\d+[a-z]?)?\b/gi, '')
    .replace(/[,]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  return fallback || 'Hove (BN3)';
}

function condenseProposal(rawDescription) {
  if (!rawDescription || typeof rawDescription !== 'string') {
    return 'Planning application (check council register for full details).';
  }

  let text = rawDescription
    .replace(/[—–]/g, ' ')
    .replace(/[~≈]/g, 'about ')
    .replace(/\b(?:applicant|agent)\s*:[^.;]+/gi, '')
    .replace(/\b(?:Mr|Mrs|Ms|Miss|Dr)\s+[A-Z][a-z]+(?:\s+[A-Z][a-z]+)?\b/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  // Strip trailing full stop before word counting
  text = text.replace(/\.+$/, '').trim();
  const words = text.split(/\s+/).filter(Boolean);
  const clipped = words.slice(0, 15).join(' ');
  const final = clipped.replace(/[,;:\-]+$/, '').trim();
  return final ? `${final}.` : 'Planning application (check council register for full details).';
}

function parseRetryAfterSeconds(headerValue) {
  if (!headerValue) return 60;
  const asNum = Number(headerValue);
  if (Number.isFinite(asNum) && asNum > 0) return Math.max(60, Math.ceil(asNum));
  const asDate = Date.parse(headerValue);
  if (Number.isFinite(asDate)) {
    const diff = Math.ceil((asDate - Date.now()) / 1000);
    return Math.max(60, diff);
  }
  return 60;
}

async function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchPlanItOnce() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 25000);
  try {
    return await fetch(PLANIT_URL, {
      headers: {
        'User-Agent': USER_AGENT,
        Accept: 'application/json',
      },
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timer);
  }
}

async function fetchPlanItWithBackoff() {
  let res = await fetchPlanItOnce();
  if (res.status === 429 || res.status === 503) {
    const waitSec = parseRetryAfterSeconds(res.headers.get('retry-after'));
    console.warn(`PlanIt returned HTTP ${res.status}; waiting ${waitSec}s before single retry.`);
    await sleep(waitSec * 1000);
    res = await fetchPlanItOnce();
  }
  if (!res.ok) {
    throw new Error(`PlanIt API request failed with HTTP ${res.status}`);
  }
  return res.json();
}

async function main() {
  const seenData = JSON.parse(await fs.readFile(SEEN_PATH, 'utf8'));
  const seenSet = new Set(Array.isArray(seenData.seen) ? seenData.seen : []);
  const existingNotices = JSON.parse(await fs.readFile(NOTICES_PATH, 'utf8'));

  const payload = await fetchPlanItWithBackoff();
  const records = Array.isArray(payload.records) ? payload.records : [];

  const drafts = [];
  for (const rec of records) {
    const reference = typeof rec.uid === 'string' ? rec.uid.trim() : '';
    if (!reference || seenSet.has(reference)) continue;

    seenSet.add(reference);
    drafts.push({
      reference,
      street: extractStreetOnly(rec.address),
      proposal: condenseProposal(rec.description),
      registerUrl:
        typeof rec.url === 'string' && rec.url.startsWith('http')
          ? rec.url
          : FALLBACK_REGISTER_URL,
      dateReceived: typeof rec.start_date === 'string' ? rec.start_date : '',
    });
  }

  drafts.sort((a, b) => (b.dateReceived || '').localeCompare(a.dateReceived || ''));

  const mdLines = [
    `# Planning notices draft (${new Date().toISOString().slice(0, 10)})`,
    '',
    `Fetched ${records.length} record(s) from PlanIt; ${drafts.length} unseen reference(s).`,
    'Review, trim or edit each proposal to plain English before merging.',
    '',
    '| Street | Proposal (<= 15 words) | Reference | Date |',
    '| --- | --- | --- | --- |',
    ...drafts.map(
      (d) =>
        `| ${d.street} | ${d.proposal} | [${d.reference}](${d.registerUrl}) | ${d.dateReceived} |`
    ),
    '',
  ];
  const report = mdLines.join('\n');

  if (reportPath) {
    await fs.writeFile(reportPath, report, 'utf8');
  }

  if (dryRun) {
    console.log(report);
    console.log('Dry run complete; no files modified.');
    return;
  }

  if (drafts.length > 0) {
    const mergedNotices = [...drafts, ...existingNotices].slice(0, MAX_NOTICES_STORED);
    await fs.writeFile(NOTICES_PATH, `${JSON.stringify(mergedNotices, null, 2)}\n`, 'utf8');
    await fs.writeFile(
      SEEN_PATH,
      `${JSON.stringify({ seen: Array.from(seenSet).sort() }, null, 2)}\n`,
      'utf8'
    );
  }

  console.log(`Processed ${drafts.length} new planning notice draft(s).`);
  if (process.env.GITHUB_OUTPUT) {
    await fs.appendFile(
      process.env.GITHUB_OUTPUT,
      `new_count=${drafts.length}\n`
    );
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
