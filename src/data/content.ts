export type ProjectStatus = 'completed' | 'upcoming' | 'civic'

export interface Spec {
  label: string
  value: string
}

export interface Project {
  slug: string
  title: string
  subtitle: string
  location: string
  year: string
  type: string
  status: ProjectStatus
  area?: string
  hero: string
  gallery: string[]
  summary: string
  description: string[]
  specs: Spec[]
  catalogue?: string
}

export const studio = {
  name: 'Simplex Design',
  legal: 'Simplex Design Inc.',
  tagline: 'Custom homes, designed and built as one craft.',
  instagram: 'https://www.instagram.com/simplexdesign/',
  email: 'info@simplexdesign.ca',
  hours: '10:00 – 18:00',
  toronto: {
    city: 'Toronto',
    phones: ['+1 (416) 318-2112', '+1 (647) 825-7020'],
    email: 'info@simplexdesign.ca',
  },
  tehran: {
    city: 'Tehran',
    phones: ['+98 912 112 8654', '+98 912 112 7020'],
    email: 'tehran@simplexdesign.ca',
  },
}

export const team = [
  {
    name: 'Shahab Ehsani',
    role: 'Founder / Managing Director',
    email: 'shahab@simplexdesign.ca',
  },
  {
    name: 'Sam Salari',
    role: 'Founder / Design Director',
    email: 'sam@simplexdesign.ca',
  },
  {
    name: 'Alex Shabani',
    role: 'Project Manager',
    email: 'info@simplexdesign.ca',
  },
  {
    name: 'Sophia Lee',
    role: 'Designer',
    email: 'info@simplexdesign.ca',
  },
  {
    name: 'Pouya Vatani',
    role: 'Structural Engineer',
    email: 'info@simplexdesign.ca',
  },
  {
    name: 'Adam Lotfi',
    role: 'Landscape Designer',
    email: 'info@simplexdesign.ca',
  },
]

export const processSteps = [
  {
    number: '01',
    title: 'Planning & Design',
    body: 'We begin with the site, the brief, and the life you want to live in the house. Drawings, materials, and budgets are resolved together — not handed off between offices.',
  },
  {
    number: '02',
    title: 'Permits & Stewardship',
    body: 'From concept through municipal approval, we manage the process with the same team that will build. Timelines stay visible. Decisions stay documented.',
  },
  {
    number: '03',
    title: 'Build & Finish',
    body: 'Construction is treated as design continued. Detailing, millwork, and site discipline are held to the drawings — so the finished house matches the one you approved.',
  },
]

export const testimonials = [
  {
    quote:
      'I am impressed with the professionalism and execution of the project by this team. Highly efficient, easy to communicate with, and they know their craft.',
    name: 'Mark Azimi',
    place: 'Toronto',
  },
  {
    quote:
      'Working with Simplex Design was a fantastic experience. Their team was professional, attentive, and truly committed to bringing our vision to life.',
    name: 'Willie Walters',
    place: 'Toronto',
  },
  {
    quote:
      'Impressed with the professionalism and execution. Highly efficient, easy to communicate with, and they definitely know their craft.',
    name: 'Iman Falah',
    place: 'Client',
  },
]

export const projects: Project[] = [
  {
    slug: '522-melrose',
    title: '522 Melrose Avenue',
    subtitle: 'A custom residence in the Avenue Road corridor',
    location: 'Toronto',
    year: '2012',
    type: 'Custom build',
    status: 'completed',
    hero: '/assets/melrose/3f20b_35.jpg',
    gallery: [
      '/assets/melrose/3f20b_35.jpg',
      '/assets/melrose/3f20b_5.jpg',
      '/assets/melrose/3f20b_6.jpg',
      '/assets/melrose/3f20b_11.jpg',
      '/assets/melrose/3f20b_14.jpg',
      '/assets/melrose/3f20b_16.jpg',
      '/assets/melrose/3f20b_17.jpg',
      '/assets/melrose/3f20b_10.jpg',
      '/assets/melrose/3f20b_19.jpg',
      '/assets/melrose/3f20b_28.jpg',
      '/assets/melrose/3f20b_32.jpg',
      '/assets/melrose/3f20b_33.jpg',
    ],
    summary:
      'Design and construction of a custom luxury residence in a prestigious Avenue Road neighbourhood — high-quality materials, from planning through final completion.',
    description: [
      '522 Melrose is a full custom home in one of midtown Toronto’s most established streets. The brief asked for a house that felt composed from the street and generous in the rooms that matter: dining, living, and the garden deck.',
      'Simplex led both design and construction, specifying millwork, lighting, and outdoor rooms as a single sequence rather than a chain of trade packages. The result is a residence of dark floors, pale interiors, and a rear elevation that opens fully to the trees.',
    ],
    specs: [
      { label: 'Typology', value: 'Custom luxury home' },
      { label: 'Neighbourhood', value: 'Avenue Road / Melrose' },
      { label: 'Year', value: '2012' },
      { label: 'Scope', value: 'Design + construction' },
    ],
  },
  {
    slug: '41-leacroft',
    title: '41 Leacroft Crescent',
    subtitle: 'Stone, proportion, and a quiet street presence',
    location: 'Toronto',
    year: '2014',
    type: 'Custom build',
    status: 'completed',
    hero: '/assets/leacroft/b6f09_1.jpg',
    gallery: [
      '/assets/leacroft/b6f09_1.jpg',
      '/assets/leacroft/b6f09_2.jpg',
      '/assets/leacroft/b6f09_3.jpg',
      '/assets/leacroft/b6f09_4.jpg',
      '/assets/leacroft/b6f09_5.jpg',
      '/assets/leacroft/b6f09_6.jpg',
      '/assets/leacroft/b6f09_9.jpg',
      '/assets/leacroft/b6f09_10.jpg',
      '/assets/leacroft/b6f09_11.jpg',
      '/assets/leacroft/b6f09_12.jpg',
      '/assets/leacroft/b6f09_18.jpg',
      '/assets/leacroft/b6f09_20.jpg',
      '/assets/leacroft/PHOTO-2026-03-24-20-43-22.jpg',
      '/assets/leacroft/PHOTO-2026-03-24-20-43-24-5.jpg',
    ],
    summary:
      'A high-end custom home in one of the city’s most prestigious neighbourhoods — modern planning, exceptional craftsmanship, and premium finishes from concept to last detail.',
    description: [
      'Leacroft is a study in composure: light ashlar stone, a deep arched entry, and a roofline of measured gables. The house was designed to sit quietly on the street while the interiors carry the luxury of the brief.',
      'From initial concept through construction and finishing, the same studio oversaw proportion, material, and site work — so elegance, comfort, and function arrive as one house rather than a collection of rooms.',
    ],
    specs: [
      { label: 'Typology', value: 'Custom detached residence' },
      { label: 'Year', value: '2014' },
      { label: 'Scope', value: 'Concept, planning, construction' },
      { label: 'Character', value: 'Stone masonry, arched entry' },
    ],
  },
  {
    slug: '87-wigston',
    title: '87 Wigston Place',
    subtitle: 'A 2011 renovation, rewritten as a lasting home',
    location: 'Thornhill',
    year: '2011',
    type: 'Renovation',
    status: 'completed',
    hero: '/assets/wigston/7c3e9_1_1200.webp',
    gallery: [
      '/assets/wigston/7c3e9_1_1200.webp',
      '/assets/wigston/7c3e9_2.jpg',
      '/assets/wigston/7c3e9_5.jpg',
      '/assets/wigston/7c3e9_14.jpg',
      '/assets/wigston/7c3e9_19.jpg',
      '/assets/wigston/7c3e9_20.jpg',
    ],
    summary:
      'A renovation in one of Thornhill’s most desirable neighbourhoods — an outdated house transformed into a refined, functional, and timeless family residence.',
    description: [
      'Wigston was not a demolition. It was a careful rewrite: stone and stucco, a clearer entry, and interiors that could carry another generation of family life.',
      'The work focused on comfort, style, and practicality — a house that feels complete rather than merely updated.',
    ],
    specs: [
      { label: 'Typology', value: 'Full renovation' },
      { label: 'Neighbourhood', value: 'Thornhill' },
      { label: 'Year', value: '2011' },
      { label: 'Scope', value: 'Exterior + interior transformation' },
    ],
  },
  {
    slug: 'ramsar-modern-residence',
    title: 'Ramsar Modern Residence',
    subtitle: 'A coastal tower on the Caspian',
    location: 'Ramsar, Iran',
    year: '—',
    type: 'Residential tower',
    status: 'completed',
    hero: '/assets/ramsar/8.jpg',
    gallery: [
      '/assets/ramsar/8.jpg',
      '/assets/ramsar/1.jpg',
      '/assets/ramsar/2.jpg',
      '/assets/ramsar/5.jpg',
      '/assets/ramsar/7.jpg',
      '/assets/ramsar/9.jpg',
      '/assets/ramsar/10.jpg',
      '/assets/ramsar/11.jpg',
      '/assets/ramsar/12.jpg',
      '/assets/ramsar/13.jpg',
      '/assets/ramsar/14.jpg',
      '/assets/ramsar/15.jpg',
      '/assets/ramsar/16.jpg',
      '/assets/ramsar/17.jpg',
      '/assets/ramsar/18.jpg',
      '/assets/ramsar/19.jpg',
      '/assets/ramsar/20.jpg',
      '/assets/ramsar/21.jpg',
      '/assets/ramsar/22.jpg',
    ],
    catalogue: '/assets/ramsar/01-Catalogue-Ramsar-Modern-Residence-1-Low-Quality-.pdf',
    summary:
      'A striking blend of modern design and luxury living — bold architecture, clean lines, and premium finishes for a unique urban lifestyle on Iran’s northern coast.',
    description: [
      'Ramsar Modern Residence is a sculptural tower of wrapping balconies and floor-to-ceiling glass, set against forest, sea, and the short distances that make the city livable: the Caspian a few minutes on foot, the airport a short drive.',
      'The project is documented in a full design catalogue — interiors, amenities, and the landscape that holds the building.',
    ],
    specs: [
      { label: 'Typology', value: 'Luxury residential tower' },
      { label: 'Setting', value: 'Ramsar, Caspian coast' },
      { label: 'Character', value: 'Sculptural balconies, glass core' },
      { label: 'Document', value: 'Full project catalogue' },
    ],
  },
  {
    slug: 'tehran-civic',
    title: 'Kharazm Civic Landscape',
    subtitle: 'A municipal project in Shahrak-e Gharb',
    location: 'Tehran',
    year: '2013',
    type: 'Civic / landscape',
    status: 'civic',
    hero: '/assets/tehran-civic/IMG_3077-scaled.jpg',
    gallery: [
      '/assets/tehran-civic/IMG_3077-scaled.jpg',
      '/assets/tehran-civic/IMG_3078-scaled.jpg',
      '/assets/tehran-civic/IMG_3079-scaled.jpg',
      '/assets/tehran-civic/IMG_3080-scaled.jpg',
      '/assets/tehran-civic/IMG_3081-scaled.jpg',
      '/assets/tehran-civic/IMG_3082-scaled.jpg',
      '/assets/tehran-civic/IMG_3083-scaled.jpg',
      '/assets/tehran-civic/IMG_3084-scaled.jpg',
      '/assets/tehran-civic/IMG_0614-1-scaled.jpg',
      '/assets/tehran-civic/IMG_0628-2-scaled.jpg',
      '/assets/tehran-civic/IMG_0841-1-scaled.jpg',
      '/assets/tehran-civic/IMG_0850-1-scaled.jpg',
      '/assets/tehran-civic/IMG_4096-1-scaled.jpg',
      '/assets/tehran-civic/IMG_4105-1-scaled.jpg',
    ],
    summary:
      'Completed for the Municipality of Tehran in 2013, in the Kharazm neighbourhood of Shahrak-e Gharb — hardscape, planting, and civic rooms built with the same discipline as a private house.',
    description: [
      'City work is still architecture. This municipal commission asked for durable materials, clear circulation, and landscape that could take public use without losing its composure.',
      'Stone, brick, and planting were resolved as a single ground plane — a civic interior made outdoors.',
    ],
    specs: [
      { label: 'Client', value: 'Municipality of Tehran' },
      { label: 'District', value: 'Kharazm, Shahrak-e Gharb' },
      { label: 'Year', value: '2013' },
      { label: 'Scope', value: 'Landscape + civic construction' },
    ],
  },
  {
    slug: '74-banff',
    title: '74 Banff Road',
    subtitle: 'Renovation and addition, Bayview & Eglinton',
    location: 'Toronto',
    year: 'In drawings',
    type: 'Renovation + addition',
    status: 'upcoming',
    area: '700+ sq.ft. addition',
    hero: '/assets/upcoming/IMG_0008-scaled.jpeg',
    gallery: ['/assets/upcoming/IMG_0008-scaled.jpeg'],
    summary:
      'A semi-detached transformed into a larger luxury residence — new kitchen, redesigned bedrooms and baths, and a new primary suite upstairs.',
    description: [
      'Currently in drawings and permit, this project adds more than 700 square feet and reworks the house for a family that intends to stay.',
      'The existing fabric is not discarded. It is enlarged, clarified, and finished to the standard of a new custom home.',
    ],
    specs: [
      { label: 'Status', value: 'Drawings & permit' },
      { label: 'Area', value: '700+ sq.ft. addition' },
      { label: 'District', value: 'Bayview & Eglinton' },
      { label: 'Scope', value: 'Kitchen, baths, primary suite' },
    ],
  },
  {
    slug: '156-brookdale',
    title: '156 Brookdale Avenue',
    subtitle: 'A four-storey custom house on a prestigious street',
    location: 'Toronto',
    year: 'In permit',
    type: 'New custom build',
    status: 'upcoming',
    area: '3,000+ sq.ft.',
    hero: '/assets/upcoming/IMG_8182.jpg',
    gallery: ['/assets/upcoming/IMG_8182.jpg', '/assets/upcoming/F8BD147F-5B47-4D6D-96E9-1D7098CB8353.jpg'],
    summary:
      'One of the first four-storey residences in the area — more than 3,000 square feet of thoughtfully designed living space, built with the finest materials.',
    description: [
      'Brookdale is a new custom house, currently in drawings and permit. The massing is four storeys — unusual on the street, and carefully judged so the house belongs to the neighbourhood as much as it exceeds it.',
      'Interiors are specified to the same standard as our completed custom homes: quiet luxury, not spectacle.',
    ],
    specs: [
      { label: 'Status', value: 'Drawings & permit' },
      { label: 'Area', value: '3,000+ sq.ft.' },
      { label: 'Height', value: 'Four storeys' },
      { label: 'Street', value: 'Brookdale Avenue' },
    ],
  },
  {
    slug: '70-highland-park',
    title: '70 Highland Park Boulevard',
    subtitle: 'A detached residence in Willowdale',
    location: 'Thornhill / Willowdale',
    year: 'In permit',
    type: 'New custom build',
    status: 'upcoming',
    area: '4,000+ sq.ft.',
    hero: '/assets/upcoming/IMG_8183.jpg',
    gallery: ['/assets/upcoming/IMG_8183.jpg'],
    summary:
      'A detached home of more than 4,000 square feet in a highly sought-after neighbourhood — refined living space, highest-quality materials, and luxury finishes.',
    description: [
      'Highland Park is a new detached residence now in permit. The brief is generous: over four thousand square feet, planned for daily family life rather than display.',
      'Materials and finishes are specified to last — the same discipline we bring to every custom house in Toronto.',
    ],
    specs: [
      { label: 'Status', value: 'Permit stage' },
      { label: 'Area', value: '4,000+ sq.ft.' },
      { label: 'Typology', value: 'Detached custom home' },
      { label: 'District', value: 'Willowdale' },
    ],
  },
]

export const completedProjects = projects.filter((p) => p.status === 'completed')
export const upcomingProjects = projects.filter((p) => p.status === 'upcoming')
export const civicProjects = projects.filter((p) => p.status === 'civic')

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug)
}
