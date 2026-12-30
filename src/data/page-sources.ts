import type { PageSource } from '../types/sources';

const READ_DATE = '30 December 2026';

export const PAGE_SOURCES: Record<string, { lastChecked: string; sources: PageSource[] }> = {
  '/': {
    lastChecked: READ_DATE,
    sources: [
      {
        title: 'Brighton & Hove City Council: How much council tax 2026 to 2027',
        url: 'https://www.brighton-hove.gov.uk/council-tax/council-tax-information/how-much-council-tax-2026-2027',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: The Avenues Conservation Area',
        url: 'https://www.brighton-hove.gov.uk/planning/heritage/avenues-conservation-area',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: Coastal protection',
        url: 'https://www.brighton-hove.gov.uk/environment/how-we-protect-our-environment/coastal-protection',
        dateRead: READ_DATE,
      },
      {
        title: 'Southern Railway: Brighton Main Line engineering work',
        url: 'https://www.southernrailway.com/service-updates/service-updates/brighton-main-line-engineering-work',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove Buses: Industrial action update',
        url: 'https://www.buses.co.uk/industrial-action-update',
        dateRead: READ_DATE,
      },
      {
        title: 'Met Office: UK climate averages (1991 to 2020)',
        url: 'https://www.metoffice.gov.uk/research/climate/maps-and-data/location-specific-long-term-averages',
        dateRead: READ_DATE,
      },
    ],
  },
  '/governance/': {
    lastChecked: READ_DATE,
    sources: [
      {
        title: 'Brighton & Hove City Council: The Avenues Conservation Area',
        url: 'https://www.brighton-hove.gov.uk/planning/heritage/avenues-conservation-area',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: Article 4 Direction, The Avenues',
        url: 'https://www.brighton-hove.gov.uk/planning/heritage/article-4-direction-avenues',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: List of Article 4 Directions',
        url: 'https://www.brighton-hove.gov.uk/list-article-4-directions-brighton-hove',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: How much council tax 2026 to 2027',
        url: 'https://www.brighton-hove.gov.uk/council-tax/council-tax-information/how-much-council-tax-2026-2027',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: Council budget 2026 to 2027',
        url: 'https://www.brighton-hove.gov.uk/council-and-democracy/council-data-and-finance/council-budget-2026-2027',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: Devolution in Sussex and Brighton',
        url: 'https://www.brighton-hove.gov.uk/council-and-democracy/devolution-sussex-and-brighton',
        dateRead: READ_DATE,
      },
      {
        title: 'UK Legislation: The Sussex and Brighton Combined County Authority Regulations 2026',
        url: 'https://www.legislation.gov.uk/uksi/2026/362',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: Parking zones',
        url: 'https://www.brighton-hove.gov.uk/parking-zones',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: Zone N paid parking (Central Hove)',
        url: 'https://www.brighton-hove.gov.uk/parking/street-parking/paid-parking-zone-prices/zone-n-paid-parking-central-hove',
        dateRead: READ_DATE,
      },
      {
        title: 'GOV.UK: Council Tax bands',
        url: 'https://www.gov.uk/council-tax-bands',
        dateRead: READ_DATE,
      },
      {
        title: 'Historic England: The Hove Club (Grade II listing 1205450)',
        url: 'https://historicengland.org.uk/listing/the-list/list-entry/1205450',
        dateRead: READ_DATE,
      },
    ],
  },
  '/seafront-and-flood/': {
    lastChecked: READ_DATE,
    sources: [
      {
        title: 'GOV.UK: Check long term flood risk',
        url: 'https://check-long-term-flood-risk.service.gov.uk/postcode',
        dateRead: READ_DATE,
      },
      {
        title: 'Flood Re: Eligibility criteria',
        url: 'https://www.floodre.co.uk/find-an-insurer/eligibility-criteria/',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: Coastal protection',
        url: 'https://www.brighton-hove.gov.uk/environment/how-we-protect-our-environment/coastal-protection',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: Work begins to extend beach and protect coastline',
        url: 'https://www.brighton-hove.gov.uk/news/2026/work-begins-next-week-extend-beach-and-protect-our-coastline',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: Hove Beach Park',
        url: 'https://www.brighton-hove.gov.uk/city-regeneration/major-developments/hove-beach-park',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: King Alfred Leisure Centre Cabinet Report',
        url: 'https://democracy.brighton-hove.gov.uk/documents/s209933/King%20Alfred%20Leisure%20Centre%20Regeneration%20Project%20Cabinet%20Report.pdf',
        dateRead: READ_DATE,
      },
      {
        title: "Brighton & Hove City Council: Rebuilding the King's Road arches",
        url: 'https://www.brighton-hove.gov.uk/libraries-leisure-and-arts/seafront/rebuilding-seafront-arches',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: Madeira Terrace restoration',
        url: 'https://www.brighton-hove.gov.uk/city-regeneration/major-developments/madeira-terrace-restoration',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: Beach huts',
        url: 'https://www.brighton-hove.gov.uk/beach-huts',
        dateRead: READ_DATE,
      },
      {
        title: 'Lagoon Watersports',
        url: 'https://www.lagoon.co.uk/',
        dateRead: READ_DATE,
      },
      {
        title: 'Sea Lanes Brighton',
        url: 'https://www.sealanesbrighton.co.uk/',
        dateRead: READ_DATE,
      },
      {
        title: "Volk's Electric Railway",
        url: 'https://volksrailway.org.uk/',
        dateRead: READ_DATE,
      },
    ],
  },
  '/getting-around/': {
    lastChecked: READ_DATE,
    sources: [
      {
        title: 'Southern Railway',
        url: 'https://www.southernrailway.com/',
        dateRead: READ_DATE,
      },
      {
        title: 'Southern Railway: Planned engineering works',
        url: 'https://www.southernrailway.com/travel-information/plan-your-journey/planned-engineering-works',
        dateRead: READ_DATE,
      },
      {
        title: 'Gatwick Express',
        url: 'https://www.gatwickexpress.com/',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove Buses: Fares from 1 January 2027',
        url: 'https://www.buses.co.uk/Fares-27',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove Buses: Tickets',
        url: 'https://www.buses.co.uk/tickets',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: A259 Hove to Portslade Active Travel Scheme',
        url: 'https://www.brighton-hove.gov.uk/city-regeneration/major-developments/a259-hove-portslade-active-travel-scheme',
        dateRead: READ_DATE,
      },
      {
        title: 'Beryl: Brighton & Hove BikeShare',
        url: 'https://beryl.cc/scheme/brighton-and-hove',
        dateRead: READ_DATE,
      },
      {
        title: 'Co-wheels Car Club',
        url: 'https://www.co-wheels.org.uk/',
        dateRead: READ_DATE,
      },
      {
        title: 'Enterprise Car Club',
        url: 'https://www.enterprisecarclub.co.uk/',
        dateRead: READ_DATE,
      },
      {
        title: 'National Express',
        url: 'https://www.nationalexpress.com/en',
        dateRead: READ_DATE,
      },
      {
        title: 'DFDS: Newhaven to Dieppe',
        url: 'https://www.dfds.com/en-gb/passenger-ferries/ferry-crossings/ferries-to-france/newhaven-dieppe',
        dateRead: READ_DATE,
      },
      {
        title: 'GOV.UK: Driving in a Clean Air Zone',
        url: 'https://www.gov.uk/guidance/driving-in-a-clean-air-zone',
        dateRead: READ_DATE,
      },
    ],
  },
  '/schools-and-family/': {
    lastChecked: READ_DATE,
    sources: [
      {
        title: 'Brighton & Hove City Council: Admission arrangements 2027 to 2028',
        url: 'https://www.brighton-hove.gov.uk/schools-and-learning/school-policies-reports-strategies-and-other-documents/admission-arrangements-brighton-hove-schools-2027-2028',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: How school places are offered',
        url: 'https://www.brighton-hove.gov.uk/schools-and-learning/apply-accept-or-appeal-school-place/how-school-places-are-offered',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: Secondary school catchment areas',
        url: 'https://www.brighton-hove.gov.uk/schools-and-learning/apply-accept-or-appeal-school-place/about-secondary-school-catchment-areas',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: Schools map',
        url: 'https://applyforaschool.brighton-hove.gov.uk/p/schoolsmap',
        dateRead: READ_DATE,
      },
      {
        title: 'The Bilingual Primary School',
        url: 'https://www.bilingualprimaryschool.org.uk/',
        dateRead: READ_DATE,
      },
      {
        title: 'Ofsted: The Bilingual Primary School (138261)',
        url: 'https://reports.ofsted.gov.uk/provider/21/138261',
        dateRead: READ_DATE,
      },
      {
        title: 'La Casita Nursery',
        url: 'https://www.lacasitanursery.co.uk/',
        dateRead: READ_DATE,
      },
      {
        title: 'Ofsted: La Casita (EY474805)',
        url: 'https://reports.ofsted.gov.uk/provider/15/EY474805',
        dateRead: READ_DATE,
      },
      {
        title: 'GOV.UK: Check eligibility for free childcare for working parents',
        url: 'https://www.gov.uk/free-childcare-if-working/check-youre-eligible',
        dateRead: READ_DATE,
      },
      {
        title: 'Les Franglophones',
        url: 'https://www.lesfranglophones.co.uk/',
        dateRead: READ_DATE,
      },
      {
        title: 'The Montessori Place',
        url: 'https://themontessoriplace.org.uk/',
        dateRead: READ_DATE,
      },
      {
        title: 'BHASVIC',
        url: 'https://www.bhasvic.ac.uk/',
        dateRead: READ_DATE,
      },
      {
        title: 'Varndean College',
        url: 'https://www.varndean.ac.uk/',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton College',
        url: 'https://www.brightoncollege.org.uk/',
        dateRead: READ_DATE,
      },
      {
        title: 'Roedean School',
        url: 'https://roedean.co.uk/',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton Girls GDST',
        url: 'https://www.gdst.net/school/brighton-girls/',
        dateRead: READ_DATE,
      },
    ],
  },
  '/setting-up-and-living-year/': {
    lastChecked: READ_DATE,
    sources: [
      {
        title: 'Southern Water',
        url: 'https://www.southernwater.co.uk/',
        dateRead: READ_DATE,
      },
      {
        title: 'UK Power Networks',
        url: 'https://www.ukpowernetworks.co.uk/',
        dateRead: READ_DATE,
      },
      {
        title: 'Openreach: Fibre checker',
        url: 'https://www.openreach.com/fibre-checker',
        dateRead: READ_DATE,
      },
      {
        title: 'NHS: Trinity Medical Centre, Hove (G81070)',
        url: 'https://www.nhs.uk/services/gp-surgery/trinity-medical-centre/G81070',
        dateRead: READ_DATE,
      },
      {
        title: 'WellBN Healthcare',
        url: 'https://www.wellbn.co.uk/',
        dateRead: READ_DATE,
      },
      {
        title: 'University Hospitals Sussex NHS Foundation Trust',
        url: 'https://www.uhsussex.nhs.uk/',
        dateRead: READ_DATE,
      },
      {
        title: 'Practice Plus Brighton Station Health Centre',
        url: 'https://www.practiceplusbrightonstation.nhs.uk/',
        dateRead: READ_DATE,
      },
      {
        title: 'University Hospitals Sussex: Hove Polyclinic',
        url: 'https://www.uhsussex.nhs.uk/hospitals/sites/hove-polyclinic/',
        dateRead: READ_DATE,
      },
      {
        title: "Sussex Women's Health (maternity)",
        url: 'https://womenshealthsussex.org/',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: Bins and collections',
        url: 'https://www.brighton-hove.gov.uk/rubbish-recycling-and-streets/bins-and-collections',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: Food waste collections',
        url: 'https://www.brighton-hove.gov.uk/rubbish-recycling-and-streets/bins-and-collections/food-waste-collections',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: Garden waste collections',
        url: 'https://www.brighton-hove.gov.uk/rubbish-recycling-and-streets/bins-and-collections/garden-waste-collections',
        dateRead: READ_DATE,
      },
      {
        title: 'Met Office: UK climate averages (1991 to 2020)',
        url: 'https://www.metoffice.gov.uk/research/climate/maps-and-data/location-specific-long-term-averages',
        dateRead: READ_DATE,
      },
      {
        title: 'Sussex Cricket',
        url: 'https://sussexcricket.co.uk/',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove Albion',
        url: 'https://www.brightonandhovealbion.com/',
        dateRead: READ_DATE,
      },
      {
        title: 'Churchill Square',
        url: 'https://www.churchillsquare.com/en',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton Open Market',
        url: 'https://www.brightonopenmarket.co.uk/',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton Festival',
        url: 'https://brightonfestival.org/',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton Fringe',
        url: 'https://www.brightonfringe.org/',
        dateRead: READ_DATE,
      },
      {
        title: 'Artists Open Houses',
        url: 'https://aoh.org.uk/',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove Pride',
        url: 'https://www.brighton-pride.org/',
        dateRead: READ_DATE,
      },
      {
        title: 'Goodwood Festival of Speed',
        url: 'https://www.goodwood.com/motorsport/festival-of-speed/',
        dateRead: READ_DATE,
      },
      {
        title: 'Same Sky: Burning the Clocks',
        url: 'https://samesky.co.uk/burning-the-clocks-2/',
        dateRead: READ_DATE,
      },
    ],
  },
  '/downs-and-sussex/': {
    lastChecked: READ_DATE,
    sources: [
      {
        title: 'South Downs National Park Authority',
        url: 'https://www.southdowns.gov.uk/',
        dateRead: READ_DATE,
      },
      {
        title: 'National Trails: South Downs Way',
        url: 'https://www.nationaltrail.co.uk/en_GB/trails/south-downs-way/',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: The Undercliff Walk',
        url: 'https://www.brighton-hove.gov.uk/libraries-leisure-and-arts/seafront/undercliff-walk',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove Buses',
        url: 'https://www.buses.co.uk/',
        dateRead: READ_DATE,
      },
      {
        title: 'National Trust: Sussex',
        url: 'https://www.nationaltrust.org.uk/visit/sussex',
        dateRead: READ_DATE,
      },
    ],
  },
  '/where-to-look-things-up/': {
    lastChecked: READ_DATE,
    sources: [
      {
        title: 'Brighton & Hove News: Planning',
        url: 'https://www.brightonandhovenews.org/category/planning/',
        dateRead: READ_DATE,
      },
      {
        title: 'BHCC Planning Register',
        url: 'https://planningapps.brighton-hove.gov.uk/online-applications/',
        dateRead: READ_DATE,
      },
      {
        title: 'Hove Civic Society',
        url: 'https://www.hovecivicsociety.org/',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council',
        url: 'https://www.brighton-hove.gov.uk/',
        dateRead: READ_DATE,
      },
      {
        title: 'Southern Railway: Planned engineering works',
        url: 'https://www.southernrailway.com/travel-information/plan-your-journey/planned-engineering-works',
        dateRead: READ_DATE,
      },
      {
        title: 'South Downs National Park Authority',
        url: 'https://www.southdowns.gov.uk/',
        dateRead: READ_DATE,
      },
    ],
  },
  '/privacy/': {
    lastChecked: READ_DATE,
    sources: [
      {
        title: 'Vercel Web Analytics privacy policy',
        url: 'https://vercel.com/docs/analytics/privacy-policy',
        dateRead: READ_DATE,
      },
      {
        title: 'MailerLite privacy policy',
        url: 'https://www.mailerlite.com/legal/privacy-policy',
        dateRead: READ_DATE,
      },
    ],
  },
  '/corrections/': {
    lastChecked: READ_DATE,
    sources: [
      {
        title: 'Brighton & Hove Buses: Fares from 1 January 2027',
        url: 'https://www.buses.co.uk/Fares-27',
        dateRead: READ_DATE,
      },
      {
        title: 'Goodwood Festival of Speed',
        url: 'https://www.goodwood.com/motorsport/festival-of-speed/',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: Beach huts',
        url: 'https://www.brighton-hove.gov.uk/beach-huts',
        dateRead: READ_DATE,
      },
    ],
  },
  '/about/': {
    lastChecked: READ_DATE,
    sources: [],
  },
  '/closures/': {
    lastChecked: READ_DATE,
    sources: [
      {
        title: 'Brighton & Hove Buses: Industrial action update',
        url: 'https://www.buses.co.uk/industrial-action-update',
        dateRead: READ_DATE,
      },
      {
        title: 'Southern Railway: Brighton Main Line engineering work',
        url: 'https://www.southernrailway.com/service-updates/service-updates/brighton-main-line-engineering-work',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: Important dates for school applications',
        url: 'https://www.brighton-hove.gov.uk/schools-and-learning/apply-accept-or-appeal-school-place/school-applications/important-dates-school-applications',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: Cabinet meeting, 21 January 2027',
        url: 'https://democracy.brighton-hove.gov.uk/ieListDocuments.aspx?CId=1110&MId=12302&Ver=4',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton Half Marathon',
        url: 'https://brightonhalfmarathon.com/',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton Marathon Weekend',
        url: 'https://www.londonmarathonevents.co.uk/brighton-marathon-weekend',
        dateRead: READ_DATE,
      },
    ],
  },
  '/closures/february-2027/': {
    lastChecked: READ_DATE,
    sources: [
      {
        title: 'Southern Railway: Brighton Main Line engineering work',
        url: 'https://www.southernrailway.com/service-updates/service-updates/brighton-main-line-engineering-work',
        dateRead: READ_DATE,
      },
      {
        title: 'Southern Railway: Planned engineering works',
        url: 'https://www.southernrailway.com/travel-information/plan-your-journey/planned-engineering-works',
        dateRead: READ_DATE,
      },
    ],
  },
  '/can-i-change-my-windows/': {
    lastChecked: READ_DATE,
    sources: [
      {
        title: 'Brighton & Hove City Council: Article 4 Direction, The Avenues',
        url: 'https://www.brighton-hove.gov.uk/planning/heritage/article-4-direction-avenues',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: The Avenues Conservation Area',
        url: 'https://www.brighton-hove.gov.uk/planning/heritage/avenues-conservation-area',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: List of Article 4 Directions',
        url: 'https://www.brighton-hove.gov.uk/list-article-4-directions-brighton-hove',
        dateRead: READ_DATE,
      },
    ],
  },
  '/what-colour-can-i-paint-the-front/': {
    lastChecked: READ_DATE,
    sources: [
      {
        title: 'Brighton & Hove City Council: Article 4 Direction, The Avenues',
        url: 'https://www.brighton-hove.gov.uk/planning/heritage/article-4-direction-avenues',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: The Avenues Conservation Area',
        url: 'https://www.brighton-hove.gov.uk/planning/heritage/avenues-conservation-area',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: Article 4 Direction, satellite dishes and other aerials',
        url: 'https://www.brighton-hove.gov.uk/planning/heritage/article-4-direction-satellite-dishes-and-other-aerials',
        dateRead: READ_DATE,
      },
    ],
  },
  '/how-long-is-the-zone-n-queue/': {
    lastChecked: READ_DATE,
    sources: [
      {
        title: 'Brighton & Hove City Council: Parking zones',
        url: 'https://www.brighton-hove.gov.uk/parking-zones',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: Zone N paid parking (Central Hove)',
        url: 'https://www.brighton-hove.gov.uk/parking/street-parking/paid-parking-zone-prices/zone-n-paid-parking-central-hove',
        dateRead: READ_DATE,
      },
    ],
  },
  '/which-car-clubs-are-left/': {
    lastChecked: READ_DATE,
    sources: [
      {
        title: 'Co-wheels Car Club',
        url: 'https://www.co-wheels.org.uk/',
        dateRead: READ_DATE,
      },
      {
        title: 'Enterprise Car Club',
        url: 'https://www.enterprisecarclub.co.uk/',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: Parking zones',
        url: 'https://www.brighton-hove.gov.uk/parking-zones',
        dateRead: READ_DATE,
      },
    ],
  },
  '/can-my-block-get-flood-re/': {
    lastChecked: READ_DATE,
    sources: [
      {
        title: 'Flood Re: Eligibility criteria',
        url: 'https://www.floodre.co.uk/find-an-insurer/eligibility-criteria/',
        dateRead: READ_DATE,
      },
      {
        title: 'GOV.UK: Check long term flood risk',
        url: 'https://check-long-term-flood-risk.service.gov.uk/postcode',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: Coastal protection',
        url: 'https://www.brighton-hove.gov.uk/environment/how-we-protect-our-environment/coastal-protection',
        dateRead: READ_DATE,
      },
    ],
  },
  '/which-gate-for-west-hove-infant/': {
    lastChecked: READ_DATE,
    sources: [
      {
        title: 'Brighton & Hove City Council: Admission arrangements 2027 to 2028',
        url: 'https://www.brighton-hove.gov.uk/schools-and-learning/school-policies-reports-strategies-and-other-documents/admission-arrangements-brighton-hove-schools-2027-2028',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: How school places are offered',
        url: 'https://www.brighton-hove.gov.uk/schools-and-learning/apply-accept-or-appeal-school-place/how-school-places-are-offered',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: Important dates for school applications',
        url: 'https://www.brighton-hove.gov.uk/schools-and-learning/apply-accept-or-appeal-school-place/school-applications/important-dates-school-applications',
        dateRead: READ_DATE,
      },
    ],
  },
  '/works/': {
    lastChecked: READ_DATE,
    sources: [
      {
        title: 'Brighton & Hove City Council: King Alfred development',
        url: 'https://www.brighton-hove.gov.uk/city-regeneration/major-developments/king-alfred-development',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: A259 Hove to Portslade Active Travel Scheme',
        url: 'https://www.brighton-hove.gov.uk/city-regeneration/major-developments/a259-hove-portslade-active-travel-scheme',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: Coastal protection',
        url: 'https://www.brighton-hove.gov.uk/environment/how-we-protect-our-environment/coastal-protection',
        dateRead: READ_DATE,
      },
    ],
  },
  '/windows/': {
    lastChecked: READ_DATE,
    sources: [
      {
        title: 'Brighton & Hove City Council: Article 4 Direction, The Avenues',
        url: 'https://www.brighton-hove.gov.uk/planning/heritage/article-4-direction-avenues',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: Article 4 Directions',
        url: 'https://www.brighton-hove.gov.uk/planning/heritage/article-4-directions',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: List of Article 4 Directions',
        url: 'https://www.brighton-hove.gov.uk/list-article-4-directions-brighton-hove',
        dateRead: READ_DATE,
      },
      {
        title: 'UK Legislation: Planning (Listed Buildings and Conservation Areas) Act 1990',
        url: 'https://www.legislation.gov.uk/ukpga/1990/9/contents',
        dateRead: READ_DATE,
      },
    ],
  },
  '/report/': {
    lastChecked: READ_DATE,
    sources: [
      {
        title: 'Brighton & Hove City Council: How much council tax 2026 to 2027',
        url: 'https://www.brighton-hove.gov.uk/council-tax/council-tax-information/how-much-council-tax-2026-2027',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: Article 4 Direction, The Avenues',
        url: 'https://www.brighton-hove.gov.uk/planning/heritage/article-4-direction-avenues',
        dateRead: READ_DATE,
      },
      {
        title: 'Flood Re: Eligibility criteria',
        url: 'https://www.floodre.co.uk/find-an-insurer/eligibility-criteria/',
        dateRead: READ_DATE,
      },
      {
        title: 'Brighton & Hove City Council: Parking zones',
        url: 'https://www.brighton-hove.gov.uk/parking-zones',
        dateRead: READ_DATE,
      },
    ],
  },
  '/broadband/': {
    lastChecked: READ_DATE,
    sources: [
      {
        title: 'Openreach: Fibre checker',
        url: 'https://www.openreach.com/fibre-checker',
        dateRead: READ_DATE,
      },
      {
        title: 'Ofcom: Mobile coverage checker',
        url: 'https://checker.ofcom.org.uk/en-gb/mobile-coverage',
        dateRead: READ_DATE,
      },
      {
        title: 'CityFibre',
        url: 'https://cityfibre.com/',
        dateRead: READ_DATE,
      },
      {
        title: 'Hyperoptic',
        url: 'https://www.hyperoptic.com/',
        dateRead: READ_DATE,
      },
    ],
  },
};
