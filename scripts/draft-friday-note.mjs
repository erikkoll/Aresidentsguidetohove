#!/usr/bin/env node
/**
 * Drafts the weekly Friday note from:
 * - src/data/dates.json (upcoming dates in the next 14 days)
 * - src/data/works.ts (latest dated log entry per project)
 * - src/data/planning-notices.json (latest curated BN3 notices)
 *
 * Leaves a 150-word space at the top for the editor to write before sending
 * manually in MailerLite.
 *
 * Usage:
 *   npm run draft:friday
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { EDITORIAL_EMAIL, SITE_TITLE, SITE_URL } from '../src/config/site.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

function getTodayIso() {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/London',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

function addDaysIso(isoDate, days) {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, '0')}-${String(
    dt.getUTCDate()
  ).padStart(2, '0')}`;
}

function formatIsoDate(isoDate) {
  const [y, m, d] = isoDate.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

function formatDateRange(start, end) {
  if (start === end) return formatIsoDate(start);
  const [sy, sm, sd] = start.split('-').map(Number);
  const [ey, em, ed] = end.split('-').map(Number);
  if (sy === ey && sm === em) return `${sd} to ${ed} ${MONTHS[sm - 1]} ${sy}`;
  if (sy === ey) return `${sd} ${MONTHS[sm - 1]} to ${ed} ${MONTHS[em - 1]} ${sy}`;
  return `${formatIsoDate(start)} to ${formatIsoDate(end)}`;
}

function extractWorksSummaries(worksTs) {
  const items = [];
  const projectBlocks = worksTs.split(/\n  \{\n    slug: '/).slice(1);
  for (const block of projectBlocks) {
    const slug = block.split("'")[0];
    const nameMatch = block.match(/name:\s*'([^']+)'/);
    const nextDateMatch = block.match(/nextDate:\s*(?:\n\s*)?'([^']+)'/);
    const logMatches = [...block.matchAll(/date:\s*'([^']+)',\s*\n\s*isoDate:\s*'([^']+)',\s*\n\s*entry:\s*(?:\n\s*)?'([^']+)'/g)];
    const latest = logMatches[logMatches.length - 1];
    if (nameMatch) {
      items.push({
        slug,
        name: nameMatch[1],
        nextDate: nextDateMatch ? nextDateMatch[1] : '',
        latestDate: latest ? latest[1] : '',
        latestEntry: latest ? latest[3] : '',
      });
    }
  }
  return items;
}

async function main() {
  const todayIso = getTodayIso();
  const horizonIso = addDaysIso(todayIso, 14);
  const origin = SITE_URL.replace(/\/$/, '');

  const dates = JSON.parse(
    await fs.readFile(path.join(ROOT, 'src', 'data', 'dates.json'), 'utf8')
  );
  const notices = JSON.parse(
    await fs.readFile(path.join(ROOT, 'src', 'data', 'planning-notices.json'), 'utf8')
  );
  const worksTs = await fs.readFile(path.join(ROOT, 'src', 'data', 'works.ts'), 'utf8');

  const upcomingSoon = dates
    .filter((d) => d.end >= todayIso && d.start <= horizonIso)
    .sort((a, b) => a.start.localeCompare(b.start));

  const worksSummaries = extractWorksSummaries(worksTs);

  const lines = [
    `Subject: ${SITE_TITLE}: Friday note (${formatIsoDate(todayIso)})`,
    '',
    '## Top note (up to 150 words)',
    '',
    'TODO(EDITOR): Write up to 150 words here before sending in MailerLite.',
    '',
    '## This week and next',
    '',
  ];

  if (upcomingSoon.length > 0) {
    for (const d of upcomingSoon) {
      lines.push(`- ${formatDateRange(d.start, d.end)}: ${d.title}. ${d.summary} (${d.sourceUrl})`);
    }
  } else {
    lines.push('- No closures or deadlines scheduled in the next two weeks.');
  }
  lines.push('', `Full list: ${origin}/closures/ · Calendar feed: ${origin}/hove.ics`, '');

  lines.push('## Works updates', '');
  for (const w of worksSummaries) {
    lines.push(
      `- ${w.name} (${origin}/works/${w.slug}/): ${w.latestDate ? `[${w.latestDate}] ` : ''}${w.latestEntry}`
    );
  }
  lines.push('');

  lines.push('## Latest BN3 planning notices', '');
  if (notices.length > 0) {
    for (const n of notices.slice(0, 8)) {
      lines.push(`- ${n.street} (${n.reference}): ${n.proposal} (${n.registerUrl})`);
    }
  } else {
    lines.push('- No new curated BN3 planning notices this week.');
  }
  lines.push(
    '',
    '---',
    `${SITE_TITLE}: ${origin}/`,
    `Spotted a mistake? Email ${EDITORIAL_EMAIL}`,
    ''
  );

  const draftsDir = path.join(ROOT, 'drafts');
  await fs.mkdir(draftsDir, { recursive: true });
  const outPath = path.join(draftsDir, `friday-note-${todayIso}.md`);
  await fs.writeFile(outPath, lines.join('\n'), 'utf8');
  console.log(`Wrote Friday note draft to ${path.relative(ROOT, outPath)}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
