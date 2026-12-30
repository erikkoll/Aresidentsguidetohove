import type { PageSource } from '../types/sources';

export interface WorksLogEntry {
  date: string;
  isoDate: string;
  entry: string;
}

export interface WorksProject {
  slug: string;
  name: string;
  shortSummary: string;
  status: string;
  firstPromised: string;
  nowPromised: string;
  firstBudget: string;
  budgetNow: string;
  whoDecides: string;
  nextDate: string;
  howToRespond: string;
  howToRespondUrl: string;
  watchedUrls: string[];
  lastChecked: string;
  sources: PageSource[];
  /**
   * Append-only log: never edit or delete earlier entries.
   * Add new entries at the end in chronological order; pages display newest first.
   */
  log: WorksLogEntry[];
}

const READ_DATE = '30 December 2026';

export const WORKS_PROJECTS: WorksProject[] = [
  {
    slug: 'king-alfred',
    name: 'King Alfred Leisure Centre',
    shortSummary:
      'Willmott Dixon £65m seafront leisure centre rebuild with a 25 m eight-lane pool, learning pool, splash pad, sports hall and 122-space undercroft car park.',
    status: 'Approved; enabling works under way',
    firstPromised: 'Spring 2028',
    nowPromised: 'Autumn 2028',
    firstBudget: 'About £47m',
    budgetNow: '£65m',
    whoDecides: 'Brighton & Hove City Council Cabinet and Planning Committee',
    nextDate:
      '21 January 2027 (Cabinet meeting; final price due). Demolition and enabling works due to finish by the end of February 2027.',
    howToRespond:
      'Submit a public question or deputation to Brighton & Hove City Council Cabinet, or contact Central Hove ward councillors.',
    howToRespondUrl:
      'https://democracy.brighton-hove.gov.uk/ieListDocuments.aspx?CId=1110&MId=12302&Ver=4',
    watchedUrls: [
      'https://www.brighton-hove.gov.uk/city-regeneration/major-developments/king-alfred-development',
      'https://www.brighton-hove.gov.uk/city-regeneration/major-developments/king-alfred-development/whats-happening-now-king-alfred',
      'https://democracy.brighton-hove.gov.uk/ieListDocuments.aspx?CId=1110&MId=12302&Ver=4',
    ],
    lastChecked: READ_DATE,
    sources: [
      {
        title: 'Brighton & Hove City Council: King Alfred development',
        url: 'https://www.brighton-hove.gov.uk/city-regeneration/major-developments/king-alfred-development',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: What is happening now at King Alfred',
        url: 'https://www.brighton-hove.gov.uk/city-regeneration/major-developments/king-alfred-development/whats-happening-now-king-alfred',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: King Alfred Leisure Centre Cabinet Report',
        url: 'https://democracy.brighton-hove.gov.uk/documents/s209933/King%20Alfred%20Leisure%20Centre%20Regeneration%20Project%20Cabinet%20Report.pdf',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: King Alfred Progress Update (23 April 2026)',
        url: 'https://democracy.brighton-hove.gov.uk/documents/s214107/The%20King%20Alfred%20Leisure%20Centre%20Regeneration%20Project%20-%20Progress%20Update.html?CT=2',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: Cabinet meeting, 21 January 2027',
        url: 'https://democracy.brighton-hove.gov.uk/ieListDocuments.aspx?CId=1110&MId=12302&Ver=4',
        dateRead: READ_DATE,
      },
    ],
    log: [
      {
        date: '23 April 2026',
        isoDate: '2026-04-23',
        entry: 'Cabinet received a formal progress update on the King Alfred Leisure Centre regeneration project.',
      },
      {
        date: '29 July 2026',
        isoDate: '2026-07-29',
        entry:
          'Planning Committee approved Willmott Dixon’s £65m rebuild by 8 votes to 1, amid 613 objections and a 1,917-signature petition.',
      },
      {
        date: '30 December 2026',
        isoDate: '2026-12-30',
        entry:
          'Completion now expected autumn 2028; demolition and enabling works due to finish by the end of February 2027; final price due at Cabinet in January 2027 (next Cabinet meeting is 21 January 2027; agenda papers not yet published).',
      },
    ],
  },
  {
    slug: 'a259-cycle-lane-phase-1',
    name: 'A259 Cycle Lane Phase 1',
    shortSummary:
      'Segregated two-way seafront cycle lane, widened pavements and revised crossings along Kingsway between Fourth Avenue and Wharf Road.',
    status: 'In construction',
    firstPromised:
      'Earlier scheme approved September 2022; terminated and sent for redesign on 21 June 2023',
    nowPromised:
      'Construction began autumn 2026 (Fourth Avenue to Wharf Road). Completion month: TODO(EDITOR)',
    firstBudget: '£500,000 (initial Active Travel England award for Fourth Avenue to Wharf Road)',
    budgetNow:
      '£4.3m (£500,000 Active Travel England, £1.2m reallocated from Marine Parade Active Travel Fund 3, and £2.6m council Local Transport Plan)',
    whoDecides: 'Brighton & Hove City Council Cabinet',
    nextDate:
      'Construction in progress from autumn 2026. Next published milestone: TODO(EDITOR)',
    howToRespond:
      'Follow scheme updates via Brighton & Hove City Council’s YourVoice consultation page or contact Central Hove ward councillors.',
    howToRespondUrl:
      'https://yourvoice.brighton-hove.gov.uk/projects/a259-hove-to-portslade-active-travel-scheme/2',
    watchedUrls: [
      'https://www.brighton-hove.gov.uk/city-regeneration/major-developments/a259-hove-portslade-active-travel-scheme',
      'https://www.brighton-hove.gov.uk/city-regeneration/major-developments/a259-hove-portslade-active-travel-scheme/more-information-about-a259-travel-scheme',
    ],
    lastChecked: READ_DATE,
    sources: [
      {
        title: 'Brighton & Hove City Council: A259 Hove to Portslade Active Travel Scheme',
        url: 'https://www.brighton-hove.gov.uk/city-regeneration/major-developments/a259-hove-portslade-active-travel-scheme',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: Safe, active and sustainable travel for the A259 (20 June 2024)',
        url: 'https://www.brighton-hove.gov.uk/news/2024/safe-active-and-sustainable-travel-a259',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: Cabinet decision, A259 Seafront Cycle Lane (28 June 2024)',
        url: 'https://democracy.brighton-hove.gov.uk/ieDecisionDetails.aspx?AIId=100720',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: Construction to begin on Hove to Portslade active travel scheme (30 September 2026)',
        url: 'https://www.brighton-hove.gov.uk/news/2026/construction-begin-hove-portslade-active-travel-scheme',
        dateRead: READ_DATE,
      },
    ],
    log: [
      {
        date: '21 June 2023',
        isoDate: '2023-06-21',
        entry:
          'Transport & Sustainability Committee voted to terminate the earlier call-off contract and redesign Fourth Avenue to Wharf Road as a two-way segregated cycle lane.',
      },
      {
        date: '27 June 2024',
        isoDate: '2024-06-27',
        entry:
          'Cabinet approved detailed design and the £4.3m funding package (£500,000 Active Travel England, £1.2m reallocated from Marine Parade, £2.6m Local Transport Plan).',
      },
      {
        date: '16 June 2025',
        isoDate: '2025-06-16',
        entry: 'Six-week public consultation launched on the redesigned A259 Hove to Portslade active travel scheme.',
      },
      {
        date: '30 September 2026',
        isoDate: '2026-09-30',
        entry: 'Council announced construction starting in autumn 2026 on Phase 1 between Fourth Avenue and Wharf Road.',
      },
    ],
  },
  {
    slug: 'kings-esplanade-groynes',
    name: 'Kings Esplanade Groynes',
    shortSummary:
      'Nine new timber groynes along the 780-metre frontage from King Alfred to Second Avenue plus offshore shingle placement extending the beach about 25 metres seaward.',
    status: 'Groynes built; annual shingle recycling ongoing',
    firstPromised: 'Late September 2025 to May 2026 (announced April 2025)',
    nowPromised:
      'Nine timber groynes completed early 2026; offshore shingle placement started 3 August 2026 for four weeks. Annual shingle recycling continues permanently.',
    firstBudget: '£6.5m (BHCC Phase 2 budget before the April 2025 Cabinet increase)',
    budgetNow:
      '£11m (approved by Cabinet on 24 April 2025, up £4.5m for inflation and extra shingle replenishment; part of the wider Environment Agency Grant-in-Aid funded Brighton Marina to River Adur scheme)',
    whoDecides:
      'Brighton & Hove City Council Cabinet, working with Adur & Worthing Councils, Shoreham Port and the Environment Agency',
    nextDate:
      'Annual winter shingle recycling (about 16,000 m³/yr); linked Southwick beach works due to complete by April 2027.',
    howToRespond:
      'Contact Brighton & Hove City Council’s coastal protection team or submit a public question to Cabinet.',
    howToRespondUrl:
      'https://www.brighton-hove.gov.uk/environment/how-we-protect-our-environment/coastal-protection',
    watchedUrls: [
      'https://www.brighton-hove.gov.uk/environment/how-we-protect-our-environment/coastal-protection',
    ],
    lastChecked: READ_DATE,
    sources: [
      {
        title: 'Brighton & Hove City Council: Coastal protection',
        url: 'https://www.brighton-hove.gov.uk/environment/how-we-protect-our-environment/coastal-protection',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: Biggest sea defences scheme in Hove on the horizon (25 April 2025)',
        url: 'https://www.brighton-hove.gov.uk/news/2025/biggest-sea-defences-scheme-hove-horizon',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: Work begins to extend beach and protect coastline (2026)',
        url: 'https://www.brighton-hove.gov.uk/news/2026/work-begins-next-week-extend-beach-and-protect-our-coastline',
        dateRead: READ_DATE,
      },
    ],
    log: [
      {
        date: '24 April 2025',
        isoDate: '2025-04-24',
        entry:
          'Cabinet approved increasing BHCC Phase 2 funding from £6.5m to £11m for the Kings Esplanade timber groynes and beach extension.',
      },
      {
        date: 'Early 2026',
        isoDate: '2026-03-01',
        entry:
          'Nine new timber groynes completed along the 780-metre stretch between King Alfred Leisure Centre and Second Avenue.',
      },
      {
        date: '3 August 2026',
        isoDate: '2026-08-03',
        entry:
          'Offshore dredger roughly 700 metres out in the Channel began four-week shingle placement to extend the beach about 25 metres seaward.',
      },
    ],
  },
];

export function getRecentWorksUpdates(limit = 3) {
  const all = WORKS_PROJECTS.flatMap((project) =>
    project.log.map((item) => ({
      projectSlug: project.slug,
      projectName: project.name,
      ...item,
    }))
  );
  return all.sort((a, b) => b.isoDate.localeCompare(a.isoDate)).slice(0, limit);
}
