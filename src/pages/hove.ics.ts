import type { APIRoute } from 'astro';
import { SITE_TITLE, SITE_URL } from '../config/site.mjs';
import { addDaysIso, formatKind, getUpcomingDates } from '../utils/dates';

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

function foldIcsLine(line: string): string {
  const encoder = new TextEncoder();
  if (encoder.encode(line).length <= 75) return line;
  const chunks: string[] = [];
  let current = '';
  let currentBytes = 0;
  const firstLimit = 75;
  const contLimit = 74;

  for (const ch of line) {
    const chBytes = encoder.encode(ch).length;
    const limit = chunks.length === 0 ? firstLimit : contLimit;
    if (currentBytes + chBytes > limit && current.length > 0) {
      chunks.push(current);
      current = ch;
      currentBytes = chBytes;
    } else {
      current += ch;
      currentBytes += chBytes;
    }
  }
  if (current.length > 0) chunks.push(current);
  return chunks.join('\r\n ');
}

function toIcsDate(isoDate: string): string {
  return isoDate.replace(/-/g, '');
}

export const GET: APIRoute = () => {
  const host = new URL(SITE_URL).host;
  const upcoming = getUpcomingDates();

  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    `PRODID:-//${SITE_TITLE}//BN3 Dates//EN`,
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${escapeIcsText(`${SITE_TITLE}: Dates and Closures`)}`,
    'X-WR-TIMEZONE:Europe/London',
  ];

  for (const item of upcoming) {
    const dtStart = toIcsDate(item.start);
    const dtEndExclusive = toIcsDate(addDaysIso(item.end, 1));
    const dtStamp = `${toIcsDate(item.lastChecked)}T000000Z`;
    const description = `${item.summary}\nSource: ${item.sourceUrl}`;

    lines.push(
      'BEGIN:VEVENT',
      `UID:${item.id}@${host}`,
      `DTSTAMP:${dtStamp}`,
      `DTSTART;VALUE=DATE:${dtStart}`,
      `DTEND;VALUE=DATE:${dtEndExclusive}`,
      `SUMMARY:${escapeIcsText(item.title)}`,
      `DESCRIPTION:${escapeIcsText(description)}`,
      `URL:${item.sourceUrl}`,
      `CATEGORIES:${escapeIcsText(formatKind(item.kind))}`,
      'END:VEVENT'
    );
  }

  lines.push('END:VCALENDAR');

  const body = `${lines.map(foldIcsLine).join('\r\n')}\r\n`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': 'inline; filename="hove.ics"',
    },
  });
};
