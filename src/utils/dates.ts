import rawDates from '../data/dates.json';

export type DateKind = 'rail' | 'bus' | 'road' | 'school' | 'council' | 'event';

export interface DateEntry {
  id: string;
  title: string;
  start: string;
  end: string;
  kind: DateKind;
  summary: string;
  sourceUrl: string;
  lastChecked: string;
}

const ALL_DATES = rawDates as DateEntry[];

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

const KIND_LABELS: Record<DateKind, string> = {
  rail: 'Rail',
  bus: 'Bus',
  road: 'Road',
  school: 'School',
  council: 'Council',
  event: 'Event',
};

export function getLondonTodayIso(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/London',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

export function addDaysIso(isoDate: string, days: number): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  const yy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(dt.getUTCDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

export function getUpcomingDates(todayIso = getLondonTodayIso()): DateEntry[] {
  return ALL_DATES
    .filter((entry) => entry.end >= todayIso)
    .sort((a, b) => a.start.localeCompare(b.start) || a.id.localeCompare(b.id));
}

export function getThisWeekAndNext(todayIso = getLondonTodayIso()): DateEntry[] {
  const horizonIso = addDaysIso(todayIso, 14);
  return getUpcomingDates(todayIso).filter((entry) => entry.start <= horizonIso);
}

export function formatIsoDate(isoDate: string): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

export function formatDateRange(start: string, end: string): string {
  if (start === end) return formatIsoDate(start);
  const [sy, sm, sd] = start.split('-').map(Number);
  const [ey, em, ed] = end.split('-').map(Number);
  if (sy === ey && sm === em) {
    return `${sd} to ${ed} ${MONTHS[sm - 1]} ${sy}`;
  }
  if (sy === ey) {
    return `${sd} ${MONTHS[sm - 1]} to ${ed} ${MONTHS[em - 1]} ${sy}`;
  }
  return `${formatIsoDate(start)} to ${formatIsoDate(end)}`;
}

export function formatKind(kind: DateKind): string {
  return KIND_LABELS[kind] ?? kind;
}
