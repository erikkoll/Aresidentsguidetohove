export interface CorrectionEntry {
  date: string;
  isoDate: string;
  said: string;
  right: string;
  who: string;
}

export const CORRECTIONS: CorrectionEntry[] = [
  {
    date: '30 December 2026',
    isoDate: '2026-12-30',
    said: 'King Alfred completion listed as 2028 with a question mark and late 2026 start.',
    right:
      'Demolition and enabling works are due to finish by the end of February 2027, the final price goes to Cabinet in January 2027, and completion is now expected in autumn 2028.',
    who: 'Editor',
  },
  {
    date: '30 December 2026',
    isoDate: '2026-12-30',
    said: 'Beach hut annual licence fee listed as £518.70 including VAT (2025/26).',
    right: 'The annual council beach hut licence fee is £534.27 including VAT for 2026/27.',
    who: 'Editor',
  },
  {
    date: '30 December 2026',
    isoDate: '2026-12-30',
    said: 'Goodwood Festival of Speed listed in June.',
    right: 'Goodwood Festival of Speed is in July (15 to 18 July 2027).',
    who: 'Editor',
  },
  {
    date: '30 December 2026',
    isoDate: '2026-12-30',
    said: 'Brighton Speed Trials listed under September events.',
    right: 'Removed. Brighton Speed Trials last ran in 2023.',
    who: 'Editor',
  },
  {
    date: '30 December 2026',
    isoDate: '2026-12-30',
    said: 'Everything east of Brighton Marina belongs to East Sussex County Council.',
    right:
      'Lewes, Newhaven, Eastbourne, Hastings and Rye come under East Sussex County Council. Ovingdean, Rottingdean and part of Saltdean are in the city.',
    who: 'Editor',
  },
  {
    date: '30 December 2026',
    isoDate: '2026-12-30',
    said: 'Bus single fare cap listed as £3.00 until at least March 2027, and citySAVER day ticket listed as £6.30 online or £6.80 on the bus.',
    right:
      'From 1 January 2027 until 31 December 2027 the single fare cap is £2.00. The citySAVER day ticket is £6.50 online or at the Travel Hub, or £7.10 on the bus.',
    who: 'Editor',
  },
  {
    date: '30 December 2026',
    isoDate: '2026-12-30',
    said: 'Gatwick Express skips both Hove and Brighton.',
    right: 'Gatwick Express serves Brighton and skips Hove.',
    who: 'Editor',
  },
  {
    date: '30 December 2026',
    isoDate: '2026-12-30',
    said: 'Zipcar closed all UK operations in 2024.',
    right: 'Zipcar stopped operating in the UK in January 2026.',
    who: 'Editor',
  },
];
