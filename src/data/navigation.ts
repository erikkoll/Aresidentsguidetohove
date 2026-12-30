export interface ChapterItem {
  slug: string;
  number: string;
  shortNavTitle: string;
  title: string;
  subtitle: string;
  readingTime: string;
  keyTopics: string[];
  isLive?: boolean;
}

export const SITE_TITLE = "A Resident's Guide to Hove";
export const SITE_DESCRIPTION =
  "Everything worth knowing about living in Central Hove, The Avenues, and East Sussex — verified against primary council, transport, school, and Met Office sources.";

export const CHAPTERS: ChapterItem[] = [
  {
    slug: "/governance/",
    number: "01",
    shortNavTitle: "Governance",
    title: "Governance, Council Tax & Conservation Areas",
    subtitle:
      "The unitary authority trap, Sussex devolution, 2026/27 council tax bands, Zone N parking scarcity, and the Article 4 glazing rules that govern The Avenues.",
    readingTime: "9 min read",
    keyTopics: ["Unitary Council", "Article 4 A4/24", "Glazing Ladder", "Zone N Parking"],
  },
  {
    slug: "/seafront-and-flood/",
    number: "02",
    shortNavTitle: "Seafront & Flood",
    title: "Seafront Works & Flood/Coast Reality",
    subtitle:
      "Why public flood maps and commercial searches disagree, the Flood Re block-size rule, and the 2026–2029 coastal programme from new groynes to the King Alfred rebuild.",
    readingTime: "8 min read",
    keyTopics: ["Flood Re Rule", "2026–2029 Timeline", "Kings Esplanade Groynes", "King Alfred"],
  },
  {
    slug: "/getting-around/",
    number: "03",
    shortNavTitle: "Getting Around",
    title: "Getting Around",
    subtitle:
      "When to use Hove station versus Brighton, the 2026/27 rail closure calendar, buses and seafront cycling, A27 realities, and car club break-even maths.",
    readingTime: "9 min read",
    keyTopics: ["Hove vs Brighton", "Rail Closures", "Bus Caps", "Car Club Calculator"],
  },
  {
    slug: "/schools-and-family/",
    number: "04",
    shortNavTitle: "Schools",
    title: "Schools & Family",
    subtitle:
      "How road-distance admissions actually work, split-site primaries, the free state English–Spanish bilingual school, and the funded-hours small print.",
    readingTime: "9 min read",
    keyTopics: ["Road-Distance Rule", "Split-Site Primaries", "Bilingual Primary", "Funded Hours"],
  },
  {
    slug: "/setting-up-and-living-year/",
    number: "05",
    shortNavTitle: "Living Year",
    title: "Setting Up & The Living Year",
    subtitle:
      "Hard water, broadband build status, GPs and dental reality, retail shifts, Hove versus London weather with Met Office numbers, and the month-by-month calendar.",
    readingTime: "11 min read",
    keyTopics: ["Full Fibre & Water", "NHS & Dentists", "Weather vs London", "Monthly Calendar"],
  },
  {
    slug: "/downs-and-sussex/",
    number: "06",
    shortNavTitle: "Downs & Sussex",
    title: "Walking the Downs & Sussex Beyond Hove",
    subtitle:
      "Doorstep trails, classic car-free South Downs walks, the South Downs Way by weekend stage, plus filterable guides to cinemas, markets, vineyards, and day trips.",
    readingTime: "10 min read",
    keyTopics: ["Doorstep Walks", "Day Trips", "Sussex Vineyards", "Lewes Bonfire"],
  },
  {
    slug: "/hove-pulse/",
    number: "07",
    shortNavTitle: "Live Pulse",
    title: "Live Hove Pulse",
    subtitle:
      "Latest local news, planning committees, and transport updates curated weekly from public Brighton & Hove feeds — headlines, dates, and outbound links only.",
    readingTime: "Weekly digest",
    keyTopics: ["Planning", "Hove & Seafront", "Transport", "Local Headlines"],
    isLive: true,
  },
];

export function getChapterNeighbours(currentSlug: string) {
  const idx = CHAPTERS.findIndex((c) => c.slug === currentSlug);
  return {
    current: idx >= 0 ? CHAPTERS[idx] : undefined,
    prev: idx > 0 ? CHAPTERS[idx - 1] : undefined,
    next: idx >= 0 && idx < CHAPTERS.length - 1 ? CHAPTERS[idx + 1] : undefined,
  };
}
