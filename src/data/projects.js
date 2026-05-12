// Image paths. All served from /public/img/{Buildings,Interior}/.
const B = (file) => `/img/Buildings/${file}`
const I = (file) => `/img/Interior/${file}`

export const projects = [
  {
    id: 1,
    slug: 'villa-serenity',
    title: 'Villa Serenity',
    location: 'Tromsø, Norway',
    category: 'Residential',
    year: '2024',
    area: '420 m²',
    client: 'Private',
    tagline: 'A lakeside dwelling carved in pale stone and birch.',
    description:
      'Set on a sheltered fjord ridge, Villa Serenity dissolves the boundary between interior and landscape. The plan unfolds as three intersecting volumes wrapped in vertical birch, each one anchored to a moment of view: sunrise across the water, the silver afternoon on the granite, the long northern dusk.',
    intent:
      'We worked with the client to compose a year-round home that holds light through every season: luminous in summer, ember-warm under winter snow.',
    materials: ['Vertical birch', 'Brushed Norwegian granite', 'Oxidised steel', 'Linen plaster'],
    cover: B('luke-van-zyl-koH7IVuwRLw-unsplash.jpg'),
    image: B('luke-van-zyl-koH7IVuwRLw-unsplash.jpg'),
    gallery: [
      B('luke-van-zyl-koH7IVuwRLw-unsplash.jpg'),
      I('jason-briscoe-UV81E0oXXWQ-unsplash.jpg'),
      I('roberto-nickson-edyjoW4GDb8-unsplash.jpg'),
      B('lance-anderson-QdAAasrZhdk-unsplash.jpg'),
      I('kara-eads-L7EwHkq1B2s-unsplash.jpg'),
    ],
    featured: true,
  },
  {
    id: 2,
    slug: 'axis-tower',
    title: 'Axis Tower',
    location: 'Copenhagen, Denmark',
    category: 'Commercial',
    year: '2023',
    area: '38,500 m²',
    client: 'Nordhavn Holdings',
    tagline: 'A sculpted spine reshaping the harbour skyline.',
    description:
      'Axis Tower rises from a former shipping quay as a quiet civic gesture: twenty-two floors of mixed workspace, residence and ground-floor commons. Its faceted limestone skin folds with the wind, casting a slow shadow across the harbour as the sun moves.',
    intent:
      'Our brief: a high-performance commercial address that resists the generic curtain wall vocabulary and pays its respect to Copenhagen’s civic scale.',
    materials: ['Reconstituted limestone', 'Low-iron glass', 'Patinated bronze', 'Reclaimed Douglas fir'],
    cover: B('zac-gudakov-5QLCohwVndQ-unsplash.jpg'),
    image: B('zac-gudakov-5QLCohwVndQ-unsplash.jpg'),
    gallery: [
      B('zac-gudakov-5QLCohwVndQ-unsplash.jpg'),
      B('naksha-banwao-QSXDXnYE8WQ-unsplash.jpg'),
      B('salman-saqib-z6UAWpQAhXs-unsplash.jpg'),
      B('juan-verdaguer-aguerrebehere-mcSZ1pNmUNU-unsplash.jpg'),
    ],
    featured: true,
  },
  {
    id: 3,
    slug: 'library-pavilion',
    title: 'Library Pavilion',
    location: 'Uppsala, Sweden',
    category: 'Commercial',
    year: '2024',
    area: '6,200 m²',
    client: 'Municipality of Uppsala',
    tagline: 'A luminous civic room held by raw concrete.',
    description:
      'A single uninterrupted reading hall held aloft by twelve tapered concrete piers. Daylight enters laterally, washing across pale ash shelving and a polished terrazzo floor flecked with local granite. The pavilion sits between an old orchard and a low canal, framing both.',
    intent:
      'We treated the library not as a building but as a public room: open at every edge, with circulation paths that allow strangers to drift in from any direction.',
    materials: ['Board-formed concrete', 'European ash', 'Terrazzo with Uppland granite', 'Hand-blown glass'],
    cover: B('olivergotting-library-5641389_1920.jpg'),
    image: B('olivergotting-library-5641389_1920.jpg'),
    gallery: [
      B('olivergotting-library-5641389_1920.jpg'),
      B('edgar-louis-WnnPvEQOgPw-unsplash.jpg'),
      I('iwood-R5v8Xtc0ecg-unsplash.jpg'),
      I('li-yang-a8iCZvtrHpQ-unsplash.jpg'),
    ],
    featured: true,
  },
  {
    id: 4,
    slug: 'the-loft-interior',
    title: 'The Loft',
    location: 'Helsinki, Finland',
    category: 'Interior',
    year: '2023',
    area: '180 m²',
    client: 'Private',
    tagline: 'An industrial shell tempered into a Nordic home.',
    description:
      'A converted printworks reframed as a long single volume: soft plaster walls, a single steel staircase, and a sequence of openings that re-orient the apartment toward morning light over the canal.',
    intent:
      'The owners wanted a calm, slow home for a young family: interiors that would absorb noise, soften winter, and disclose their detail slowly over years.',
    materials: ['Lime plaster', 'Rift-cut oak', 'Blackened steel', 'Wool boucle'],
    cover: I('roberto-nickson-emqnSQwQQDo-unsplash.jpg'),
    image: I('roberto-nickson-emqnSQwQQDo-unsplash.jpg'),
    gallery: [
      I('roberto-nickson-emqnSQwQQDo-unsplash.jpg'),
      I('spacejoy-TKFskJy8PQ8-unsplash.jpg'),
      I('lotus-design-n-print-Alp8v3dpGh0-unsplash.jpg'),
      I('jason-briscoe-AQl-J19ocWE-unsplash.jpg'),
      I('ronnie-george-m78oBvRHBm0-unsplash.jpg'),
    ],
    featured: false,
  },
  {
    id: 5,
    slug: 'coastal-residence',
    title: 'Coastal Residence',
    location: 'Bergen, Norway',
    category: 'Residential',
    year: '2022',
    area: '310 m²',
    client: 'Private',
    tagline: 'A clifftop home oriented to ocean and weather.',
    description:
      'Anchored to a granite outcrop above the North Sea, the residence opens fully to the southwest while turning a low protective shoulder against the prevailing winter wind. A single linear roof runs the length of the site, holding the volumes beneath.',
    intent:
      'The clients asked for a year-round refuge robust enough to be lived in alone in winter: a place where weather is part of the architecture, not held outside it.',
    materials: ['Charred pine cladding', 'Slate roofing', 'Solid bronze hardware', 'Hand-troweled tadelakt'],
    cover: B('lance-anderson-QdAAasrZhdk-unsplash.jpg'),
    image: B('lance-anderson-QdAAasrZhdk-unsplash.jpg'),
    gallery: [
      B('lance-anderson-QdAAasrZhdk-unsplash.jpg'),
      B('juan-verdaguer-aguerrebehere-mcSZ1pNmUNU-unsplash.jpg'),
      I('zac-gudakov-mw_mj-noYHM-unsplash.jpg'),
      I('jason-briscoe-UV81E0oXXWQ-unsplash.jpg'),
    ],
    featured: false,
  },
  {
    id: 6,
    slug: 'urban-courtyard',
    title: 'Urban Courtyard',
    location: 'Aarhus, Denmark',
    category: 'Landscape',
    year: '2024',
    area: '1,140 m²',
    client: 'Vesterbro Co-housing',
    tagline: 'A green sanctuary held inside the block.',
    description:
      'A communal courtyard for a residential block, designed as a sequence of small rooms: a stone vestibule, a planted clearing, a long bench against the brick. The planting palette is intentionally local and slow-growing: hornbeam, hazel, lavender, sea thrift.',
    intent:
      'We resisted the temptation to design a single readable image. Instead, the courtyard is composed for years of small discoveries by the residents who live around it.',
    materials: ['Reclaimed brick paving', 'Corten edges', 'Indigenous Danish planting', 'Granite seat-blocks'],
    cover: B('andre-francois-mckenzie-08uIUe2a9XY-unsplash.jpg'),
    image: B('andre-francois-mckenzie-08uIUe2a9XY-unsplash.jpg'),
    gallery: [
      B('andre-francois-mckenzie-08uIUe2a9XY-unsplash.jpg'),
      B('naksha-banwao-QSXDXnYE8WQ-unsplash.jpg'),
      I('collov-home-design-H-1j_s0dhCw-unsplash.jpg'),
    ],
    featured: false,
  },
  {
    id: 7,
    slug: 'heritage-house',
    title: 'Heritage House',
    location: 'Gothenburg, Sweden',
    category: 'Residential',
    year: '2023',
    area: '260 m²',
    client: 'Private',
    tagline: 'A nineteenth-century townhouse returned to quiet daily life.',
    description:
      'A careful re-reading of a listed townhouse: original cornices and door frames preserved, layered with a contemporary kitchen, a discreet stair, and a new rear pavilion that opens to a planted courtyard.',
    intent:
      'We worked closely with the heritage board to avoid pastiche. The new interventions are clearly contemporary, but tonally restrained, speaking softly to the original fabric.',
    materials: ['Restored pine flooring', 'Hand-troweled lime wash', 'Polished brass', 'Aged Carrara'],
    cover: B('esref-yasa-549nOjXh1E4-unsplash.jpg'),
    image: B('esref-yasa-549nOjXh1E4-unsplash.jpg'),
    gallery: [
      B('esref-yasa-549nOjXh1E4-unsplash.jpg'),
      I('spacejoy-eyEy5YZhSvU-unsplash.jpg'),
      I('lotus-design-n-print-xroM8RaMnSI-unsplash.jpg'),
      I('albero-furniture-bratislava-3RfIi22Y97Y-unsplash.jpg'),
    ],
    featured: false,
  },
  {
    id: 8,
    slug: 'atelier-noord',
    title: 'Atelier Noord',
    location: 'Reykjavík, Iceland',
    category: 'Interior',
    year: '2024',
    area: '140 m²',
    client: 'Studio Noord',
    tagline: 'A working atelier shaped around northern light.',
    description:
      'An artist’s studio organised as a single long room with a clerestory that draws a soft, even northern light across the working surface. Storage, reading and rest are inscribed into the millwork as quiet rituals.',
    intent:
      'A space tuned for hours of solitary work: calm, almost monastic, but warmed by tactile materials at every contact point.',
    materials: ['Soaped pine', 'Bouclé wool', 'Patinated brass', 'Hand-thrown ceramic'],
    cover: I('spacejoy-YI2YkyaREHk-unsplash.jpg'),
    image: I('spacejoy-YI2YkyaREHk-unsplash.jpg'),
    gallery: [
      I('spacejoy-YI2YkyaREHk-unsplash.jpg'),
      I('jason-briscoe-AQl-J19ocWE-unsplash.jpg'),
      I('iwood-R5v8Xtc0ecg-unsplash.jpg'),
      I('roberto-nickson-edyjoW4GDb8-unsplash.jpg'),
    ],
    featured: false,
  },
]

export const categories = ['All', 'Residential', 'Commercial', 'Interior', 'Landscape']

export const testimonials = [
  {
    quote:
      'SAH listened first. The home they delivered feels like it has always been there: a quiet architecture you only fully understand once you have lived in it.',
    name: 'Ingrid Halvorsen',
    role: 'Client, Villa Serenity',
  },
  {
    quote:
      'A studio of rare patience. They held to the idea through three years of construction and never once compromised the spatial intent.',
    name: 'Anders Mølgaard',
    role: 'Director, Nordhavn Holdings',
  },
  {
    quote:
      'They draw with restraint, and they build with conviction. Every detail, from threshold to fixture, was considered for the long arc of public use.',
    name: 'Dr. Karin Lindqvist',
    role: 'Chief Librarian, Uppsala',
  },
]
