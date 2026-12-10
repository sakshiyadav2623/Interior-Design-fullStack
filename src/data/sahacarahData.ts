export interface ServiceItem {
  id: string;
  slug: string;
  category: 'residential' | 'commercial' | 'construction';
  title: string;
  summary: string;
  image_url: string;
  details: string[];
  process_steps: string[];
  starting_price: number | null;
  unit: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: 'Residential' | 'Commercial';
  location: string;
  area: string;
  duration: string;
  description: string;
  before_image_url: string;
  after_image_url: string;
  highlights: string[];
  is_featured: boolean;
}

export interface ProductPricingItem {
  id: string;
  slug: string;
  name: string;
  category: 'Residential Interior' | 'Commercial Interior' | 'Construction';
  starting_price: number;
  unit: string;
  specifications: string;
  material_details: string;
  image_url: string;
  is_verified: boolean;
}

export interface TestimonialItem {
  name: string;
  location: string;
  rating: number;
  text: string;
  project: string;
}

export const COMPANY_INFO = {
  brandName: 'Sahacarah Interior',
  legalName: 'Sahacarah Global Pvt Ltd',
  formerName: 'Fit&Fix Solution',
  gstin: '19ABOCS8840G1ZP',
  phoneDisplay: '+91 70038 53453',
  phoneHref: 'tel:+917003853453',
  whatsappHref:
    'https://wa.me/917003853453?text=Hi%2C%20I%27m%20interested%20in%20interior%20design%20services',
  email: 'sahacarahglobalpvtltd@gmail.com',
  emailHref: 'mailto:sahacarahglobalpvtltd@gmail.com',
  hours: 'Monday to Saturday, 10:00 AM – 8:00 PM',
  serviceAreas: ['Kolkata', 'Howrah', 'Hooghly'],
  headOffice: {
    label: 'Head Office (Kolkata)',
    address:
      '2nd Floor, 26/2, Armenien Street, Dalhousie Square, Kolkata, West Bengal 700001',
  },
  branchOffice: {
    label: 'Branch Office (Howrah)',
    address:
      'West, Shantinagar St, Anand Nagar, Bally, Howrah, West Bengal 711227',
    mapsUrl: 'https://maps.app.goo.gl/Hgag1nwgzdjK4yXm6',
  },
  googleRating: '4.9',
  googleReviewCount: '55+',
  justDialReviewCount: '57',
  googleReviewsUrl:
    'https://www.google.com/search?q=Sahacarah+interior+(fit%26fix)+Howrah#lrd=0x39f89dc8b2143917:0xc253dd699e9683ce',
};

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'On-Time Delivery',
    desc: 'Projects delivered within 45 days*',
  },
  {
    title: 'No Hidden Costs',
    desc: 'Transparent pricing, no surprises',
  },
  {
    title: '10-Year Warranty',
    desc: 'Flat warranty on all installations (1 to 10 years per contract scope)',
  },
  {
    title: 'End-to-End Service',
    desc: 'From design to installation, we handle it all',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Meet a Designer',
    desc: 'Free consultation to understand your vision across Kolkata, Howrah & surrounding areas.',
    payment: null,
  },
  {
    step: '02',
    title: 'Advance Payment',
    desc: '50% advance to start the work after design & formal quotation approval.',
    payment: '50% Payment',
  },
  {
    step: '03',
    title: 'Execution Begins',
    desc: '40% payment during execution with quality checks at every stage.',
    payment: '40% Payment',
  },
  {
    step: '04',
    title: 'Final Completion',
    desc: '10% on final quality check, deep cleaning, and on-time handover.',
    payment: '10% Payment',
  },
];

export const VERIFIED_TESTIMONIALS: TestimonialItem[] = [
  {
    name: 'Rajesh Kumar',
    location: 'Howrah',
    rating: 5,
    text: 'Excellent work by the Sahacarah team! They transformed our 2BHK apartment completely. The modular kitchen and wardrobe designs are stunning. Very professional and timely delivery.',
    project: '2BHK Complete Interior',
  },
  {
    name: 'Priya Mukherjee',
    location: 'Salt Lake, Kolkata',
    rating: 5,
    text: 'We hired them for our office renovation and the result exceeded our expectations. The false ceiling, lighting, and furniture layout made our workspace look premium. Highly recommended!',
    project: 'Commercial Office Renovation',
  },
  {
    name: 'Amit Sharma',
    location: 'Bally, Howrah',
    rating: 5,
    text: 'Best interior designers in Howrah! Got our living room and bedroom done. The wallpaper selection and TV unit design are absolutely beautiful. Fair pricing with no hidden costs.',
    project: 'Living Room & Bedroom',
  },
  {
    name: 'Sunita Dey',
    location: 'Kolkata',
    rating: 5,
    text: 'From concept to completion, the team was fantastic. Our modular kitchen is a dream come true. They handled everything — tiles, plumbing, electrical, and woodwork. 5 stars!',
    project: 'Modular Kitchen',
  },
  {
    name: 'Debashis Ghosh',
    location: 'Anand Nagar, Howrah',
    rating: 5,
    text: 'Got our new flat interiors done by Sahacarah. The quality of materials and craftsmanship is top-notch. The bathroom renovation was especially impressive.',
    project: '3BHK Full Home Interior',
  },
  {
    name: 'Mousumi Roy',
    location: 'Sapuipara, Howrah',
    rating: 4,
    text: 'Good work on our pooja unit and false ceiling. The Mandir jali design they created is beautiful. Team is cooperative and listens to your requirements. Would recommend for woodwork.',
    project: 'Pooja Unit & False Ceiling',
  },
];

export const VERIFIED_PARTNER_CATEGORIES = [
  {
    category: 'Hardware & Fittings',
    brands: ['Häfele', 'Hettich', 'Ebco', 'Aristo', 'Godrej', 'Marg', 'Indoslide', 'Ramson'],
  },
  {
    category: 'Laminates & Materials',
    brands: ['Merino', 'Rehau', 'Action Tesa', 'Dorby', 'Virgo Lam', 'Advance Lam', 'Mistika', 'Madeleine'],
  },
  {
    category: 'Kitchen Appliances',
    brands: ['Bosch', 'Franke', 'Elica', 'Faber', 'Kaff', 'Kutchina'],
  },
  {
    category: 'Plumbing & Sanitary',
    brands: ['Jaguar', 'Hindware', 'Aquant'],
  },
  {
    category: 'Paints',
    brands: ['Asian Paints', 'Berger', 'Dulux', 'JSW', 'Birla Opus', 'Mass'],
  },
  {
    category: 'Adhesives & Grouts',
    brands: ['Fevicol', 'Jivanjor', 'Laticrete', 'Kerakoll', 'Roff Myk'],
  },
];

export const VERIFIED_SERVICES: ServiceItem[] = [
  {
    id: 'svc-modular-kitchen',
    slug: 'modular-kitchen',
    category: 'residential',
    title: 'Modular Kitchens',
    summary: 'Custom designed kitchens with premium finishes, chimney, hob, and smart storage solutions.',
    image_url: '/images/sahacarah/service-kitchen.jpg',
    starting_price: 125000,
    unit: 'per kitchen',
    details: [
      'L-shaped, U-shaped, parallel & island kitchen layouts',
      'Acrylic, laminate, PU, membrane & lacquer glass finish options',
      'Soft-close hinges, tandem drawers & tall unit storage',
      'Granite, quartz & Corian countertop installation',
      'Built-in chimney, hob, microwave & oven cabinets',
      'Stainless steel basket accessories & corner solutions',
      'Sink & faucet installation with plumbing integration',
      'Electrical points for appliances, under-cabinet lighting',
    ],
    process_steps: [
      'Site measurement',
      '3D design & material selection',
      'Factory manufacturing',
      'On-site installation',
      'Hardware fitting & finishing',
    ],
  },
  {
    id: 'svc-bedroom-interiors',
    slug: 'bedroom-interiors',
    category: 'residential',
    title: 'Bedroom Interiors & Wardrobes',
    summary: 'Cozy and elegant bedroom interiors with sliding/hinged wardrobes, study corners, and dressing areas.',
    image_url: '/images/sahacarah/service-bedroom.jpg',
    starting_price: 1350,
    unit: 'per sq. ft. (wardrobe)',
    details: [
      'Sliding & hinged wardrobe with loft storage',
      'Walk-in closet design for master bedrooms',
      'Upholstered & wooden bed back panel / headboard',
      'Side tables, dressing unit & vanity mirror',
      'Study table with bookshelf integration',
      'False ceiling with cove & spot lighting',
      'Wallpaper, texture paint & accent wall design',
      'Curtain pelmet, blinds & window treatment',
    ],
    process_steps: [
      'Room measurement & lifestyle assessment',
      'Mood board & 3D visualization',
      'Material & colour selection',
      'Carpentry & installation',
      'Styling & handover',
    ],
  },
  {
    id: 'svc-living-room',
    slug: 'living-room-interiors',
    category: 'residential',
    title: 'Living Room Interiors',
    summary: 'Stunning living spaces with custom furniture, TV units, wall cladding, and entertainment zones.',
    image_url: '/images/sahacarah/service-living.jpg',
    starting_price: 950,
    unit: 'per sq. ft. (TV / wall panel)',
    details: [
      'Custom sofa, centre table & console design',
      'TV unit with back panel & display shelves',
      'Shoe rack & foyer storage solutions',
      'Crockery unit / bar unit design',
      'Partition wall & room dividers',
      'False ceiling with chandelier & ambient lighting',
      'Wall cladding — PVC, WPC, stone & charcoal panels',
      'Curtains, rugs & décor accessories styling',
    ],
    process_steps: [
      'Space planning & traffic flow analysis',
      'Furniture layout & 3D renders',
      'Material procurement',
      'Execution & installation',
      'Final décor styling',
    ],
  },
  {
    id: 'svc-false-ceilings',
    slug: 'false-ceilings',
    category: 'residential',
    title: 'False Ceilings',
    summary: 'Elegant false ceiling designs — POP, gypsum, and grid with integrated cove and spot lighting.',
    image_url: '/images/sahacarah/after-living.jpg',
    starting_price: 75,
    unit: 'per sq. ft.',
    details: [
      'POP (Plaster of Paris) false ceiling',
      'Gypsum board false ceiling — plain & designer',
      'Grid / T-bar ceiling for offices & commercial spaces',
      'Wooden batten ceiling & PVC ceiling panels',
      'Peripheral, island & multi-level ceiling designs',
      'Integrated cove light, spot light & AC vent cutouts',
      'Cornice & moulding detail work',
      'Ceiling painting & finishing',
    ],
    process_steps: [
      'Ceiling layout design',
      'Metal framework installation',
      'Board fixing & jointing',
      'Putty, primer & paint',
      'Light fixture integration',
    ],
  },
  {
    id: 'svc-bathroom-renovation',
    slug: 'residential-interiors-bathroom',
    category: 'residential',
    title: 'Residential Interiors & Bathroom Renovation',
    summary: 'Turnkey flat, apartment & villa interiors including waterproofing, tiling, lighting, and turnkey packages.',
    image_url: '/images/sahacarah/service-bathroom.jpg',
    starting_price: 450000,
    unit: 'per 2BHK flat (turnkey)',
    details: [
      'Full 2BHK Turnkey Interior starting ₹4,50,000 | Full 3BHK starting ₹6,50,000',
      'Bathroom tiling — ceramic, vitrified & stone with Dr. Fixit / Fosroc waterproofing',
      'Sanitary ware & CP fittings (Jaguar, Hindware, Aquant)',
      'Vanity unit with mirror & storage cabinet',
      'Wall painting, designer wallpapers & WPC/charcoal wall decor',
      'Space-saving furniture, study tables & foyer entrance consoles',
      'LED cove lighting, spotlights & concealed electrical layout',
    ],
    process_steps: [
      'Site visit & brief',
      '3D design & formal quotation',
      'Demolition, waterproofing & MEP',
      'Carpentry, tiling & finishing',
      'Quality check & handover',
    ],
  },
  {
    id: 'svc-office-interiors',
    slug: 'office-commercial-interiors',
    category: 'commercial',
    title: 'Commercial & Office Interiors',
    summary: 'Complete office design — workstations, cabins, conference rooms, and reception areas.',
    image_url: '/images/sahacarah/after-office.jpg',
    starting_price: 18000,
    unit: 'per seat (workstations)',
    details: [
      'Open-plan workstation layout & modular desks',
      'Manager cabins, MD room & director cabin design',
      'Conference room with AV integration',
      'Reception desk & waiting lounge design',
      'Server room & IT infrastructure planning',
      'Pantry / cafeteria design & break-out zones',
      'Branding elements — logo wall, signage, colour scheme',
    ],
    process_steps: [
      'Site survey & brief',
      'Space planning & BOQ',
      '3D design & approval',
      'Execution & MEP coordination',
      'Handover & AMC',
    ],
  },
  {
    id: 'svc-showrooms-restaurants',
    slug: 'showrooms-restaurants',
    category: 'commercial',
    title: 'Showrooms, Retail & Restaurants',
    summary: 'Customer-facing retail stores, showrooms, cafés, clinics, and restaurants engineered for flow and durability.',
    image_url: '/images/sahacarah/after-office.jpg',
    starting_price: null,
    unit: 'measured quote',
    details: [
      'Store layout — customer flow & product zoning',
      'Display racks, gondola shelving & wall fixtures',
      'Cash counter / POS area & service counters',
      'Dining area fit-out, custom booth seating & kitchen coordination',
      'Commercial painting (Asian Paints, Berger, Dulux from ₹22/sq. ft.)',
      'Modular carpet tiles starting ₹85/sq. ft.',
    ],
    process_steps: [
      'Site survey & brand brief',
      'Layout & fixture engineering',
      '3D visualization & quotation',
      'On-site fabrication & MEP',
      'Handover',
    ],
  },
  {
    id: 'svc-drywall-glass-partitions',
    slug: 'drywall-glass-partitions',
    category: 'commercial',
    title: 'Drywall & Glass Partitions',
    summary: 'Lightweight gypsum/cement drywall and 12mm toughened frameless or aluminium glass partitions.',
    image_url: '/images/sahacarah/after-office.jpg',
    starting_price: 110,
    unit: 'per sq. ft. (drywall)',
    details: [
      'Gypsum board partition — single & double layer (from ₹110/sq. ft.)',
      '12mm toughened frameless & aluminium-framed glass partitions (from ₹450/sq. ft.)',
      'Cement fiber board for wet areas & fire-rated 1hr/2hr partitions',
      'Sound-insulated partitions with rockwool infill & acoustic seals',
      'Frosted, tinted & back-painted glass with sliding/pivot doors',
      'Electrical conduit & switch box embedding',
    ],
    process_steps: [
      'Measurement & layout planning',
      'Metal stud / floor-ceiling channel installation',
      'Board / toughened glass fixing',
      'Jointing, sealant & hardware fitting',
      'Finishing & painting',
    ],
  },
  {
    id: 'svc-spc-flooring',
    slug: 'spc-flooring',
    category: 'commercial',
    title: 'SPC Flooring & Modular Carpets',
    summary: 'Waterproof Stone Polymer Composite (SPC), luxury vinyl planks, carpet tiles, and engineered wood flooring.',
    image_url: '/images/sahacarah/after-office.jpg',
    starting_price: 95,
    unit: 'per sq. ft. (SPC / vinyl)',
    details: [
      'SPC click-lock planks — wood & stone finishes (from ₹95/sq. ft.)',
      'Modular bitumen-backed & PVC-backed carpet tiles (from ₹85/sq. ft.)',
      'Waterproof & anti-slip options for offices, pantries, restrooms & clinics',
      'Sound-dampening underlayment & vapour barrier',
      'Skirting, reducer & transition strip accessories',
    ],
    process_steps: [
      'Sub-floor levelling check',
      'Acclimatization period',
      'Underlayment & vapour barrier',
      'Plank / tile laying',
      'Skirting & transition strips',
    ],
  },
  {
    id: 'svc-land-to-house',
    slug: 'land-to-house-construction',
    category: 'construction',
    title: 'Complete Land-to-House Construction',
    summary: 'We build your dream home from scratch — foundation, RCC structure, plumbing, electrical, and full interiors.',
    image_url: '/images/sahacarah/hero-interior.jpg',
    starting_price: 1650,
    unit: 'per sq. ft.',
    details: [
      'Soil testing, 2D/3D architectural plans & municipal sanction drawings',
      'Pile, raft & strip foundation with RCC columns, beams & slabs',
      'Brickwork (clay, fly ash & AAC blocks), plastering & damp-proof course',
      'CPVC/PPR plumbing, drainage, water tanks & rainwater harvesting',
      'Concealed copper wiring (Havells, Polycab, Finolex) & MCB panels',
      'Terrace, bathroom & basement waterproofing (Dr. Fixit, Fosroc, Sika)',
      'Complete interior finishing & handover (8–14 months typical timeline)',
    ],
    process_steps: [
      'Land survey & architectural design',
      'Municipal approval',
      'Foundation & RCC construction',
      'MEP, plumbing & waterproofing',
      'Interior finishing & handover',
    ],
  },
];

export const VERIFIED_PROJECTS: ProjectItem[] = [
  {
    id: 'proj-kitchen-golpark',
    slug: 'modular-kitchen-golpark',
    title: 'Modular Kitchen',
    category: 'Residential',
    location: 'Golpark, Kolkata',
    area: '120 sq ft',
    duration: '25 days',
    description:
      'Complete L/U-shaped modular kitchen transformation in Golpark, Kolkata with soft-close hardware, chimney, hob, granite countertop, and overhead loft cabinetry.',
    before_image_url: '/images/sahacarah/before-kitchen.jpg',
    after_image_url: '/images/sahacarah/after-kitchen.jpg',
    highlights: [
      '120 sq ft compact layout optimization',
      'Completed in 25 days',
      'Soft-close tandem drawers & tall pantry storage',
    ],
    is_featured: true,
  },
  {
    id: 'proj-bedroom-salt-lake',
    slug: 'master-bedroom-salt-lake',
    title: 'Master Bedroom',
    category: 'Residential',
    location: 'Salt Lake, Kolkata',
    area: '180 sq ft',
    duration: '20 days',
    description:
      'Master bedroom transformation in Salt Lake featuring custom wardrobe cabinetry, upholstered headboard panel, side tables, and warm cove ceiling lighting.',
    before_image_url: '/images/sahacarah/before-bedroom.jpg',
    after_image_url: '/images/sahacarah/after-bedroom.jpg',
    highlights: [
      '180 sq ft master suite fit-out',
      'Completed in 20 days',
      'Integrated wardrobe & warm false ceiling lighting',
    ],
    is_featured: true,
  },
  {
    id: 'proj-living-newtown',
    slug: 'living-room-newtown',
    title: 'Living Room',
    category: 'Residential',
    location: 'Newtown, Kolkata',
    area: '250 sq ft',
    duration: '30 days',
    description:
      'Spacious living room makeover in Newtown featuring a wall-mounted entertainment console, architectural wall cladding, false ceiling, and curated ambient illumination.',
    before_image_url: '/images/sahacarah/before-living.jpg',
    after_image_url: '/images/sahacarah/after-living.jpg',
    highlights: [
      '250 sq ft living & dining zone',
      'Completed in 30 days',
      'Custom TV unit with concealed cable routing',
    ],
    is_featured: true,
  },
  {
    id: 'proj-bathroom-behala',
    slug: 'bathroom-renovation-behala',
    title: 'Bathroom Renovation',
    category: 'Residential',
    location: 'Behala, Kolkata',
    area: '60 sq ft',
    duration: '15 days',
    description:
      'Complete wet-area waterproofing, concealed plumbing upgrade, anti-skid vitrified floor & wall tiling, vanity cabinet, and modern CP fittings in Behala.',
    before_image_url: '/images/sahacarah/before-bathroom.jpg',
    after_image_url: '/images/sahacarah/after-bathroom.jpg',
    highlights: [
      '60 sq ft wet-area rebuild',
      'Completed in 15 days',
      'Membrane waterproofing & concealed sanitary fittings',
    ],
    is_featured: true,
  },
  {
    id: 'proj-office-park-street',
    slug: 'corporate-office-park-street',
    title: 'Corporate Office',
    category: 'Commercial',
    location: 'Park Street, Kolkata',
    area: '1200 sq ft',
    duration: '45 days',
    description:
      'Turnkey commercial office fit-out on Park Street featuring acoustic drywall & glass partitions, modular workstations, gypsum ceiling, lighting, and flooring.',
    before_image_url: '/images/sahacarah/before-office.jpg',
    after_image_url: '/images/sahacarah/after-office.jpg',
    highlights: [
      '1200 sq ft commercial workspace',
      'Completed in 45 days',
      'Toughened glass & drywall partitions with modular workstations',
    ],
    is_featured: true,
  },
];

export const VERIFIED_PRODUCT_PRICING: ProductPricingItem[] = [
  {
    id: 'prod-kitchen',
    slug: 'modular-kitchen',
    name: 'Modular Kitchen',
    category: 'Residential Interior',
    starting_price: 125000,
    unit: 'per kitchen',
    specifications:
      'L-shaped, U-shaped, parallel & island layouts; soft-close hinges, tandem drawers, countertop, chimney & hob cabinets.',
    material_details:
      'BWP/Marine plywood, acrylic/laminate/PU shutters, Häfele / Hettich / Ebco hardware.',
    image_url: '/images/sahacarah/service-kitchen.jpg',
    is_verified: true,
  },
  {
    id: 'prod-wardrobe',
    slug: 'wardrobe-sliding-openable',
    name: 'Wardrobe (Sliding / Openable)',
    category: 'Residential Interior',
    starting_price: 1350,
    unit: 'per sq. ft.',
    specifications:
      'Custom sliding and hinged wardrobes with loft storage, drawers, and internal organizers.',
    material_details:
      'Action TESA HMR / CenturyPly / Greenply with Merino / Dorby / Virgo laminates.',
    image_url: '/images/sahacarah/service-bedroom.jpg',
    is_verified: true,
  },
  {
    id: 'prod-ceiling',
    slug: 'false-ceiling-gypsum',
    name: 'False Ceiling (Gypsum)',
    category: 'Residential Interior',
    starting_price: 75,
    unit: 'per sq. ft.',
    specifications:
      'Plain, peripheral, island & multi-level gypsum false ceiling with cove light and spotlight cutouts.',
    material_details:
      'Gypsum board on galvanized metal grid with putty, primer & emulsion finish.',
    image_url: '/images/sahacarah/service-living.jpg',
    is_verified: true,
  },
  {
    id: 'prod-2bhk',
    slug: 'full-2bhk-turnkey',
    name: 'Full 2BHK Turnkey Interior',
    category: 'Residential Interior',
    starting_price: 450000,
    unit: 'per flat',
    specifications:
      'Complete 2BHK flat interior covering kitchen, bedrooms, living room, wardrobes, TV unit & painting.',
    material_details:
      '45–60 days typical delivery; 1–10 year workmanship warranty as per signed contract.',
    image_url: '/images/sahacarah/hero-interior.jpg',
    is_verified: true,
  },
  {
    id: 'prod-3bhk',
    slug: 'full-3bhk-turnkey',
    name: 'Full 3BHK Turnkey Interior',
    category: 'Residential Interior',
    starting_price: 650000,
    unit: 'per flat',
    specifications:
      'End-to-end 3BHK turnkey interior across kitchen, 3 bedrooms, living/dining, false ceiling & lighting.',
    material_details:
      '60–90 days typical delivery; partner hardware & laminates with upfront quotation.',
    image_url: '/images/sahacarah/after-living.jpg',
    is_verified: true,
  },
  {
    id: 'prod-tv-panel',
    slug: 'tv-wall-panel',
    name: 'TV / Wall Panel',
    category: 'Residential Interior',
    starting_price: 950,
    unit: 'per sq. ft.',
    specifications:
      'Wall-mounted or floor-standing console with concealed wiring, shelves & LED strip backlighting.',
    material_details:
      'Plywood / MDF core with laminate, acrylic, charcoal louver or WPC panel cladding.',
    image_url: '/images/sahacarah/service-living.jpg',
    is_verified: true,
  },
  {
    id: 'prod-drywall',
    slug: 'drywall-partition',
    name: 'Drywall Partition',
    category: 'Commercial Interior',
    starting_price: 110,
    unit: 'per sq. ft.',
    specifications:
      'Single or double-layer gypsum/cement board partition walls for flexible office & commercial layouts.',
    material_details:
      'Galvanized metal stud framing with optional rockwool acoustic infill & fire-rated board.',
    image_url: '/images/sahacarah/after-office.jpg',
    is_verified: true,
  },
  {
    id: 'prod-glass',
    slug: 'glass-partition',
    name: 'Glass Partition',
    category: 'Commercial Interior',
    starting_price: 450,
    unit: 'per sq. ft.',
    specifications:
      '12mm toughened frameless, aluminium-framed, or frosted glass partition with sliding/pivot doors.',
    material_details:
      'Toughened safety glass, floor/ceiling aluminium channels & acoustic seals.',
    image_url: '/images/sahacarah/after-office.jpg',
    is_verified: true,
  },
  {
    id: 'prod-workstation',
    slug: 'workstation-seat',
    name: 'Workstation',
    category: 'Commercial Interior',
    starting_price: 18000,
    unit: 'per seat',
    specifications:
      'Linear benching, L-shaped, or 120° cluster workstations with wire management and pedestals.',
    material_details:
      'Engineered wood top, powder-coated steel frame, pin-up fabric screen & power modules.',
    image_url: '/images/sahacarah/after-office.jpg',
    is_verified: true,
  },
  {
    id: 'prod-spc',
    slug: 'spc-vinyl-flooring',
    name: 'SPC / Vinyl Flooring',
    category: 'Commercial Interior',
    starting_price: 95,
    unit: 'per sq. ft.',
    specifications:
      'Waterproof, anti-slip Stone Polymer Composite click-lock planks & luxury vinyl tile flooring.',
    material_details:
      'Rigid SPC core with wear layer, sound-dampening underlayment & skirting.',
    image_url: '/images/sahacarah/after-office.jpg',
    is_verified: true,
  },
  {
    id: 'prod-carpet',
    slug: 'carpet-tiles',
    name: 'Carpet Tiles',
    category: 'Commercial Interior',
    starting_price: 85,
    unit: 'per sq. ft.',
    specifications:
      'Modular loop-pile, cut-pile & plank carpet tiles for high-traffic offices and raised access floors.',
    material_details:
      'Bitumen-backed / PVC-backed tiles enabling easy single-tile replacement.',
    image_url: '/images/sahacarah/after-office.jpg',
    is_verified: true,
  },
  {
    id: 'prod-painting',
    slug: 'commercial-painting',
    name: 'Commercial Painting',
    category: 'Commercial Interior',
    starting_price: 22,
    unit: 'per sq. ft.',
    specifications:
      'Interior emulsion, exterior weather-coat, epoxy floor coating & branding wall application.',
    material_details:
      'Asian Paints, Berger, Dulux, JSW & Birla Opus commercial paint systems.',
    image_url: '/images/sahacarah/after-office.jpg',
    is_verified: true,
  },
  {
    id: 'prod-construction',
    slug: 'land-to-house-construction',
    name: 'Land-to-House Construction',
    category: 'Construction',
    starting_price: 1650,
    unit: 'per sq. ft.',
    specifications:
      'Complete foundation-to-finishing residential building including architectural planning, RCC, MEP & interiors.',
    material_details:
      'RCC frame, AAC/clay brick masonry, Havells/Polycab wiring, Dr. Fixit/Fosroc waterproofing.',
    image_url: '/images/sahacarah/hero-interior.jpg',
    is_verified: true,
  },
  {
    id: 'prod-renovation',
    slug: 'renovation-per-sqft',
    name: 'Renovation',
    category: 'Construction',
    starting_price: 850,
    unit: 'per sq. ft.',
    specifications:
      'Civil renovation, floor plan modification, demolition, tiling, plumbing, electrical & interior refresh.',
    material_details:
      'Site-verified BOQ with partner adhesives, grouts, paints & fixtures.',
    image_url: '/images/sahacarah/after-bathroom.jpg',
    is_verified: true,
  },
];

// Verified Pricing Calculator Data & Formulas from sahacarah.in
export interface CalculatorPropertyType {
  key: string;
  label: string;
  rooms: number; // 0 = Commercial Space
  basePrice: number;
}

export interface CalculatorQualityTier {
  key: string;
  label: string;
  multiplier: number;
  desc: string;
  commercialDesc: string;
}

export interface CalculatorResidentialOption {
  id: string;
  label: string;
  price: number;
  tip: string;
}

export interface CalculatorCommercialOption {
  id: string;
  label: string;
  rate?: number;
  unit?: string;
  basis?: 'partition' | 'glass' | 'seat' | 'area';
  propertyTypes?: number[]; // 0=Office, 1=Retail, 2=Clinic, 3=Cafe
  tip: string;
}

export const CALCULATOR_PROPERTY_TYPES: CalculatorPropertyType[] = [
  { key: 'bhk_1', label: '1 BHK', rooms: 1, basePrice: 150000 },
  { key: 'bhk_2', label: '2 BHK', rooms: 2, basePrice: 300000 },
  { key: 'bhk_3', label: '3 BHK', rooms: 3, basePrice: 500000 },
  { key: 'bhk_4', label: '4 BHK', rooms: 4, basePrice: 750000 },
  { key: 'bhk_5_villa', label: '5+ BHK / Villa', rooms: 5, basePrice: 1100000 },
  { key: 'commercial_space', label: 'Commercial Space', rooms: 0, basePrice: 400000 },
];

export const CALCULATOR_BUSINESS_SPACES = [
  { id: 0, label: 'Office / Co-working' },
  { id: 1, label: 'Retail / Showroom' },
  { id: 2, label: 'Clinic' },
  { id: 3, label: 'Café / Restaurant' },
];

export const CALCULATOR_RESIDENTIAL_OPTIONS: CalculatorResidentialOption[] = [
  {
    id: 'kitchen',
    label: 'Modular Kitchen',
    price: 120000,
    tip: 'L/U-shaped with cabinets, countertop, accessories',
  },
  {
    id: 'master_bed',
    label: 'Master Bedroom',
    price: 95000,
    tip: 'Wardrobe, bed back panel, side tables, false ceiling',
  },
  {
    id: 'bedroom2',
    label: 'Guest / Kids Bedroom',
    price: 75000,
    tip: 'Wardrobe, study unit, storage',
  },
  {
    id: 'living',
    label: 'Living Room',
    price: 85000,
    tip: 'TV unit, shoe rack, false ceiling, accent wall',
  },
  {
    id: 'bathroom',
    label: 'Bathroom Renovation',
    price: 60000,
    tip: 'Tiles, vanity, fittings, waterproofing',
  },
  {
    id: 'tv_unit',
    label: 'TV Unit / Entertainment',
    price: 35000,
    tip: 'Wall-mounted or floor-standing console',
  },
  {
    id: 'painting',
    label: 'Full Home Painting',
    price: 45000,
    tip: 'Premium emulsion with 2 accent walls',
  },
  {
    id: 'entrance',
    label: 'Foyer / Entrance',
    price: 40000,
    tip: 'Console table, shoe storage, mirror panel',
  },
];

export const CALCULATOR_COMMERCIAL_OPTIONS: CalculatorCommercialOption[] = [
  {
    id: 'drywall',
    label: 'Drywall Partition',
    rate: 110,
    unit: 'sq. ft.',
    basis: 'partition',
    tip: 'Published starting rate ₹110/sq. ft.; estimate assumes partition area equal to 15% of floor area.',
  },
  {
    id: 'glass',
    label: 'Glass Partition',
    rate: 450,
    unit: 'sq. ft.',
    basis: 'glass',
    tip: 'Published starting rate ₹450/sq. ft.; estimate assumes partition area equal to 10% of floor area.',
  },
  {
    id: 'workstations',
    label: 'Workstations',
    rate: 18000,
    unit: 'seat',
    basis: 'seat',
    propertyTypes: [0],
    tip: 'Published starting rate ₹18,000 per seat; planning allowance is one seat per 75 sq. ft.',
  },
  {
    id: 'spc',
    label: 'SPC / Vinyl Flooring',
    rate: 95,
    unit: 'sq. ft.',
    basis: 'area',
    tip: 'Published starting rate ₹95/sq. ft.; estimated across the full floor area.',
  },
  {
    id: 'carpet',
    label: 'Carpet Tiles',
    rate: 85,
    unit: 'sq. ft.',
    basis: 'area',
    tip: 'Published starting rate ₹85/sq. ft.; estimated across the full floor area.',
  },
  {
    id: 'ceiling',
    label: 'Gypsum False Ceiling',
    rate: 75,
    unit: 'sq. ft.',
    basis: 'area',
    tip: 'Published starting rate ₹75/sq. ft.; estimated across the full floor area.',
  },
  {
    id: 'painting',
    label: 'Commercial Painting',
    rate: 22,
    unit: 'sq. ft.',
    basis: 'area',
    tip: 'Published starting rate ₹22/sq. ft.; estimated across the full floor area.',
  },
  {
    id: 'executive',
    label: 'Executive Cabin',
    propertyTypes: [0],
    tip: 'Cabin layout, storage, and finishes; priced after measuring the space.',
  },
  {
    id: 'meeting',
    label: 'Meeting / Conference Room',
    propertyTypes: [0],
    tip: 'Conference table, seating, and room finishes; priced to your capacity.',
  },
  {
    id: 'networking',
    label: 'IT / Networking Setup',
    propertyTypes: [0],
    tip: 'Data points, cable routing, and equipment requirements; site quote required.',
  },
  {
    id: 'display',
    label: 'Display Fixtures & Shelving',
    propertyTypes: [1],
    tip: 'Product display, wall shelving, and merchandising fixtures; measured quote required.',
  },
  {
    id: 'cash-counter',
    label: 'Cash Counter / POS Area',
    propertyTypes: [1],
    tip: 'Customer counter and point-of-sale area; quote depends on size and storage.',
  },
  {
    id: 'consultation',
    label: 'Consultation Rooms',
    propertyTypes: [2],
    tip: 'Room layouts, privacy partitions, and storage; measured quote required.',
  },
  {
    id: 'clinic-reception',
    label: 'Clinic Reception & Waiting',
    propertyTypes: [2],
    tip: 'Reception desk and patient waiting area; priced to the layout and seating needs.',
  },
  {
    id: 'service-counter',
    label: 'Service Counter',
    propertyTypes: [3],
    tip: 'Front-of-house service counter and storage; quote depends on layout and finish.',
  },
  {
    id: 'dining',
    label: 'Dining Area Fit-out',
    propertyTypes: [3],
    tip: 'Dining layout, seating, and finishes; priced to seating capacity and scope.',
  },
];

export const CALCULATOR_QUALITY_TIERS: CalculatorQualityTier[] = [
  {
    key: 'tier_essential',
    label: 'Essential',
    multiplier: 1,
    desc: 'Quality basics, budget-friendly',
    commercialDesc: 'Published listed starting rates',
  },
  {
    key: 'tier_premium',
    label: 'Premium',
    multiplier: 1.45,
    desc: 'Designer finishes, better hardware',
    commercialDesc: 'Higher-spec finish allowance',
  },
  {
    key: 'tier_luxury',
    label: 'Luxury',
    multiplier: 2.1,
    desc: 'Top-tier materials, bespoke design',
    commercialDesc: 'Premium materials allowance',
  },
];

export const CONTACT_PROPERTY_TYPES = [
  'Home',
  'Office',
  'Retails',
  'Commercial Space',
  'Others',
];

export const CONTACT_BUDGET_RANGES = [
  'Under 5 Lakhs',
  '5 - 10 Lakhs',
  '10 - 20 Lakhs',
  '20 Lakhs & Above',
];

export const CONTACT_SERVICE_OPTIONS = [
  'Complete Interior Design',
  'Modular Kitchen',
  'Renovation',
  'Electrical Works',
  'False Ceiling & POP',
  'Painting & Wallpaper',
  'Tiles & Marble',
  'Sliding & Repairs',
  'Demolition & Construction',
  'New Construction',
  'Floor Plan Change',
  'Profile Light Installation',
  'Commercial Space',
  'Glass Partitions',
  'Drywall Partition',
  'Workstations',
  'Carpet Tiles',
  'SPC / Vinyl Flooring',
  'Wooden Flooring',
  'IT & Networking',
  'Bathroom Remodeling',
  'TV Unit',
  'Sofa Cum Bed',
  '2BHK Package @3.45 Lacks',
  '3BHK Package @7.99 Lacks',
  'Wardrobe',
  'Counter Top Basin',
  'Door Framing',
];

export function formatINR(amount: number): string {
  return '₹' + Math.round(amount).toLocaleString('en-IN');
}
