#!/usr/bin/env node
/**
 * Fetches public Brighton & Hove RSS feeds and writes ONLY:
 * id, title, publishedAt, link, source, and category to src/data/hove-pulse.json.
 * Never extracts or stores article descriptions or full body text.
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUTPUT_PATH = path.resolve(__dirname, '../src/data/hove-pulse.json');
const MAX_ITEMS = 40;
const FETCH_TIMEOUT_MS = 12000;

const FEEDS = [
  {
    name: 'Brighton & Hove News',
    url: 'https://www.brightonandhovenews.org/category/planning/feed/',
    siteUrl: 'https://www.brightonandhovenews.org',
    defaultCategory: 'Planning & Development',
    filterLocal: false,
  },
  {
    name: 'Brighton & Hove News',
    url: 'https://www.brightonandhovenews.org/feed/',
    siteUrl: 'https://www.brightonandhovenews.org',
    defaultCategory: 'Local News',
    filterLocal: false,
  },
  {
    name: 'The Argus',
    url: 'https://www.theargus.co.uk/news/rss/',
    siteUrl: 'https://www.theargus.co.uk',
    defaultCategory: 'Local News',
    filterLocal: true,
  },
];

const LOCAL_RELEVANCE_RE =
  /\b(hove|brighton|sussex|seafront|kingsway|a259|king alfred|avenues|groyne|shingle|madeira|southern|thameslink|railway|train|bus|council|planning|conservation|school|nursery|portslade|shoreham|lewes|downs|falmer|amex|hospital|royal sussex|parking|cycle|i360|lagoon|beach)\b/i;

const NAMED_ENTITIES = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  ndash: '–',
  mdash: '—',
  lsquo: '‘',
  rsquo: '’',
  ldquo: '“',
  rdquo: '”',
  hellip: '…',
  pound: '£',
  euro: '€',
  copy: '©',
};

function decodeEntities(input) {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => {
      const code = parseInt(hex, 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : '';
    })
    .replace(/&#(\d+);/g, (_, dec) => {
      const code = parseInt(dec, 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : '';
    })
    .replace(/&([a-zA-Z]+);/g, (match, name) => NAMED_ENTITIES[name.toLowerCase()] ?? match)
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractTag(block, tag) {
  const re = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, 'i');
  const m = block.match(re);
  return m ? decodeEntities(m[1]) : '';
}

function sanitiseLink(rawUrl) {
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return '';
    parsed.protocol = 'https:';
    parsed.hash = '';
    parsed.searchParams.delete('utm_source');
    parsed.searchParams.delete('utm_medium');
    parsed.searchParams.delete('utm_campaign');
    return parsed.toString();
  } catch {
    return '';
  }
}

function makeId(url) {
  return crypto.createHash('sha1').update(url).digest('hex').slice(0, 12);
}

function categoriseHeadline(title, defaultCategory) {
  if (defaultCategory === 'Planning & Development') return 'Planning & Development';
  const t = title.toLowerCase();
  if (
    /\b(plan|plans|planning|approved|approval|refused|flats|tower|homes|housing|developer|application|conservation|article 4|build|rebuild|committee|extension)\b/.test(
      t
    )
  ) {
    return 'Planning & Development';
  }
  if (
    /\b(hove|seafront|promenade|beach|groyne|shingle|king alfred|kingsway|madeira|lagoon|i360|arches|pier|coast|avenues|church road|western road)\b/.test(
      t
    )
  ) {
    return 'Hove & Seafront';
  }
  if (
    /\b(council|tax|budget|bus|buses|train|trains|rail|station|thameslink|southern|parking|permit|a259|a27|road|cycle|bike|traffic|waste|bin|bins|school|admissions|nhs|hospital)\b/.test(
      t
    )
  ) {
    return 'Council & Transport';
  }
  return 'Local News';
}

function parseRssItems(xml, feed) {
  const items = [];
  const itemMatches = xml.match(/<item(?:\s[^>]*)?>[\s\S]*?<\/item>/gi) || [];

  for (const rawItem of itemMatches) {
    const title = extractTag(rawItem, 'title');
    const link = sanitiseLink(extractTag(rawItem, 'link'));
    const pubDateRaw = extractTag(rawItem, 'pubDate') || extractTag(rawItem, 'dc:date');

    if (!title || !link) continue;
    if (feed.filterLocal && !LOCAL_RELEVANCE_RE.test(title)) continue;

    const parsedDate = pubDateRaw ? new Date(pubDateRaw) : new Date();
    const publishedAt = Number.isNaN(parsedDate.getTime())
      ? new Date().toISOString()
      : parsedDate.toISOString();

    items.push({
      id: makeId(link),
      title: title.slice(0, 220),
      publishedAt,
      link,
      source: feed.name,
      category: categoriseHeadline(title, feed.defaultCategory),
    });
  }

  return items;
}

async function fetchFeed(feed) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(feed.url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'ResidentsGuideToHove/1.0 (+https://aresidentsguidetohove.vercel.app)',
        Accept: 'application/rss+xml, application/xml, text/xml;q=0.9, */*;q=0.1',
      },
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const xml = await res.text();
    return parseRssItems(xml, feed);
  } finally {
    clearTimeout(timer);
  }
}

async function readExisting() {
  try {
    const raw = await fs.readFile(OUTPUT_PATH, 'utf8');
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

async function main() {
  const results = [];
  let succeeded = 0;

  for (const feed of FEEDS) {
    try {
      const items = await fetchFeed(feed);
      console.log(`Fetched ${items.length} headline(s) from ${feed.url}`);
      results.push(...items);
      if (items.length > 0) succeeded += 1;
    } catch (err) {
      console.warn(`Warning: failed to fetch ${feed.url}: ${err?.message || err}`);
    }
  }

  const existing = await readExisting();

  if (succeeded === 0 || results.length === 0) {
    if (existing && Array.isArray(existing.items) && existing.items.length > 0) {
      console.warn('All feeds unavailable — preserving existing hove-pulse.json.');
      return;
    }
    console.error('No feed items fetched and no existing cache available.');
    process.exitCode = 1;
    return;
  }

  // Deduplicate by normalised link; prefer Planning & Development classification
  const byLink = new Map();
  for (const item of results) {
    const key = item.link.replace(/\/$/, '').toLowerCase();
    const prev = byLink.get(key);
    if (!prev || (prev.category !== 'Planning & Development' && item.category === 'Planning & Development')) {
      byLink.set(key, item);
    }
  }

  const sorted = Array.from(byLink.values())
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, MAX_ITEMS);

  const unchanged =
    existing && JSON.stringify(existing.items) === JSON.stringify(sorted);

  const payload = {
    updatedAt: unchanged ? existing.updatedAt : new Date().toISOString(),
    sources: [
      {
        name: 'Brighton & Hove News',
        url: 'https://www.brightonandhovenews.org',
        feedUrl: 'https://www.brightonandhovenews.org/feed/',
      },
      {
        name: 'Brighton & Hove News (Planning)',
        url: 'https://www.brightonandhovenews.org/category/planning/',
        feedUrl: 'https://www.brightonandhovenews.org/category/planning/feed/',
      },
      {
        name: 'The Argus',
        url: 'https://www.theargus.co.uk',
        feedUrl: 'https://www.theargus.co.uk/news/rss/',
      },
    ],
    items: sorted,
  };

  await fs.mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
  await fs.writeFile(OUTPUT_PATH, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
  console.log(
    unchanged
      ? `No headline changes (${sorted.length} items retained).`
      : `Wrote ${sorted.length} curated headlines to ${path.relative(process.cwd(), OUTPUT_PATH)}.`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
