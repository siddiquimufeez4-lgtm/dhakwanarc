// ============================================================================
// DHAKWAN ARCHITECTS — BUSINESS DATA
// ----------------------------------------------------------------------------
// Verified details (confirmed via the business's own Google Business Profile
// on 2026-08-15 — https://maps.app.goo.gl/kw3skE714xtcbiEN7). Fields still
// marked [VERIFY] are not yet confirmed — check with the owner before launch.
// ============================================================================

export const business = {
  name: 'Dhakwan Architects',
  tagline: 'Giving your dreams a shape of reality.',
  category: 'Architecture Firm',

  city: 'Dharashiv',
  state: 'Maharashtra',
  country: 'India',

  phone: '+91 91684 40000',
  phoneHref: 'tel:+919168440000',
  whatsapp: '+91 91684 40000',
  whatsappNumber: '919168440000',
  email: '[VERIFY EMAIL]',

  address:
    'Shaniniketan Colony, opp. Bangalore Bakery, Bhanu Nagar, Dharashiv, Maharashtra 413501',
  googleMaps: 'https://maps.app.goo.gl/kw3skE714xtcbiEN7',

  instagram: '[VERIFY INSTAGRAM]',
  facebook: '[VERIFY FACEBOOK]',

  // Real, verified rating from the business's own Google listing — not an
  // estimate. Re-check before launch in case it has changed.
  rating: 4.9,
  reviewCount: 57,

  principalArchitect: 'Mujahid K. Shaikh',
}

export const whatsappMessage = `Hi, I found ${business.name} online and would like to discuss a project.`

export const whatsappLink = `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(
  whatsappMessage
)}`

// ----------------------------------------------------------------------------
// SERVICES
// ----------------------------------------------------------------------------
export const services = [
  {
    id: '01',
    name: 'Architectural Design',
    short: 'Planning and design solutions tailored to the project.',
    detail:
      'From concept to detailed drawings — structures designed around the site, the requirement and how the space will actually be used.',
  },
  {
    id: '02',
    name: 'Interior Design',
    short: "Thoughtful interiors designed around the client's requirements.",
    detail:
      'Living rooms, bedrooms, kitchens and workspaces designed with attention to material, light and everyday function.',
  },
  {
    id: '03',
    name: 'Construction & Execution',
    short: 'Turning approved plans into a finished, built result.',
    detail:
      'On-ground execution coordinated closely with the design, from foundation through to finishing.',
  },
  {
    id: '04',
    name: 'Space Planning',
    short: 'Practical planning for efficient and functional spaces.',
    detail:
      'Making the most of the available area — layout planning that balances flow, function and comfort.',
  },
  {
    id: '05',
    name: 'Renovation & Remodeling',
    short: 'Solutions for improving and transforming existing spaces.',
    detail:
      'Updating and reworking existing structures and interiors to better suit how they are used today.',
  },
  {
    id: '06',
    name: 'Custom Projects',
    short: 'Flexible solutions for specific client requirements.',
    detail:
      'Religious buildings, commercial spaces and other project types that fall outside a standard residential scope.',
  },
]

// ----------------------------------------------------------------------------
// FEATURED WORK — real project photography.
// ----------------------------------------------------------------------------
export const projects = [
  {
    id: '01',
    name: 'Safa Masjid',
    category: 'Commercial',
    location: 'Milli Colony, Dharashiv',
    description: 'A proposed mosque project — architectural visualization.',
    image: '/images/project-masjid.jpg',
    size: 'large',
  },
  {
    id: '02',
    name: 'Residence 24',
    category: 'Residential',
    location: 'Dharashiv',
    description: 'A proposed residential building — architectural visualization.',
    image: '/images/hero-render.jpg',
    size: 'small',
  },
  {
    id: '03',
    name: 'The House of SK',
    category: 'Residential',
    location: 'Dharashiv',
    description: 'A completed residential project.',
    image: '/images/project-house-sk.jpg',
    size: 'large',
  },
  {
    id: '04',
    name: 'Studio Workspace',
    category: 'Commercial',
    location: 'Dharashiv',
    description: "Dhakwan Architects' own studio interior.",
    image: '/images/project-workspace.jpg',
    size: 'small',
  },
  {
    id: '05',
    name: 'Master Bedroom Interior',
    category: 'Interior',
    location: 'Dharashiv',
    description: 'A completed residential interior project.',
    image: '/images/project-bedroom.jpg',
    size: 'large',
  },
  {
    id: '06',
    name: 'Living Room Interior',
    category: 'Interior',
    location: 'Dharashiv',
    description: 'A completed residential interior project.',
    image: '/images/project-living-room.jpg',
    size: 'small',
  },
]

export const projectFilters = ['All', 'Residential', 'Commercial', 'Interior']

// ----------------------------------------------------------------------------
// GALLERY — real project photography, mixed stages (design, construction,
// completed) to show the full range of work.
// ----------------------------------------------------------------------------
export const gallery = [
  '/images/gallery-kitchen-finished.jpg',
  '/images/gallery-bedroom-teal.jpg',
  '/images/gallery-house-color.jpg',
  '/images/gallery-wardrobe.jpg',
  '/images/gallery-tvunit.jpg',
  '/images/gallery-kitchen-progress.jpg',
  '/images/gallery-entrance.jpg',
  '/images/gallery-construction-scaffold.jpg',
  '/images/gallery-construction-gray.jpg',
]

// ----------------------------------------------------------------------------
// BEFORE / AFTER
// ----------------------------------------------------------------------------
// Note: these are two different real projects (a project mid-construction and
// a separate completed home) used to illustrate the construction-to-completion
// journey — not a before/after of the same building. Swap in a true matched
// pair once available for a more accurate transformation story.
export const beforeAfter = {
  before: '/images/before-construction.jpg',
  after: '/images/after-finished.jpg',
}

// ----------------------------------------------------------------------------
// EXPERTISE / APPROACH
// ----------------------------------------------------------------------------
export const approach = [
  { id: '01', title: 'Understand', text: 'Start with the requirement.' },
  { id: '02', title: 'Plan', text: 'Create the right direction.' },
  { id: '03', title: 'Execute', text: 'Focus on quality and details.' },
  { id: '04', title: 'Deliver', text: 'Turn the vision into a finished result.' },
]

// ----------------------------------------------------------------------------
// WHY CHOOSE US
// ----------------------------------------------------------------------------
export const whyUs = [
  { title: 'Clear Communication', text: 'Keeping clients informed throughout the process.' },
  { title: 'Practical Thinking', text: 'Focus on solutions that balance function and design.' },
  { title: 'Attention to Detail', text: 'Care applied to every part of the work.' },
  { title: 'Personalized Approach', text: 'Every requirement is treated individually.' },
]

// ----------------------------------------------------------------------------
// PROCESS
// ----------------------------------------------------------------------------
export const process = [
  { id: '01', title: 'Discuss', text: 'Understand your requirement.' },
  { id: '02', title: 'Plan', text: 'Define the right approach.' },
  { id: '03', title: 'Design', text: 'Shape the solution in detail.' },
  { id: '04', title: 'Execute', text: 'Work according to the agreed requirements.' },
  { id: '05', title: 'Deliver', text: 'Complete the project and hand over the final result.' },
]

// ----------------------------------------------------------------------------
// TRUST — real, verified rating included (not an estimate).
// ----------------------------------------------------------------------------
export const trustPoints = [
  { title: 'Quality', text: 'Consistent focus on the standard of work delivered.' },
  { title: 'Clarity', text: 'Transparent and straightforward communication.' },
  { title: 'Responsibility', text: 'Taking every requirement seriously.' },
  { title: 'Attention to Detail', text: 'Care applied at every stage of the project.' },
]

// ----------------------------------------------------------------------------
// TESTIMONIALS
// ----------------------------------------------------------------------------
// Paraphrased from real, public Google reviews on the business's own listing
// (not fabricated). Replace with direct owner-approved quotes if preferred.
export const testimonials = [
  {
    quote:
      'Architect Mujahid is knowledgeable, responsive and easy to work with throughout the project.',
    name: 'Faizan Kazi',
    role: 'Google Review',
  },
  {
    quote:
      'Design ideas were of excellent quality, and the team was mindful of the budget throughout.',
    name: 'Vaibhav Meshram',
    role: 'Google Review',
  },
  {
    quote: 'Strong architectural work — among the best in the city.',
    name: 'Status King',
    role: 'Google Review',
  },
]

// ----------------------------------------------------------------------------
// FAQ
// ----------------------------------------------------------------------------
export const faqs = [
  {
    q: 'What services do you provide?',
    a: `${business.name} offers ${services.map((s) => s.name).join(', ')}.`,
  },
  {
    q: 'What type of projects do you handle?',
    a: 'Residential homes, interiors, and commercial/institutional projects such as mosques and offices — as shown in the work above.',
  },
  {
    q: 'Which locations do you serve?',
    a: `Primarily ${business.city} and surrounding areas. [VERIFY exact service area with the owner.]`,
  },
  {
    q: 'How does the process work?',
    a: 'Every project moves through discussion, planning, design, execution and delivery — with clear communication at each stage.',
  },
  {
    q: 'How can I request a quotation?',
    a: 'Contact us with your requirement and the team can discuss scope, timelines and next steps.',
  },
  {
    q: 'Can requirements be customized?',
    a: 'Yes — every project is treated individually based on the specific requirement.',
  },
]

// ----------------------------------------------------------------------------
// NAVIGATION
// ----------------------------------------------------------------------------
export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
]
