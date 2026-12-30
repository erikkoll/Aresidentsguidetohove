export interface MonthlyClimate {
  month: string;
  short: string;
  maxC: number;
  minC: number;
  rainMm: number;
  rainDays: number;
  windKn: number;
  seaC: string;
}

export interface WeatherComparison {
  measure: string;
  hove: string;
  london: string;
  note: string;
}

export interface LivingMonth {
  month: string;
  headline: string;
  disruption: 'Low' | 'Moderate' | 'High';
  summary: string;
  highlights: string[];
}

export const WEATHER_COMPARISON: WeatherComparison[] = [
  { measure: 'Annual sunshine', hove: 'about 1,900 hrs', london: '1,693 hrs', note: 'Roughly 12% sunnier, most noticeable in spring and autumn.' },
  { measure: 'Annual rainfall', hove: '753 mm', london: '628 mm', note: '20% wetter. Open Channel exposure brings heavier frontal bursts.' },
  { measure: 'Rain days (1 mm or more)', hove: '119 days', london: '114 days', note: 'Only five extra days; the extra rain falls harder rather than more often.' },
  { measure: 'Annual mean max', hove: '14.4 °C', london: '15.7 °C', note: '1.3 °C cooler overall by day.' },
  { measure: 'Annual mean min', hove: '7.2 °C', london: '6.9 °C', note: 'Slightly milder overnight (+0.3 °C maritime effect).' },
  { measure: 'August daily max', hove: '21.0 °C', london: '23.4 °C', note: '2.4 °C cooler at the peak because of the afternoon sea breeze.' },
  { measure: 'January daily max', hove: '8.2 °C', london: '8.6 °C', note: 'No daytime winter warmth advantage over inland London.' },
  { measure: 'Wettest month', hove: 'Nov (90 mm)', london: 'Oct (68 mm)', note: 'Sussex autumns are wetter than London autumns.' },
  { measure: 'Driest month', hove: 'Apr (45 mm)', london: 'Mar (39 mm)', note: 'Spring is the driest stretch of the coastal year.' },
  { measure: 'Mean wind speed', hove: '9.1 knots', london: 'Lower (sheltered)', note: 'Open seafront exposure means wind chill matters year-round.' },
];

export const MONTHLY_CLIMATE: MonthlyClimate[] = [
  { month: 'January', short: 'Jan', maxC: 8.2, minC: 2.4, rainMm: 80, rainDays: 12.7, windKn: 10.1, seaC: '7–8°C' },
  { month: 'February', short: 'Feb', maxC: 8.4, minC: 2.3, rainMm: 57, rainDays: 10.3, windKn: 9.7, seaC: '7–8°C' },
  { month: 'March', short: 'Mar', maxC: 10.5, minC: 3.6, rainMm: 46, rainDays: 9.0, windKn: 9.3, seaC: '8–9°C' },
  { month: 'April', short: 'Apr', maxC: 13.1, minC: 5.2, rainMm: 45, rainDays: 9.1, windKn: 8.6, seaC: '9–10°C' },
  { month: 'May', short: 'May', maxC: 16.3, minC: 8.1, rainMm: 46, rainDays: 8.3, windKn: 8.9, seaC: '11–13°C' },
  { month: 'June', short: 'Jun', maxC: 19.1, minC: 11.0, rainMm: 47, rainDays: 7.7, windKn: 8.5, seaC: '13–15°C' },
  { month: 'July', short: 'Jul', maxC: 20.9, minC: 13.0, rainMm: 54, rainDays: 7.6, windKn: 8.6, seaC: '15–17°C' },
  { month: 'August', short: 'Aug', maxC: 21.0, minC: 13.1, rainMm: 59, rainDays: 8.5, windKn: 8.4, seaC: '17–19°C' },
  { month: 'September', short: 'Sep', maxC: 18.9, minC: 10.9, rainMm: 59, rainDays: 8.2, windKn: 8.5, seaC: '14–17°C' },
  { month: 'October', short: 'Oct', maxC: 15.5, minC: 8.4, rainMm: 82, rainDays: 11.6, windKn: 9.1, seaC: '12–14°C' },
  { month: 'November', short: 'Nov', maxC: 11.6, minC: 5.2, rainMm: 90, rainDays: 13.1, windKn: 9.6, seaC: '9–11°C' },
  { month: 'December', short: 'Dec', maxC: 8.9, minC: 2.8, rainMm: 87, rainDays: 12.6, windKn: 9.9, seaC: '7–9°C' },
];

export const LIVING_CALENDAR: LivingMonth[] = [
  {
    month: 'January',
    headline: 'The city to yourselves',
    disruption: 'Low',
    summary: 'Quietest month on the seafront, easiest time to book trades, coldest water (7–8°C) and highest mean wind.',
    highlights: ['Informal New Year’s Day sea dips', 'Wealden community orchard wassailing (around 17 Jan)'],
  },
  {
    month: 'February',
    headline: 'Brighton Half Marathon on Hove Lawns',
    disruption: 'Moderate',
    summary: 'Low sunshine and sea temps bottom out; check rail engineering blocks (including 13–21 Feb 2027).',
    highlights: ['Brighton Half Marathon on Sun 28 Feb 2027 (Kingsway closed about 8am to 1pm)', 'Brighton Science Festival', 'Rye Bay Scallop Week'],
  },
  {
    month: 'March',
    headline: 'The turn toward spring',
    disruption: 'Low',
    summary: 'Clocks spring forward; low rainfall and firm chalk paths make March good Downland walking before undergrowth thickens.',
    highlights: ['Moyleman off-road marathon (Lewes)', 'First blossom across the Downs'],
  },
  {
    month: 'April',
    headline: 'Marathon weekend and cricket returns',
    disruption: 'Moderate',
    summary: 'Statistically the driest month of the year. Seafront diversions and busy trains during Marathon weekend.',
    highlights: ['Brighton Marathon Weekend on Sun 4 Apr 2027', 'Sussex CCC County Championship opens at Hove', 'World Marbles Championship (Good Friday)'],
  },
  {
    month: 'May',
    headline: 'The peak cultural month',
    disruption: 'Low',
    summary: 'Frost finishes, sunshine climbs near 200 hours, and The Avenues fill with open-house visitors.',
    highlights: ['Brighton Festival and Brighton Fringe', 'Artists Open Houses (197+ venues across Hove and Brighton)', 'The Great Escape new-music showcase', 'Charleston Festival and Hastings Jack in the Green'],
  },
  {
    month: 'June',
    headline: 'Longest days and lighter breeze',
    disruption: 'Low',
    summary: 'Up to 16h 35m daylight (21 Jun, latest sunset about 9:20pm). Many swimmers shed wetsuits by late month.',
    highlights: ['London to Brighton Bike Ride', 'Glyndebourne opera season', 'South of England Show and Love Supreme', 'Sussex Day (16 Jun)'],
  },
  {
    month: 'July',
    headline: 'Hove Lawns festival season',
    disruption: 'Moderate',
    summary: 'Fewest rain days of the year; school holidays lift visitor numbers sharply from the third week.',
    highlights: ['Goodwood Festival of Speed (15 to 18 July 2027)', 'Paddle Round the Pier (free beach and watersports festival on Hove Lawns)', 'Brighton Kite Festival (Preston Park)', 'Glorious Goodwood and Petworth Festival'],
  },
  {
    month: 'August',
    headline: 'The high peak in every sense',
    disruption: 'High',
    summary: 'Warmest air (21°C max) and sea (17–19°C). Peak crowds; Pride parade forms up on Hove Lawns with Kingsway road closures.',
    highlights: ['Brighton Pride (first weekend; plan to join in or travel out)', 'Airbourne Eastbourne Airshow (free)', 'Premier League season kicks off at the Amex'],
  },
  {
    month: 'September',
    headline: 'Quieter coast, warm sea',
    disruption: 'Low',
    summary: 'Schools return, crowds thin, and the sea stays warm (14–17°C). Vintage vineyard harvests get underway.',
    highlights: ['Sussex vineyard harvest tours', 'Findon Sheep Fair and Goodwood Revival', 'Rye Arts Festival', 'Bonfire season begins across Sussex villages'],
  },
  {
    month: 'October',
    headline: 'Golden Downs, then autumn rain',
    disruption: 'Low',
    summary: 'Rainfall jumps sharply (82 mm) and clocks fall back. October opens the Main Line rail engineering window.',
    highlights: ['CINECITY film festival and Dome Comedy Festival', 'Beachy Head Marathon', 'Apple harvests and weekend village bonfire outmeetings'],
  },
  {
    month: 'November',
    headline: 'Two signature coastal spectacles',
    disruption: 'Moderate',
    summary: 'Wettest month (90 mm) and busy on event weekends. Wear old clothes for woodsmoke if visiting Lewes.',
    highlights: ['London to Brighton Veteran Car Run (first Sunday, 1 Nov 2026)', 'Lewes Bonfire Night (5 Nov; large crowds and station closures)'],
  },
  {
    month: 'December',
    headline: 'Winter solstice and Burning the Clocks',
    disruption: 'Low',
    summary: 'Shortest day 21 Dec (about 8h daylight, earliest sunset about 3:56pm). Seafront lantern crowds mark the turn of the light.',
    highlights: ['Burning the Clocks lantern procession and beach bonfire (21 Dec)', 'Valley Gardens Christmas chalets and New Year’s Eve seafront'],
  },
];
