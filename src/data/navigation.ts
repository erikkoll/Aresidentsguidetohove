export interface ChapterItem {
  slug: string;
  number: string;
  shortNavTitle: string;
  title: string;
  subtitle: string;
}

export interface UtilityLink {
  slug: string;
  title: string;
  showInHeader?: boolean;
}

export const SITE_TITLE = "A Resident's Guide to Hove";
export const SITE_DESCRIPTION =
  "A local guide to living in Central Hove, The Avenues and Sussex, drawn from council, transport, school and Met Office sources.";

export const CHAPTERS: ChapterItem[] = [
  {
    slug: "/governance/",
    number: "01",
    shortNavTitle: "Governance",
    title: "Governance, Council Tax & Conservation Areas",
    subtitle:
      "Unitary council boundaries, Sussex devolution, 2026/27 council tax bands, Zone N parking rules and the Article 4 glazing rules for The Avenues.",
  },
  {
    slug: "/seafront-and-flood/",
    number: "02",
    shortNavTitle: "Seafront & Flood",
    title: "Seafront Works & Flood Cover",
    subtitle:
      "Why public flood maps and commercial searches differ, the Flood Re block-size rule, and the 2026 to 2029 coastal programme from new groynes to the King Alfred rebuild.",
  },
  {
    slug: "/getting-around/",
    number: "03",
    shortNavTitle: "Getting Around",
    title: "Getting Around",
    subtitle:
      "When to use Hove station or Brighton, the 2026/27 rail closure calendar, buses and seafront cycling, A27 conditions and car club break-even figures.",
  },
  {
    slug: "/schools-and-family/",
    number: "04",
    shortNavTitle: "Schools",
    title: "Schools & Family",
    subtitle:
      "How road-distance admissions work, split-site primaries, the free state English and Spanish bilingual school, and the funded-hours small print.",
  },
  {
    slug: "/setting-up-and-living-year/",
    number: "05",
    shortNavTitle: "Living Year",
    title: "Setting Up & The Living Year",
    subtitle:
      "Hard water, broadband build status, GPs and NHS dentists, local retail, Hove and London weather with Met Office figures, and the month-by-month calendar.",
  },
  {
    slug: "/downs-and-sussex/",
    number: "06",
    shortNavTitle: "Downs & Sussex",
    title: "Walking the Downs & Sussex Beyond Hove",
    subtitle:
      "Doorstep trails, car-free South Downs walks, the South Downs Way by weekend stage, plus filterable guides to cinemas, markets, vineyards and day trips.",
  },
];

export const UTILITY_LINKS: UtilityLink[] = [
  {
    slug: "/closures/",
    title: "Closures",
    showInHeader: true,
  },
  {
    slug: "/works/",
    title: "Works",
    showInHeader: true,
  },
  {
    slug: "/windows/",
    title: "Window test",
    showInHeader: true,
  },
  {
    slug: "/where-to-look-things-up/",
    title: "Where to look things up",
    showInHeader: true,
  },
  {
    slug: "/about/",
    title: "About",
  },
  {
    slug: "/corrections/",
    title: "Corrections",
  },
  {
    slug: "/privacy/",
    title: "Privacy",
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
