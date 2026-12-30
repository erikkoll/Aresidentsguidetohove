export interface QuestionPage {
  slug: string;
  title: string;
  summary: string;
  scope: string;
  ogImage: string;
  parentSlug: string;
  parentTitle: string;
}

export const QUESTIONS: QuestionPage[] = [
  {
    slug: '/can-i-change-my-windows/',
    title: 'Can I change my windows?',
    summary:
      'Article 4 Direction A4/24 glazing rules for The Avenues, the five window options with costs, secondary glazing acoustics and freeholder consent.',
    scope: 'Applies to The Avenues Conservation Area (A4/24); elsewhere in BN3, standard rules apply to unlisted houses while flats have stricter rules.',
    ogImage: '/og/can-i-change-my-windows.png',
    parentSlug: '/governance/',
    parentTitle: 'Governance, Council Tax & Conservation Areas',
  },
  {
    slug: '/what-colour-can-i-paint-the-front/',
    title: 'What colour can I paint the front?',
    summary:
      'The six permitted BS 4800 smooth matt masonry colours under A4/24, semi-detached pair matching and exterior rules for roofs, walls and chimneys.',
    scope: 'Applies only to The Avenues Conservation Area and covered parts of Cliftonville and The Drive (Article 4 Direction A4/24).',
    ogImage: '/og/what-colour-can-i-paint-the-front.png',
    parentSlug: '/governance/',
    parentTitle: 'Governance, Council Tax & Conservation Areas',
  },
  {
    slug: '/how-long-is-the-zone-n-queue/',
    title: 'How long is the Zone N queue?',
    summary:
      'Zone N seven-day enforcement hours, digital permits, 2026 resident and visitor tariffs, waiting-list checks and King Alfred parking displacement.',
    scope: 'Applies to Controlled Parking Zone N (Central Hove, BN3, including The Avenues).',
    ogImage: '/og/how-long-is-the-zone-n-queue.png',
    parentSlug: '/governance/',
    parentTitle: 'Governance, Council Tax & Conservation Areas',
  },
  {
    slug: '/which-car-clubs-are-left/',
    title: 'Which car clubs are left?',
    summary:
      'Co-wheels and Enterprise Car Club rates, Central Hove bays, Zipcar UK closure in January 2026 and an interactive car club break-even estimator.',
    scope: 'Applies across BN3, with bay locations listed for Central Hove and The Avenues.',
    ogImage: '/og/which-car-clubs-are-left.png',
    parentSlug: '/getting-around/',
    parentTitle: 'Getting Around',
  },
  {
    slug: '/can-my-block-get-flood-re/',
    title: 'Can my block get Flood Re cover?',
    summary:
      'The Flood Re block-size rule for converted villas of four or more flats, standalone contents cover, why public and commercial flood maps disagree and documents to request.',
    scope: 'Applies across BN3, particularly converted multi-flat villas in The Avenues and along Hove seafront.',
    ogImage: '/og/can-my-block-get-flood-re.png',
    parentSlug: '/seafront-and-flood/',
    parentTitle: 'Seafront Works & Flood Cover',
  },
  {
    slug: '/which-gate-for-west-hove-infant/',
    title: 'Which gate for West Hove Infant?',
    summary:
      'Why Holland Road and Portland Road are separate council preferences, OS road-network distance rules, recent admissions figures and the 15 January 2027 deadline.',
    scope: 'Applies across BN3 for Reception admissions; indicative distances are measured from lower Central Hove and The Avenues.',
    ogImage: '/og/which-gate-for-west-hove-infant.png',
    parentSlug: '/schools-and-family/',
    parentTitle: 'Schools & Family',
  },
];
