export interface WalkEntry {
  name: string;
  url?: string;
  distance: string;
  milesNum: number;
  difficulty: 'Easy' | 'Moderate' | 'Strenuous';
  accessType: 'Doorstep' | 'Train' | 'Bus';
  accessDetail: string;
  highlights: string;
}

export interface SdwStage {
  stage: string;
  route: string;
  url?: string;
  distance: string;
  access: string;
}

export interface LongTrail {
  name: string;
  url?: string;
  length: string;
  summary: string;
}

export interface RaceEntry {
  event: string;
  url?: string;
  slot: string;
  details: string;
}

export interface CinemaEntry {
  name: string;
  url?: string;
  location: string;
  category: 'Independent' | 'Mainstream' | 'Heritage & Club';
  travel: string;
  prices: string;
  verdict: string;
}

export interface MarketEntry {
  name: string;
  url?: string;
  when: string;
  where: string;
  notes: string;
}

export interface VineyardEntry {
  name: string;
  url?: string;
  area: string;
  driveTime: string;
  visitStyle: 'Cellar Door' | 'Dining & Tours' | 'Check Ahead';
  notes: string;
}

export interface DayTripEntry {
  name: string;
  url?: string;
  category: 'Coast East' | 'Towns' | 'Houses & Gardens' | 'Further Afield';
  travelTime: string;
  carFree: boolean;
  cost: string;
  notes: string;
}

export const WALKS: WalkEntry[] = [
  {
    name: 'Promenade West to Shoreham Beach',
    url: 'https://www.adur-worthing.gov.uk/days-out-in-adur/shoreham-by-sea/',
    distance: '5–6 mi',
    milesNum: 5.5,
    difficulty: 'Easy',
    accessType: 'Doorstep',
    accessDetail: 'Walk west along Kingsway prom; return train from Shoreham-by-Sea or Southwick (9–12 min)',
    highlights: 'Flat traffic-free tarmac through Hove Beach Park, Aldrington and Portslade. Shingle shelving to sand at low tide for sea swimming.',
  },
  {
    name: 'Promenade East to Rottingdean & Saltdean (Undercliff)',
    url: 'https://www.brighton-hove.gov.uk/libraries-leisure-and-arts/seafront/undercliff-walk',
    distance: '9 mi',
    milesNum: 9,
    difficulty: 'Easy',
    accessType: 'Doorstep',
    accessDetail: 'Walk east past Brighton Marina; return on Coaster 12 / 12A / 12X / 13X along the clifftop',
    highlights: 'Includes the 2.8-mile flat Undercliff Walk opened in 1933 beneath 100 ft chalk cliffs. Check council rockfall notices after wet or frosty winters.',
  },
  {
    name: "North to Devil's Dyke (Old Railway Path)",
    url: 'https://www.nationaltrust.org.uk/visit/sussex/devils-dyke',
    distance: '4 mi',
    milesNum: 4,
    difficulty: 'Easy',
    accessType: 'Doorstep',
    accessDetail: 'Off-road disused railway line (NCR 20) from Hangleton, or 5A/5B bus to skip urban miles',
    highlights: 'Direct route from Central Hove: gently graded climb onto the escarpment via Waterhall rewilding land to Britain’s deepest dry valley.',
  },
  {
    name: 'Glynde to Seaford',
    url: 'https://www.walkingclub.org.uk/walk/glynde-to-seaford/',
    distance: '14.3 mi',
    milesNum: 14.3,
    difficulty: 'Strenuous',
    accessType: 'Train',
    accessDetail: 'Train to Glynde (about 1 hr via Lewes); return from Seaford via Lewes',
    highlights: 'Widely regarded as a classic Sussex day walk: Firle Beacon (217m), Alfriston village, Cuckmere valley, Friston Forest and chalk cliffs.',
  },
  {
    name: "Ditchling Beacon to Devil's Dyke",
    url: 'https://www.nationaltrust.org.uk/visit/sussex/ditchling-beacon',
    distance: '7 mi',
    milesNum: 7,
    difficulty: 'Moderate',
    accessType: 'Train',
    accessDetail: 'Train to Hassocks (15 min) or summer Breeze 79 bus; return on Breeze 77 or walk down NCR 20',
    highlights: 'Classic ridge walk linking East Sussex’s highest point (248m, Iron Age hillfort) to Devil’s Dyke with sea views south and Weald views north.',
  },
  {
    name: 'Seaford to Eastbourne (Seven Sisters)',
    url: 'https://www.walkingclub.org.uk/walk/seaford-to-eastbourne/',
    distance: '13.6 mi',
    milesNum: 13.6,
    difficulty: 'Strenuous',
    accessType: 'Train',
    accessDetail: 'Train to Seaford; return from Eastbourne (easily shortened via Coaster 12 bus stops)',
    highlights: 'Eight successive chalk cliff climbs, Cuckmere Haven, Birling Gap (NT café) and Beachy Head (162m). Stay well back from undercut cliff edges.',
  },
  {
    name: 'Lewes Circular via Glynde & Southease',
    url: 'https://www.walkingclub.org.uk/walk/lewes-circular-via-glynde-and-southease/',
    distance: '14.6 mi',
    milesNum: 14.6,
    difficulty: 'Strenuous',
    accessType: 'Train',
    accessDetail: 'Direct train to Lewes (30–35 min); stations at Glynde and Southease allow bail-outs',
    highlights: 'Flexible three-climb loop (about 550m ascent) including Mount Caburn summit detour. Walk anticlockwise to descend from Caburn into Lewes.',
  },
  {
    name: "Devil's Dyke Circulars",
    url: 'https://www.nationaltrust.org.uk/visit/sussex/devils-dyke',
    distance: '2–9 mi',
    milesNum: 3.7,
    difficulty: 'Easy',
    accessType: 'Bus',
    accessDetail: 'Breeze 77 bus from Brighton seafront/station (or walk up the old railway path)',
    highlights: 'Waymarked NT loops: Fulking pub walk (2 mi), Histories and Mysteries (3 mi), Wolstonbury Hill (3.7 mi) and Saddlescombe Farm (9 mi).',
  },
  {
    name: 'Alfriston to Exceat',
    url: 'https://www.nationaltrust.org.uk/visit/sussex/alfriston-clergy-house',
    distance: '3–4 mi',
    milesNum: 3.5,
    difficulty: 'Easy',
    accessType: 'Bus',
    accessDetail: 'Coaster 12 bus to Exceat or connecting link to Alfriston',
    highlights: 'Flat riverside meadows along the Cuckmere, Litlington white horse and Alfriston Clergy House (the National Trust’s first property, 1896).',
  },
  {
    name: 'Cissbury Ring Circular',
    url: 'https://www.nationaltrust.org.uk/visit/sussex/cissbury-ring',
    distance: '3–4 mi',
    milesNum: 3.5,
    difficulty: 'Easy',
    accessType: 'Train',
    accessDetail: 'Train to Worthing, then short bus ride north to Findon',
    highlights: '60-acre Iron Age hillfort (largest in Sussex) atop Neolithic flint mines (about 4000 BC). Wide views from the Isle of Wight to Seven Sisters.',
  },
  {
    name: 'Steyning Bowl & Chanctonbury Ring',
    url: 'https://steyningdownland.org/',
    distance: '5–6 mi',
    milesNum: 5.5,
    difficulty: 'Moderate',
    accessType: 'Train',
    accessDetail: 'Train to Shoreham-by-Sea (9 min), then bus to Steyning',
    highlights: 'Hilltop beech ring replanted after the 1987 storm, sitting above Romano-British temple remains with sweeping Wealden views.',
  },
  {
    name: 'Amberley to Arundel',
    url: 'https://www.walkingclub.org.uk/walk/amberley-to-arundel/',
    distance: '9 mi',
    milesNum: 9,
    difficulty: 'Easy',
    accessType: 'Train',
    accessDetail: 'Train to Amberley via Ford (about 1 hr 20); return from Arundel',
    highlights: 'Gentle wildflower meadows onto the Downs, riverside path beside the Arun, lunch at Burpham, finishing beneath Arundel Castle and Cathedral.',
  },
  {
    name: 'Southease & Rodmell to Lewes',
    url: 'https://www.southdowns.gov.uk/get-active/south-downs-walks/in-their-footsteps/',
    distance: '6.9 mi',
    milesNum: 6.9,
    difficulty: 'Moderate',
    accessType: 'Train',
    accessDetail: 'Train to Southease (request halt directly on the South Downs Way); return from Lewes',
    highlights: 'Round-towered church, YHA café, Virginia Woolf’s Monk’s House at Rodmell and the Abergavenny Arms walkers’ pub.',
  },
  {
    name: 'Firle Beacon Loop',
    distance: '4–5 mi',
    milesNum: 4.5,
    difficulty: 'Moderate',
    accessType: 'Train',
    accessDetail: 'Train to Glynde (via Lewes) or bus to West Firle',
    highlights: '217m chalk summit with Neolithic long barrow, gliders riding the ridge thermals, wide Ouse valley views and the Ram Inn below.',
  },
  {
    name: 'Hassocks to Upper Beeding',
    url: 'https://www.walkingclub.org.uk/walk/hassocks-to-upper-beeding/',
    distance: '10.1 mi',
    milesNum: 10.1,
    difficulty: 'Strenuous',
    accessType: 'Train',
    accessDetail: 'Train to Hassocks (15 min direct); bus back from Upper Beeding / Shoreham',
    highlights: 'Three climbs with wide ridge views, passing Devil’s Dyke mid-route before descending toward the Adur valley.',
  },
];

export const SDW_STAGES: SdwStage[] = [
  { stage: '1', route: 'Winchester to West Meon', url: 'https://www.nationaltrail.co.uk/en_GB/trails/south-downs-way/', distance: 'about 13 mi', access: 'Winchester direct by rail from Hove' },
  { stage: '2', route: 'West Meon to Petersfield', url: 'https://www.nationaltrail.co.uk/en_GB/trails/south-downs-way/', distance: 'about 11 mi', access: 'Petersfield (one change); bus link at West Meon' },
  { stage: '3', route: 'Petersfield to Cocking', url: 'https://www.nationaltrail.co.uk/en_GB/trails/south-downs-way/', distance: 'about 13 mi', access: 'Bus link at Cocking (best paired with Stage 2 overnight)' },
  { stage: '4', route: 'Cocking to Amberley', url: 'https://www.nationaltrail.co.uk/en_GB/trails/south-downs-way/', distance: 'about 13 mi', access: 'Amberley via Ford station' },
  { stage: '5', route: 'Amberley to Shoreham or Lancing', url: 'https://www.nationaltrail.co.uk/en_GB/trails/south-downs-way/', distance: '15.5 mi', access: 'Both stations direct from Hove' },
  { stage: '6', route: 'Hassocks to Upper Beeding', url: 'https://www.nationaltrail.co.uk/en_GB/trails/south-downs-way/', distance: '10.1 mi', access: 'Hassocks (15 min direct from Hove)' },
  { stage: '7', route: 'Hassocks to Lewes', url: 'https://www.nationaltrail.co.uk/en_GB/trails/south-downs-way/', distance: '11 mi', access: 'Both stations direct from Hove' },
  { stage: '8N', route: 'Southease to Eastbourne (inland bridleway)', url: 'https://www.nationaltrail.co.uk/en_GB/trails/south-downs-way/', distance: '17 mi', access: 'Southease sits directly on the trail' },
  { stage: '8S', route: 'Seaford to Eastbourne (coastal walkers-only)', url: 'https://www.nationaltrail.co.uk/en_GB/trails/south-downs-way/', distance: '13.6 mi', access: 'Both on the East Coastway line' },
];

export const LONG_TRAILS: LongTrail[] = [
  { name: "Monarch's Way", url: 'https://ldwa.org.uk/ldp/members/show_path.php?path_name=Monarch%27s+Way', length: '625 mi', summary: 'Worcester to Shoreham tracing Charles II’s 1651 escape; its final leg runs along Hove promenade to Shoreham.' },
  { name: 'Downs Link', url: 'https://www.westsussex.gov.uk/leisure-recreation-and-community/walking-horse-riding-and-cycling/downs-link/', length: '36.7 mi', summary: 'St Martha’s Hill (Surrey) to Steyning on a flat former railway bed, suited to gravel bikes and long runs from Shoreham station.' },
  { name: 'Sussex Border Path', url: 'https://www.sussexborderpath.co.uk/', length: '138 mi', summary: 'Thorney Island to Rye along the county boundary, linked to Mile Oak via the 33-mile Mid Sussex Link.' },
  { name: 'Vanguard Way', url: 'https://www.vanguardway.org.uk/', length: '66 mi', summary: 'Croydon to Newhaven; overlaps Cuckmere Haven and Seaford beach at the coastal finale.' },
  { name: '1066 Country Walk', url: 'https://www.visit1066country.com/things-to-do/1066-country-walk-p881061', length: '31 mi', summary: 'Pevensey to Rye via Battle through low-level meadows, oast houses and windmills.' },
  { name: 'Greensand Way', url: 'https://www.surreycc.gov.uk/culture-and-leisure/countryside/what-can-you-do/walking/long-walks/greensand-way', length: '108 mi', summary: 'Haslemere to Hamstreet across sandstone ridge woodland, a geological contrast to the chalk Downs.' },
];

export const RACES: RaceEntry[] = [
  { event: 'Brighton Half Marathon', url: 'https://brightonhalfmarathon.com/', slot: 'Sun 28 Feb 2027 (confirmed)', details: 'Flat seafront out-and-back starting on Hove Lawns (9:30am).' },
  { event: 'Moyleman Marathon', url: 'https://themoyleman.com/', slot: 'March (usual)', details: 'Hilly off-road trail marathon based in Lewes, run by Lewes AC.' },
  { event: 'Brighton Marathon Weekend', url: 'https://www.londonmarathonevents.co.uk/brighton-marathon-weekend', slot: 'Sun 4 Apr 2027 (confirmed)', details: 'Preston Park start, Madeira Drive finish.' },
  { event: 'South Downs Way 50 & 100', url: 'https://www.centurionrunning.com/races/south-downs-way-100-2027', slot: 'June (usual)', details: 'Centurion Running ultras along the National Trail ridge.' },
  { event: 'London to Brighton Bike Ride', url: 'https://www.bhf.org.uk/how-you-can-help/events/bike-rides/london-to-brighton-bike-ride', slot: 'June (usual)', details: '54 miles from South London to Madeira Drive, culminating up Ditchling Beacon.' },
  { event: 'Three Forts Challenge', url: 'https://www.threefortschallenge.org.uk/', slot: 'September (usual)', details: 'about 27 km trail run linking Chanctonbury Ring, Cissbury Ring and Devil’s Dyke.' },
  { event: 'Beachy Head Marathon', url: 'https://www.visiteastbourne.com/beachy-head-marathon', slot: 'Late October (usual)', details: 'Undulating off-road marathon finishing near Eastbourne.' },
  { event: 'Downslink Ultra', url: 'https://sussextrailevents.com/', slot: 'Autumn (usual)', details: 'Flat rail-trail ultra from Guildford to Shoreham (confirm next edition with organiser).' },
  { event: 'parkrun', url: 'https://www.parkrun.org.uk/brighton/', slot: 'Saturdays, 9am (free)', details: 'Hove Park and Preston Park (flat, multi-lap), plus Worthing, Horsham and Eastbourne.' },
];

export const CINEMAS: CinemaEntry[] = [
  {
    name: "Duke of York's Picturehouse",
    url: 'https://www.picturehouses.com/cinema/duke-of-york-s-picturehouse',
    location: 'Preston Circus, BN1 4NA · 1 screen',
    category: 'Independent',
    travel: '3.2 mi (15–25 min)',
    prices: 'Peak £13.40 · Off-peak £11.70 · Member £10.40 · Children £3',
    verdict: '1910s single-screen cinema with 35mm/70mm screenings and CINECITY festival hosting every autumn.',
  },
  {
    name: "Duke's at Komedia",
    url: 'https://www.picturehouses.com/cinema/duke-s-at-komedia',
    location: 'Gardner Street, North Laine, BN1 1UN · 2 screens',
    category: 'Independent',
    travel: '2.7 mi (about 20 min)',
    prices: 'Similar tier · Children £3 · Under-25 £5.99 Mon–Thu',
    verdict: 'Central sibling to Duke of York’s; one Regional Picturehouse membership covers both venues.',
  },
  {
    name: 'Depot',
    url: 'https://lewesdepot.org/',
    location: 'Pinwell Road, Lewes, BN7 2JS · 3 screens',
    category: 'Independent',
    travel: '8.5 mi (30–35 min by train)',
    prices: 'Mon–Thu £7/£9 · Fri–Sun £10 · U25 £5 · 50% off Tue',
    verdict: 'Converted print-works cinema with restaurant; 8-minute walk from Lewes station.',
  },
  {
    name: 'Dome Cinema',
    url: 'https://www.domecinema.co.uk/',
    location: 'Marine Parade, Worthing, BN11 3PT · 4 screens',
    category: 'Heritage & Club',
    travel: '11 mi (about 28 min by train)',
    prices: 'Off-peak £7.50 · Peak £8.50 · Bargain Mon £4.95 · Wknd AM £3.95',
    verdict: 'Opened 1911, Grade II* listed. Lowest regular ticket prices on the coast, with NT Live and specialist strands.',
  },
  {
    name: 'Ropetackle Centre Film Club',
    url: 'https://ropetacklecentre.co.uk/',
    location: 'Little High Street, Shoreham, BN43 5EG',
    category: 'Heritage & Club',
    travel: '4.5 mi (15–18 min by train)',
    prices: 'Season £40 (10 films) · Guest £8',
    verdict: 'Monthly curated film club (classics and arthouse); 9-minute train ride west.',
  },
  {
    name: 'Odeon Brighton',
    url: 'https://www.odeon.co.uk/cinemas/brighton/',
    location: 'Kingswest, West Street, BN1 2RE · 8 screens',
    category: 'Mainstream',
    travel: '1.8 mi (12–20 min)',
    prices: 'about £12–16 adult · myLimitless about £16.99/mo',
    verdict: 'Most walkable multiplex for mainstream releases; standard format (without Luxe seating), reopened Feb 2025.',
  },
  {
    name: 'Cineworld Brighton Marina',
    url: 'https://www.cineworld.co.uk/cinemas/x079b-cineworld-cinema-brighton/',
    location: 'Brighton Marina, BN2 5UF · 8 screens',
    category: 'Mainstream',
    travel: '4 mi (35–40 min by bus)',
    prices: '£10.60 (2D) · £12.80 (3D) · Unlimited about £17.99/mo',
    verdict: 'Free parking is its main advantage; awkward by public transport.',
  },
  {
    name: 'Connaught Theatre',
    url: 'https://wtm.uk/',
    location: 'Union Place, Worthing, BN11 1LG',
    category: 'Heritage & Club',
    travel: '11 mi (about 28 min by train)',
    prices: 'about £8–12',
    verdict: 'Civic theatre doubling as a cinema with Saturday Morning Pictures and matinees.',
  },
  {
    name: 'Attenborough Centre (ACCA)',
    url: 'https://www.attenboroughcentre.com/',
    location: 'University of Sussex, Falmer, BN1 9RA',
    category: 'Independent',
    travel: '6.5 mi (35–40 min)',
    prices: 'Varies by screening',
    verdict: 'Event venue hosting CINECITY autumn film and live-score programmes.',
  },
];

export const MARKETS: MarketEntry[] = [
  {
    name: 'Brighton Open Market',
    url: 'https://www.brightonopenmarket.co.uk/',
    when: 'Seven days (Mon–Fri 7–7, Sat 7–5, Sun 10–5)',
    where: 'Marshalls Row, off London Road, opposite The Level',
    notes: 'Permanent covered market (about 1.7 mi from Central Hove) with the widest everyday fresh produce in the city.',
  },
  {
    name: 'Lewes Farmers Market',
    url: 'https://www.commoncause.org.uk/lewes-farmers-market',
    when: 'Monthly Saturday (historically 1st)',
    where: 'Cliffe precinct by the Market Tower',
    notes: 'Longest-established farmers market in Sussex; pair with Cliffe High Street and Harveys Brewery.',
  },
  {
    name: 'Shoreham Farmers Market',
    url: 'https://www.adur-worthing.gov.uk/markets/',
    when: 'Monthly',
    where: 'Shoreham town centre',
    notes: 'Nine minutes west by train; pairs well with a promenade or Downs Link walk.',
  },
  {
    name: 'Steyning Farmers Market',
    url: 'https://visitsteyning.co.uk/',
    when: 'Monthly',
    where: 'Steyning High Street',
    notes: 'Historic Saxon market town beside a Chanctonbury Ring day walk.',
  },
  {
    name: 'Hove Farmers Market',
    when: 'Traditionally Saturday morning',
    where: 'Sites have rotated locally; confirm before setting out',
    notes: 'Check current local listings for exact venue and dates.',
  },
  {
    name: 'Horsham & Chichester Markets',
    url: 'https://www.visithorsham.co.uk/category/markets',
    when: 'Weekly and monthly',
    where: 'Horsham / Chichester town centres',
    notes: 'Worth the trip further afield; Chichester pairs well with Festival Theatre season (Apr–Oct).',
  },
];

export const VINEYARDS: VineyardEntry[] = [
  { name: 'Wiston Estate', url: 'https://www.wistonestate.com/', area: 'Near Steyning', driveTime: '25–30 min', visitStyle: 'Dining & Tours', notes: 'Sparkling wine producer with Chalk restaurant, dedicated tours, Pump House stays and 58 km of estate footpaths.' },
  { name: 'Ridgeview', url: 'https://www.ridgeview.co.uk/', area: 'Ditchling', driveTime: '20–25 min', visitStyle: 'Dining & Tours', notes: 'Closest estate to Hove (est. 1995). Year-round tastings plus The Rows and Vine restaurant.' },
  { name: 'Artelium', url: 'https://www.artelium.com/', area: 'Streat Lane, Hassocks', driveTime: 'about 25 min', visitStyle: 'Cellar Door', notes: 'Top-ten GB winery with cellar door, Artelium Kitchen and sculpture programme. Check Thu–Sun seasonal hours.' },
  { name: 'Rathfinny Estate', url: 'https://rathfinnyestate.com/', area: 'Alfriston', driveTime: '30–35 min', visitStyle: 'Dining & Tours', notes: 'Large estate with year-round tours, drop-in tastings, Flint Barns dining and B&B rooms.' },
  { name: 'Bolney Wine Estate', url: 'https://bolneywineestate.com/', area: 'Near Haywards Heath', driveTime: '30–35 min', visitStyle: 'Dining & Tours', notes: 'Family vineyard since 1972 with tours, bubbles bar and dog-friendly café.' },
  { name: 'Oxney Organic', url: 'https://oxneyestate.com/', area: 'Near Rye', driveTime: '1h–1h10', visitStyle: 'Cellar Door', notes: 'England’s largest single organic vineyard. Saturday tours Apr–Nov, farm shop and cottages.' },
  { name: 'Breaky Bottom', url: 'https://www.breakybottom.co.uk/', area: 'Near Rodmell', driveTime: '20–25 min', visitStyle: 'Check Ahead', notes: 'Small estate (est. 1974). Strictly by appointment or open days; do not turn up unannounced.' },
  { name: 'Nyetimber', url: 'https://nyetimber.com/', area: 'West Sussex', driveTime: 'about 40 min', visitStyle: 'Check Ahead', notes: 'Well-known sparkling producer, historically without a regular public cellar door.' },
  { name: 'Tinwood Estate', url: 'https://www.tinwoodestate.com/', area: 'Near Chichester', driveTime: '55m–1h10', visitStyle: 'Dining & Tours', notes: 'Modern estate with geodesic-dome tasting room and restaurant overlooking the vines.' },
];

export const DAY_TRIPS: DayTripEntry[] = [
  // Coast East
  { name: 'Seven Sisters Country Park', url: 'https://www.sevensisters.org.uk/', category: 'Coast East', travelTime: '45–50 min (Coaster 12)', carFree: true, cost: 'Free entry', notes: 'Chalk cliffs between Cuckmere Haven and Beachy Head; visitor centre on the A259.' },
  { name: 'Cuckmere Haven', url: 'https://www.sevensisters.org.uk/', category: 'Coast East', travelTime: '45–50 min (Coaster 12)', carFree: true, cost: 'Free', notes: 'Meandering estuary, oxbow lakes, shingle beach and WWII pillboxes; quietest on weekdays.' },
  { name: 'Birling Gap (NT)', url: 'https://www.nationaltrust.org.uk/visit/sussex/birling-gap-and-the-seven-sisters', category: 'Coast East', travelTime: '50–55 min (Coaster 12)', carFree: true, cost: 'Parking £2–£8 (NT free)', notes: 'Beach stair access, rock pools, fossils and café. Stay well clear of actively eroding cliff edges.' },
  { name: 'Beachy Head', url: 'https://www.visiteastbourne.com/explore/south-downs-national-park/beachy-head', category: 'Coast East', travelTime: '50 min', carFree: true, cost: 'Free', notes: 'Britain’s highest chalk sea cliff (162m) with Belle Tout lighthouse nearby.' },
  { name: 'Seaford Head', url: 'https://sussexwildlifetrust.org.uk/reserve/seaford-head/', category: 'Coast East', travelTime: '30–35 min (rail/bus)', carFree: true, cost: 'Free', notes: '150-hectare chalk grassland reserve with classic view across to the Seven Sisters.' },
  { name: 'Newhaven', url: 'https://www.newhavenfort.org.uk/', category: 'Coast East', travelTime: '20–25 min (rail/car)', carFree: true, cost: 'Varies', notes: 'Working port, fort museum and DFDS ferry crossing to Dieppe (check route funding status before booking).' },
  { name: 'Eastbourne', url: 'https://www.visiteastbourne.com/', category: 'Coast East', travelTime: '45–55 min (rail)', carFree: true, cost: 'Free seafront', notes: 'Victorian pier, Napoleonic Redoubt, Towner contemporary art gallery and August Airbourne airshow.' },
  { name: 'Bexhill-on-Sea', url: 'https://www.dlwp.com/', category: 'Coast East', travelTime: '1h05–1h15 (rail)', carFree: true, cost: 'Free gallery', notes: 'Grade I listed De La Warr Pavilion (1935), a Modernist arts centre on the front.' },
  { name: 'Hastings', url: 'https://www.visit1066country.com/', category: 'Coast East', travelTime: '1h15–1h20 (rail via BTN)', carFree: true, cost: 'Free Old Town', notes: 'Medieval twittens, The Stade fishing fleet, funicular railways, Hastings Contemporary and 660-acre country park.' },
  { name: 'Camber Sands', url: 'https://www.rother.gov.uk/leisure-and-events/beaches-and-coastline/camber-sands/', category: 'Coast East', travelTime: '1h30–1h40 (rail to Rye)', carFree: true, cost: 'Free beach', notes: '3-mile sandy dune beach. Water safety caution: sudden drop-offs and patchy lifeguard cover.' },
  { name: 'Dungeness', url: 'https://www.rspb.org.uk/days-out/reserves/dungeness', category: 'Coast East', travelTime: '1h45–2h (car)', carFree: false, cost: 'Free reserve', notes: 'Shingle headland, National Nature Reserve, two lighthouses and Derek Jarman’s Prospect Cottage.' },
  // Towns
  { name: 'Lewes', url: 'https://www.visitlewes.co.uk/', category: 'Towns', travelTime: '22–35 min (rail via BTN)', carFree: true, cost: 'Town free', notes: 'County town of East Sussex: castle, Anne of Cleves House, Harveys Brewery (1794), Depot cinema and 5 Nov Bonfire.' },
  { name: 'Rye', url: 'https://visitrye.co.uk/', category: 'Towns', travelTime: 'about 1h30 (rail)', carFree: true, cost: 'Town free', notes: 'Medieval Cinque Port with cobbled Mermaid Street, Ypres Tower, Lamb House (NT) and September Arts Festival.' },
  { name: 'Battle', url: 'https://www.english-heritage.org.uk/visit/places/1066-battle-of-hastings-abbey-and-battlefield/', category: 'Towns', travelTime: '1h20–1h30', carFree: true, cost: 'Abbey ticketed', notes: 'Battle Abbey (founded 1070) on the traditional site of the 1066 Battle of Hastings.' },
  { name: 'Arundel', url: 'https://www.visitarundel.co.uk/', category: 'Towns', travelTime: '35–45 min (rail via Barnham)', carFree: true, cost: 'Castle about £28', notes: '1067 privately owned castle (outside NT and EH) and Hansom’s 1873 Catholic cathedral above the River Arun.' },
  { name: 'Alfriston', url: 'https://www.alfristonparishcouncil.org.uk/visit-alfriston/', category: 'Towns', travelTime: '35–40 min', carFree: false, cost: 'Village free', notes: 'Cuckmere village on the South Downs Way; 14th-century Star Inn and NT’s first acquisition (Clergy House, 1896).' },
  { name: 'Ditchling', url: 'https://www.ditchlingmuseumartcraft.org.uk/', category: 'Towns', travelTime: '20–25 min', carFree: false, cost: 'Museum ticketed', notes: 'Arts-and-crafts village associated with Eric Gill and Edward Johnston; Ditchling Museum of Art + Craft.' },
  { name: 'Steyning', url: 'https://visitsteyning.co.uk/', category: 'Towns', travelTime: '25 min', carFree: true, cost: 'Free', notes: 'Saxon town beneath the Downs with historic pubs and ancient parish church.' },
  { name: 'Shoreham-by-Sea', url: 'https://www.adur-worthing.gov.uk/days-out-in-adur/shoreham-by-sea/', category: 'Towns', travelTime: '9–10 min (direct rail)', carFree: true, cost: 'Free', notes: 'Norman church, wooden tollbridge, Adur houseboats and UK’s oldest licensed Art Deco airport terminal.' },
  { name: 'Worthing', url: 'https://timeforworthing.uk/', category: 'Towns', travelTime: '25 min (direct rail)', carFree: true, cost: 'Free pier', notes: 'Art Deco pier and the Grade II* Dome Cinema (opened 1911).' },
  { name: 'Petworth', url: 'https://www.petworth-tc.gov.uk/', category: 'Towns', travelTime: '50 min', carFree: false, cost: 'Town free', notes: 'Antiques town wrapped around Petworth House and 1,000-acre Capability Brown deer park.' },
  // Houses & Gardens
  { name: 'Charleston, Firle', url: 'https://www.charleston.org.uk/', category: 'Houses & Gardens', travelTime: '30–35 min', carFree: false, cost: 'about £14–16', notes: 'Bloomsbury Group farmhouse of Vanessa Bell and Duncan Grant. Independent (outside NT); second gallery site in Lewes.' },
  { name: "Monk's House, Rodmell (NT)", url: 'https://www.nationaltrust.org.uk/visit/sussex/monks-house', category: 'Houses & Gardens', travelTime: '25–30 min', carFree: true, cost: '£13.20 (NT free)', notes: 'Virginia Woolf’s 17th-century cottage and writing lodge. Pre-booking essential; 6’6” car park barrier.' },
  { name: "Bateman's, Burwash (NT)", url: 'https://www.nationaltrust.org.uk/visit/sussex/batemans', category: 'Houses & Gardens', travelTime: '45–55 min', carFree: false, cost: '£19.80 (NT free)', notes: 'Rudyard Kipling’s 1634 Jacobean house, watermill and 300-acre estate.' },
  { name: 'Sheffield Park & Garden (NT)', url: 'https://www.nationaltrust.org.uk/visit/sussex/sheffield-park-and-garden', category: 'Houses & Gardens', travelTime: '35–40 min', carFree: false, cost: '£20.90 (NT free)', notes: 'Grade I five-lake Capability Brown landscape known for autumn colour; 15 min walk from Bluebell Railway.' },
  { name: 'Nymans, Handcross (NT)', url: 'https://www.nationaltrust.org.uk/visit/sussex/nymans', category: 'Houses & Gardens', travelTime: '30–35 min', carFree: false, cost: '£23.10 (NT/RHS free)', notes: 'Grade II* botanical garden around a partially ruined manor. No dogs inside the garden.' },
  { name: 'Wakehurst, Ardingly', url: 'https://www.kew.org/wakehurst', category: 'Houses & Gardens', travelTime: '35–40 min', carFree: false, cost: 'about £19–20', notes: 'Kew’s wild botanic garden and Millennium Seed Bank.' },
  { name: 'Great Dixter, Northiam', url: 'https://www.greatdixter.co.uk/', category: 'Houses & Gardens', travelTime: '1h–1h10', carFree: false, cost: 'about £13–18', notes: 'Christopher Lloyd’s garden around a 15th-century house. Independent; seasonal, usually closed Mondays.' },
  { name: 'Standen, East Grinstead (NT)', url: 'https://www.nationaltrust.org.uk/visit/sussex/standen-house-and-garden', category: 'Houses & Gardens', travelTime: '40–45 min', carFree: false, cost: 'about £14–16 (NT free)', notes: 'Arts and Crafts house with Morris & Co. interiors overlooking Ashdown Forest.' },
  { name: 'Bodiam Castle (NT)', url: 'https://www.nationaltrust.org.uk/visit/sussex/bodiam-castle', category: 'Houses & Gardens', travelTime: '1h10–1h20', carFree: false, cost: '£14.30–£16.50', notes: '14th-century moated castle ruin; 10% discount arriving via Kent & East Sussex steam railway.' },
  { name: 'Petworth House (NT)', url: 'https://www.nationaltrust.org.uk/visit/sussex/petworth', category: 'Houses & Gardens', travelTime: '50–55 min', carFree: false, cost: 'about £17–19 (NT free)', notes: 'NT’s largest art collection including J.M.W. Turner works; deer park generally free year-round.' },
  { name: 'Arundel Castle', url: 'https://www.arundelcastle.org/', category: 'Houses & Gardens', travelTime: '40–45 min', carFree: true, cost: 'about £28 (seasonal)', notes: 'Private seat of the Duke of Norfolk (outside NT and EH), open roughly April to October.' },
  { name: 'Pashley Manor Gardens', url: 'https://www.pashleymanorgardens.com/', category: 'Houses & Gardens', travelTime: '1h–1h10', carFree: false, cost: '£16 (HH free)', notes: 'Eleven acres known for spring tulips. Seasonal Tue–Sat and BH Mondays (closed Sundays).' },
  { name: 'Borde Hill Garden', url: 'https://bordehill.co.uk/', category: 'Houses & Gardens', travelTime: '25–30 min', carFree: false, cost: 'Confirm (HH free)', notes: '383 acres of Grade II* parkland, 13 garden rooms, zip-wire playground and glasshouse restaurant.' },
  { name: 'Herstmonceux Castle & Observatory', url: 'https://herstmonceux-castle.com/', category: 'Houses & Gardens', travelTime: 'about 1h', carFree: false, cost: 'Separate tickets', notes: '15th-century moated brick castle plus hands-on Observatory Science Centre.' },
  { name: 'The Bluebell Railway', url: 'https://www.bluebell-railway.com/', category: 'Houses & Gardens', travelTime: '35–40 min (or rail)', carFree: true, cost: 'about £22–24', notes: 'Eleven miles of heritage steam between East Grinstead and Sheffield Park.' },
  // Further Afield
  { name: 'Winchester', url: 'https://www.visitwinchester.co.uk/', category: 'Further Afield', travelTime: '1h10–1h20 car · about 1h35 rail', carFree: true, cost: 'Rail/entry varies', notes: 'Direct rail day trip from Hove: cathedral, Great Hall Round Table and historic centre.' },
  { name: 'Portsmouth', url: 'https://historicdockyard.co.uk/', category: 'Further Afield', travelTime: '1h–1h15 (rail/car)', carFree: true, cost: 'Dockyard ticketed', notes: 'Historic Dockyard (HMS Victory, Mary Rose, HMS Warrior) and Gunwharf Quays outlets.' },
  { name: 'Isle of Wight (Ryde)', url: 'https://www.visitisleofwight.co.uk/', category: 'Further Afield', travelTime: '1h30–2h door-to-door', carFree: true, cost: 'Ferry/hovercraft', notes: 'Wightlink fast catamaran (22 min) or Southsea–Ryde hovercraft (about 10 min) from Portsmouth.' },
  { name: 'Canterbury & Whitstable', url: 'https://www.canterbury.co.uk/', category: 'Further Afield', travelTime: 'about 2h car', carFree: false, cost: 'Cathedral ticketed', notes: 'UNESCO cathedral city paired with coastal oyster town 7 miles apart; full day or overnight.' },
  { name: 'Dieppe, France (via Newhaven)', url: 'https://www.dfds.com/en-gb/passenger-ferries/ferry-crossings/ferries-to-france/newhaven-dieppe', category: 'Further Afield', travelTime: '25 min + 4h crossing', carFree: true, cost: 'From about £117 car+4', notes: 'Closest sea crossing from Hove via DFDS; confirm current sailings before booking.' },
];
