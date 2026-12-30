export type WindowOutcome =
  | 'No consent needed'
  | 'Ask the council first'
  | 'Normally refused';

export interface WindowQuestionOption {
  value: string;
  label: string;
  detail?: string;
}

export interface WindowQuestion {
  id: 'street' | 'listed' | 'work' | 'match' | 'tenure';
  prompt: string;
  help: string;
  options: WindowQuestionOption[];
}

export interface WindowRule {
  id: string;
  outcome: WindowOutcome;
  clauseTitle: string;
  clauseQuote: string;
  sourceTitle: string;
  sourceUrl: string;
  explanation: string;
}

export interface WindowAnswers {
  street: 'avenues' | 'other_bn3';
  listed: 'yes' | 'no' | 'unsure';
  work: 'repair' | 'replace';
  match: 'exact' | 'different';
  tenure: 'leasehold' | 'freehold';
}

export const WINDOW_QUESTIONS: WindowQuestion[] = [
  {
    id: 'street',
    prompt: 'Which street is the property on?',
    help: 'Article 4 Direction A4/24 covers The Avenues Conservation Area and covered parts of Cliftonville and The Drive.',
    options: [
      {
        value: 'avenues',
        label: 'The Avenues, Grand Avenue, or covered parts of Cliftonville and The Drive (A4/24)',
      },
      {
        value: 'other_bn3',
        label: 'Elsewhere in BN3',
      },
    ],
  },
  {
    id: 'listed',
    prompt: 'Is the building listed?',
    help: 'Statutory Listed Building Consent applies to both exterior and interior alterations on listed buildings, including Grade II buildings such as The Hove Club.',
    options: [
      { value: 'no', label: 'No, it is unlisted' },
      { value: 'yes', label: 'Yes, it is a listed building' },
      { value: 'unsure', label: 'Not sure' },
    ],
  },
  {
    id: 'work',
    prompt: 'Are you repairing existing windows or replacing them?',
    help: 'Draught-proofing, re-cording, re-puttying and repainting count as repair. Fitting new sashes or frames counts as replacement.',
    options: [
      { value: 'repair', label: 'Repairing existing windows (like-for-like)' },
      { value: 'replace', label: 'Replacing windows or fitting new glazed units' },
    ],
  },
  {
    id: 'match',
    prompt: 'Will the finished window use the same material and design?',
    help: 'Same material and design means exact timber sash replicas matching original profiles, glazing bars and opening method. Changing to uPVC, aluminium, casement, tilt-turn or different glazing counts as different.',
    options: [
      { value: 'exact', label: 'Yes, exact same material, design and opening method' },
      { value: 'different', label: 'No, different glazing, material, bars or opening method' },
    ],
  },
  {
    id: 'tenure',
    prompt: 'Is the property leasehold or freehold?',
    help: 'Flats carry stricter planning controls than single-family houses, and leaseholders also need separate freeholder consent under the lease.',
    options: [
      { value: 'leasehold', label: 'Leasehold or share-of-freehold flat' },
      { value: 'freehold', label: 'Freehold single-family house' },
    ],
  },
];

export const WINDOW_RULES: Record<string, WindowRule> = {
  listed_refused: {
    id: 'listed_refused',
    outcome: 'Normally refused',
    clauseTitle: 'Planning (Listed Buildings and Conservation Areas) Act 1990, sections 7 and 9',
    clauseQuote:
      'Listed Building Consent is required for works of alteration to a listed building that affect its character as a building of special architectural or historic interest. Unauthorised works are a criminal offence.',
    sourceTitle: 'UK Legislation: Planning (Listed Buildings and Conservation Areas) Act 1990',
    sourceUrl: 'https://www.legislation.gov.uk/ukpga/1990/9/contents',
    explanation:
      'Replacing historic windows on a listed building with a different material, opening type or glazing profile is normally refused. Speak to the council conservation team before planning any change.',
  },
  listed_ask: {
    id: 'listed_ask',
    outcome: 'Ask the council first',
    clauseTitle: 'Planning (Listed Buildings and Conservation Areas) Act 1990, sections 7 and 9',
    clauseQuote:
      'Listed Building Consent is required for works of alteration to a listed building that affect its character as a building of special architectural or historic interest.',
    sourceTitle: 'UK Legislation: Planning (Listed Buildings and Conservation Areas) Act 1990',
    sourceUrl: 'https://www.legislation.gov.uk/ukpga/1990/9/contents',
    explanation:
      'Even careful repairs or exact replicas on a listed building should be confirmed with Brighton & Hove City Council planning officers before work begins.',
  },
  avenues_repair_exact: {
    id: 'avenues_repair_exact',
    outcome: 'No consent needed',
    clauseTitle: 'The Avenues Article 4 Direction (EN/CR/IN/A4/24)',
    clauseQuote:
      'The aim of the Direction is to encourage careful repair of original features, therefore like-for-like repairs will not need Consent.',
    sourceTitle: 'Brighton & Hove City Council: Article 4 Direction, The Avenues',
    sourceUrl: 'https://www.brighton-hove.gov.uk/planning/heritage/article-4-direction-avenues',
    explanation:
      'Like-for-like sash repair, draught-proofing, re-cording, re-puttying and repainting in the existing colour do not require planning consent under A4/24.',
  },
  avenues_replace_exact_freehold: {
    id: 'avenues_replace_exact_freehold',
    outcome: 'No consent needed',
    clauseTitle: 'The Avenues Article 4 Direction (EN/CR/IN/A4/24)',
    clauseQuote:
      'Exact replica replacements, of the original design and material, are required and do not require Consent.',
    sourceTitle: 'Brighton & Hove City Council: Article 4 Direction, The Avenues',
    sourceUrl: 'https://www.brighton-hove.gov.uk/planning/heritage/article-4-direction-avenues',
    explanation:
      'For an unlisted single-family house in A4/24, exact timber replica windows matching the original design, glazing and opening method do not require planning consent.',
  },
  avenues_replace_exact_leasehold: {
    id: 'avenues_replace_exact_leasehold',
    outcome: 'Ask the council first',
    clauseTitle: 'BHCC Heritage Article 4 Directions (EN/CR/IN/A4/24) and flats guidance',
    clauseQuote:
      'The replacement of external doors and windows will usually require Consent. Stricter planning controls are already in place for flats and other types of building.',
    sourceTitle: 'Brighton & Hove City Council: Article 4 Directions',
    sourceUrl: 'https://www.brighton-hove.gov.uk/planning/heritage/article-4-directions',
    explanation:
      'Because flats do not carry householder permitted development rights, confirm in writing with Brighton & Hove City Council before replacing whole windows in a converted block, even with exact timber replicas.',
  },
  avenues_different: {
    id: 'avenues_different',
    outcome: 'Normally refused',
    clauseTitle: 'The Avenues Article 4 Direction (EN/CR/IN/A4/24)',
    clauseQuote:
      'Aluminium or plastic replacements are generally not acceptable, and changing window opening type will not normally be granted.',
    sourceTitle: 'Brighton & Hove City Council: Article 4 Direction, The Avenues',
    sourceUrl: 'https://www.brighton-hove.gov.uk/planning/heritage/article-4-direction-avenues',
    explanation:
      'uPVC, aluminium, casement or tilt-turn replacements and removing glazing bars are normally refused in The Avenues. Slimline double-glazed units in existing sash boxes require planning consent and are uncertain; check with a pre-application enquiry or consider reversible internal secondary glazing.',
  },
  other_bn3_repair_exact: {
    id: 'other_bn3_repair_exact',
    outcome: 'No consent needed',
    clauseTitle: 'BHCC Heritage Article 4 Directions: routine maintenance',
    clauseQuote:
      'Certain minor works and alterations to unlisted buildings can be carried out without planning permission from the council.',
    sourceTitle: 'Brighton & Hove City Council: List of Article 4 Directions',
    sourceUrl: 'https://www.brighton-hove.gov.uk/list-article-4-directions-brighton-hove',
    explanation:
      'Like-for-like repair and draught-proofing on an unlisted building outside A4/24 do not require planning consent.',
  },
  other_bn3_replace_exact_freehold: {
    id: 'other_bn3_replace_exact_freehold',
    outcome: 'No consent needed',
    clauseTitle: 'BHCC List of Article 4 Directions',
    clauseQuote:
      'Certain minor works and alterations to unlisted buildings can be carried out without planning permission from the council unless covered by an Article 4 Direction.',
    sourceTitle: 'Brighton & Hove City Council: List of Article 4 Directions',
    sourceUrl: 'https://www.brighton-hove.gov.uk/list-article-4-directions-brighton-hove',
    explanation:
      'Unlisted single-family houses outside an Article 4 Direction can normally fit matching replacement windows under permitted development. Check the council list to confirm your street is outside another BN3 conservation direction such as Brunswick, Cliftonville, Denmark Villas or Pembroke & Princes.',
  },
  other_bn3_ask: {
    id: 'other_bn3_ask',
    outcome: 'Ask the council first',
    clauseTitle: 'BHCC Heritage Article 4 Directions and flats controls',
    clauseQuote:
      'Stricter planning controls are already in place for flats and other types of building, and several BN3 conservation areas carry their own Article 4 Directions.',
    sourceTitle: 'Brighton & Hove City Council: List of Article 4 Directions',
    sourceUrl: 'https://www.brighton-hove.gov.uk/list-article-4-directions-brighton-hove',
    explanation:
      'Flats lack householder permitted development rights, and changing window material or design elsewhere in BN3 may require planning permission depending on your street’s conservation status. Check the council register before ordering.',
  },
  unsure_listed_ask: {
    id: 'unsure_listed_ask',
    outcome: 'Ask the council first',
    clauseTitle: 'Listed status and Article 4 Direction check',
    clauseQuote:
      'It is a criminal offence to carry out work affecting the character of a listed building without Listed Building Consent.',
    sourceTitle: 'Brighton & Hove City Council: List of Article 4 Directions',
    sourceUrl: 'https://www.brighton-hove.gov.uk/list-article-4-directions-brighton-hove',
    explanation:
      'Check Historic England’s National Heritage List and Brighton & Hove City Council’s planning map first to confirm whether your building is listed or inside a conservation area.',
  },
};

export function evaluateWindowTest(answers: WindowAnswers): WindowRule {
  if (answers.listed === 'yes') {
    if (answers.work === 'replace' && answers.match === 'different') {
      return WINDOW_RULES.listed_refused;
    }
    return WINDOW_RULES.listed_ask;
  }

  if (answers.listed === 'unsure') {
    if (answers.street === 'avenues' && answers.match === 'different') {
      return WINDOW_RULES.avenues_different;
    }
    return WINDOW_RULES.unsure_listed_ask;
  }

  if (answers.street === 'avenues') {
    if (answers.match === 'different') {
      return WINDOW_RULES.avenues_different;
    }
    if (answers.work === 'repair') {
      return WINDOW_RULES.avenues_repair_exact;
    }
    if (answers.tenure === 'freehold') {
      return WINDOW_RULES.avenues_replace_exact_freehold;
    }
    return WINDOW_RULES.avenues_replace_exact_leasehold;
  }

  if (answers.work === 'repair' && answers.match === 'exact') {
    return WINDOW_RULES.other_bn3_repair_exact;
  }
  if (answers.work === 'replace' && answers.match === 'exact' && answers.tenure === 'freehold') {
    return WINDOW_RULES.other_bn3_replace_exact_freehold;
  }
  return WINDOW_RULES.other_bn3_ask;
}
