import type { Faq } from '@/lib/faqs';

/**
 * Long-form SEO copy for service and industry landing pages.
 *
 * DRAFT COPY: written from facts already on the site (projects, cities, process).
 * Review for accuracy and tone before publishing. FAQs here are rendered visibly
 * AND emitted as FAQPage JSON-LD from the same array.
 */
export type LandingContent = {
  intro: string[];
  highlights?: { label: string; value: string }[];
  sections: { heading: string; body: string }[];
  deliverables?: { title: string; detail: string }[];
  serviceAreas?: { label: string; href: string }[];
  faqs: Faq[];
  related: { href: string; label: string }[];
};

const CORE_HUB_AREAS = [
  { label: 'Indore Commercial Fit-Outs', href: '/locations/indore' },
  { label: 'Indore Office Interiors', href: '/locations/office-interior-contractor-indore' },
  { label: 'Indore Retail Fit-Outs', href: '/locations/retail-fit-out-contractor-indore' },
  { label: 'Bhopal Commercial Interiors', href: '/locations/bhopal' },
  { label: 'Bhopal Turnkey Contractor', href: '/locations/turnkey-interior-contractor-bhopal' },
  { label: 'Ujjain Commercial Interiors', href: '/locations/ujjain' },
  { label: 'Mumbai Fit-Outs', href: '/locations/mumbai' },
  { label: 'Delhi NCR & Gurugram', href: '/locations/delhi-ncr' },
  { label: 'Bengaluru & Hyderabad', href: '/locations/bengaluru' },
];

const RELATED_CORE = [
  { href: '/portfolio', label: 'View our portfolio' },
  { href: '/#process', label: 'How we deliver' },
  { href: '/contact', label: 'Request a consultation' },
];

export const LANDING: Record<string, LandingContent> = {
  'commercial-fit-outs': {
    intro: [
      'Brand Kettle BuildSpaces is a leading commercial fit-out company in India and turnkey commercial interior contractor in India delivering bare-shell to move-in-ready corporate offices, retail flagships, jewellery showrooms, co-working spaces, hospitality venues, and institutional interiors nationwide.',
      'As a full-service commercial interior fit-out company backed by our own CNC joinery and commercial furniture manufacturing factory in Indore, we unite space planning, 3D visualization, civil works, MEP engineering, lighting, architectural woodwork, and on-site project management under a single fixed-milestone contract.',
    ],
    highlights: [
      { label: 'Delivery Model', value: 'Single-Contract Turnkey' },
      { label: 'In-House Production', value: '5-Axis CNC Factory, Indore' },
      { label: 'Fast-Track Benchmark', value: '3,400 sq ft in 27 Days' },
      { label: 'Geographic Reach', value: 'Pan-India & MP Hubs' },
    ],
    sections: [
      {
        heading: 'End-to-end capabilities of a turnkey commercial interior contractor in India',
        body: 'Commercial real estate teams and business founders choose a turnkey commercial interior fit-out company to eliminate split-vendor risk. We manage every discipline in sequence and in parallel: pre-lease site feasibility, detailed CAD/GFC architectural drawings, demolition and civil screeding, acoustic gypsum and glass partitions, false ceilings, VRF/chilled-water HVAC ducting, high-voltage electrical distribution, fire-fighting sprinkler compliance, flooring, bespoke factory joinery, ergonomic furniture, and documented snag-free handover.',
      },
      {
        heading: 'Parallel factory prefabrication that cuts fit-out schedules by 30–40%',
        body: 'Conventional contractors wait until site civil work is finished before building carpentry on-site, creating dust, inconsistent finishes, and weeks of rent burn. Because Brand Kettle runs an in-house commercial furniture and joinery factory in Indore, all reception desks, workstation benching, wall paneling, display vitrines, and executive storage are engineered and manufactured while site MEP rough-ins proceed. Once the floor is clean, modular installation finishes in days.',
      },
      {
        heading: 'Commercial fit-out cost transparency & BOQ engineering',
        body: 'Before work begins, our commercial estimating team prepares a transparent, line-item Bill of Quantities (BOQ) specifying ply grades, laminate brands, glazing thickness, cable ratings, luminaire CRI/lux outputs, and HVAC tonnage. Standard commercial fit-outs across India typically start around ₹1,800–₹2,400 per sq ft, executive corporate Grade-A spaces range from ₹2,500–₹3,800 per sq ft, and bespoke luxury flagships or boardroom suites scale to ₹4,000+ per sq ft depending on bare-shell condition and MEP load.',
      },
      {
        heading: 'Proven commercial interiors delivered across India',
        body: 'Our portfolio spans 120+ delivered spaces including Gucci luxury retail, PNG Jewellers Goregaon (3,400 sq ft delivered in 27 days), Pret A Manger at Select City Walk Delhi, Ramada Encore Hotel (25,000 sq ft) and Havana Lounge (8,500 sq ft) in Bareilly, &Work Co-working Space (15,000 sq ft) in Faridabad, Nanokirti Pvt Corporate HQ (12,000 sq ft), Taksha Hyderabad, Malabar Gold, Giva, LIC, and GEM Jeevan Tara.',
      },
    ],
    deliverables: [
      { title: 'Pre-Lease Feasibility & Space Planning', detail: 'Headcount test-fits, circulation modeling, 3D renders, material boards, and statutory landlord/mall drawing submissions.' },
      { title: 'Bare-Shell Civil & Architectural Works', detail: 'Floor leveling, Italian/vitrified tiling, commercial carpets, acoustic drywall partitions, double-glazed aluminum framing, and suspended ceilings.' },
      { title: 'Integrated MEP, HVAC & Life Safety', detail: 'Electrical DB panels, UPS circuits, structured CAT6/fiber cabling, VRF/AHU ducting, fresh-air ventilation, fire sprinklers, and smoke detectors.' },
      { title: 'Factory-Built Architectural Joinery', detail: 'CNC-machined reception counters, boardroom tables, acoustic wall paneling, modular workstations, and branded display fixtures.' },
      { title: 'Lighting, Acoustics & Automation', detail: 'Lux-calibrated LED lighting, 95+ CRI retail accents, STC 45+ conference acoustics, access control, CCTV, and AV room readiness.' },
      { title: 'Project Management & Handover Dossier', detail: 'Dedicated site engineer, weekly milestone tracking, material batch testing, as-built drawings, and post-handover snag resolution.' },
    ],
    serviceAreas: CORE_HUB_AREAS,
    faqs: [
      { q: 'What does a commercial fit-out company in India handle under a turnkey contract?', a: 'A turnkey commercial fit-out company converts an empty bare-shell or warm-shell property into an operational business space under one contract — covering space planning, 3D design, civil works, electrical, HVAC, fire safety, lighting, custom joinery, furniture supply, and handover.' },
      { q: 'How long does a turnkey commercial interior fit-out take?', a: 'A 2,000–5,000 sq ft retail store or office typically takes 25–45 days, while a 10,000–25,000 sq ft corporate headquarters takes 45–75 days. Parallel prefabrication in our Indore factory allows rapid handovers like our 27-day PNG Jewellers project.' },
      { q: 'How much does a commercial interior fit-out cost per sq ft in India?', a: 'Turnkey commercial fit-outs typically range from ₹1,800 to ₹4,500+ per sq ft depending on whether the space is bare-shell or warm-shell, HVAC/MEP requirements, acoustic glazing, and finish grade. You can also estimate budgets using our online Fit-Out Cost Calculator.' },
      { q: 'Why hire a single turnkey commercial interior contractor instead of separate designers and vendors?', a: 'Splitting architects, civil contractors, MEP vendors, and carpenters creates coordination delays, duplicate margins, and accountability gaps. Single-point turnkey contracting locks scope, BOQ pricing, quality standards, and handover dates under one accountable team.' },
      { q: 'Which cities do you execute commercial fit-out projects in?', a: 'Headquartered in Indore with our in-house factory, we execute projects across Indore, Bhopal, and Ujjain in Madhya Pradesh, as well as Mumbai, Delhi NCR, Gurugram, Hyderabad, Bengaluru, Pune, and Bareilly pan-India.' },
      { q: 'Do you coordinate landlord, IT park, and mall approvals?', a: 'Yes. We prepare full MEP/fire/elevation CAD packages, arrange CAR insurance, follow night-shift logistics protocols, and manage landlord or mall tenant-delivery sign-offs.' },
    ],
    related: [
      { href: '/services/corporate-office-fit-outs', label: 'Corporate office fit-outs' },
      { href: '/services/turnkey-interior-solutions', label: 'Turnkey interior solutions' },
      { href: '/services/commercial-renovation-refurbishment', label: 'Commercial renovation' },
      { href: '/resources/fit-out-cost-calculator', label: 'Fit-out cost calculator' },
      { href: '/locations/indore', label: 'Indore commercial fit-outs' },
      ...RELATED_CORE,
    ],
  },

  'retail-fit-outs': {
    intro: [
      'Brand Kettle BuildSpaces is a specialized retail fit-out contractor and retail store design and fit-out company delivering conversion-focused flagships, shopping mall stores, high-street showrooms, and multi-city brand rollouts across India.',
      'As an experienced retail store interior contractor trusted by luxury and national brands including Gucci, Pret A Manger, PNG Jewellers, Giva, and Malabar Gold, we engineer store layouts, custom display fixtures, calibrated merchandising lighting, and mall-compliant MEP systems built to launch on strict opening dates.',
    ],
    highlights: [
      { label: 'Retail Formats', value: 'Malls, High-Street & Flagships' },
      { label: 'Brand Compliance', value: 'Global Brand Book Execution' },
      { label: 'Fixture Fabrication', value: 'In-House Metal, Wood & Glass' },
      { label: 'Rollout Speed', value: 'Fast-Track 21–35 Day Launch' },
    ],
    sections: [
      {
        heading: 'Store design engineered for customer journey and sales per sq ft',
        body: 'As a retail store design and fit-out company, we start with shopper psychology and merchandising geometry: decompression zones at entry, clear sightlines to hero displays, structured perimeter wall bay systems, trial/consultation zones, intuitive cash-wrap placement, and concealed back-of-house storage. Every fixture is proportioned around SKU density and product illumination.',
      },
      {
        heading: 'Global brand-book adherence & in-house retail fixture fabrication',
        body: 'International fashion, jewellery, beauty, and F&B brands enforce exacting millimeter tolerances on PVD brass trim, brushed stainless steel frames, Italian lacquered MDF, fluted wood paneling, and extra-clear glass vitrines. Fabricating every fixture in our own Indore CNC joinery facility guarantees repeatable colour, hardware, and edge-banding consistency across single flagships or 20-store national rollouts.',
      },
      {
        heading: 'Mall tenant delivery approvals, hoarding & night-shift execution',
        body: 'Fitting out inside premier malls such as Phoenix Palladium, Select City Walk, Phoenix Citadel Indore, DB City Mall Bhopal, and DLF malls requires strict compliance with landlord fit-out manuals. Our retail store interior contractor team manages shopfront CAD approvals, hoarding graphics, sprinkler tap-ins, BMS fire-alarm interfacing, electrical load sign-offs, and 11:00 PM–7:00 AM night-shift material movement so your store avoids rent penalties and opens on time.',
      },
      {
        heading: 'High-CRI merchandising lighting, signage & turnkey MEP',
        body: 'Retail products sell on colour fidelity and visual drama. We specify high-CRI track spots, recessed architectural profiles, backlit display niches, concealed shelf LEDs, façade signage integration, balanced HVAC cooling for high footfall, and clean POS/CCTV/audio cabling integrated seamlessly into ceilings and millwork.',
      },
    ],
    deliverables: [
      { title: 'Retail Space Planning & 3D Merchandising', detail: 'Traffic-flow layouts, gondola & perimeter bay elevations, façade design, and photorealistic 3D store walkthroughs.' },
      { title: 'Mall & Landlord Statutory Submittals', detail: 'Full GFC drawings, MEP/fire schematics, CAR insurance documentation, hoarding installation, and opening inspection clearances.' },
      { title: 'Bespoke Retail Fixtures & Millwork', detail: 'Factory-built wall bays, cash-wrap counters, nesting display tables, trial rooms, PVD metalwork, and custom glass showcases.' },
      { title: 'Shopfront Glazing & Façade Works', detail: 'Toughened frameless glass fronts, rolling shutters, stone/ACP portals, and illuminated brand signage preparation.' },
      { title: 'Retail Lighting & MEP Systems', detail: 'High-CRI accent spotlights, concealed display strips, cassette/ductable HVAC, power/POS cabling, and fire suppression.' },
      { title: 'Multi-Store National Rollout Kit', detail: 'Standardized modular fixture libraries shipped from Indore to Mumbai, Delhi NCR, Indore, Bhopal, Ujjain, Bengaluru, and Hyderabad.' },
    ],
    serviceAreas: [
      { label: 'Retail Fit-Out Contractor in Indore', href: '/locations/retail-fit-out-contractor-indore' },
      { label: 'Indore Commercial Hub', href: '/locations/indore' },
      { label: 'Bhopal Commercial Interiors', href: '/locations/bhopal' },
      { label: 'Ujjain Commercial Interiors', href: '/locations/ujjain' },
      { label: 'Mumbai Mall & Retail Fit-Outs', href: '/locations/mumbai' },
      { label: 'Delhi NCR Retail Fit-Outs', href: '/locations/delhi-ncr' },
    ],
    faqs: [
      { q: 'What does a retail fit-out contractor handle from start to opening day?', a: 'A turnkey retail fit-out contractor manages store space planning, mall/landlord drawing approvals, civil flooring and ceilings, electrical/HVAC/fire-safety MEP, bespoke display fixture fabrication, shopfront glazing, lighting installation, and final pre-opening snag clearance.' },
      { q: 'Can you execute retail store interiors according to an international brand manual?', a: 'Yes. We have delivered luxury and global-standard retail interiors for Gucci and Pret A Manger as well as leading Indian jewellery and lifestyle brands, matching specified veneers, metals, glass, and lighting fixtures.' },
      { q: 'How quickly can you fit out a mall or high-street retail store?', a: 'By prefabricating fixtures in our Indore factory during civil and MEP rough-ins, standard 800–3,500 sq ft stores are routinely delivered in 21 to 35 days. Our 3,400 sq ft PNG Jewellers Mumbai store was handed over in 27 days.' },
      { q: 'Do you handle multi-city retail store rollouts across India?', a: 'Yes. We prefabricate standardized fixture kits in our central Indore facility and deploy experienced installation crews nationwide across Madhya Pradesh, Maharashtra, NCR, Karnataka, and Telangana.' },
      { q: 'Do you offer retail fit-out contracting in Indore, Bhopal, and Ujjain?', a: 'Yes. We execute retail showrooms across Phoenix Citadel, C21, Treasure Island, MG Road, and AB Road in Indore, DB City Mall and MP Nagar in Bhopal, and Freeganj/Nanakheda in Ujjain.' },
      { q: 'How do you manage night-shift mall working rules?', a: 'Our dedicated night-shift fit-out supervisors operate within 11:00 PM to 7:00 AM freight and low-noise windows with dust barriers, certified PPE, and clean site handovers every morning.' },
    ],
    related: [
      { href: '/locations/retail-fit-out-contractor-indore', label: 'Retail fit-out contractor in Indore' },
      { href: '/jewellery-showrooms', label: 'Jewellery showrooms' },
      { href: '/services/luxury-retail-fit-outs', label: 'Luxury retail fit-outs' },
      { href: '/services/mall-retail-fit-outs', label: 'Mall retail fit-outs' },
      { href: '/industries/apparel-fashion-retail', label: 'Apparel & fashion retail' },
      ...RELATED_CORE,
    ],
  },

  'jewellery-showrooms': {
    intro: [
      'Brand Kettle BuildSpaces is a premier jewellery showroom interior designer, jewellery showroom fit-out contractor, and jewellery store interior contractor delivering high-security, luminous jewellery retail destinations across India.',
      'Trusted by leading jewellery houses including PNG Jewellers, Malabar Gold & Diamonds, Giva, and Indriya, we engineer calibrated 95+ CRI diamond and gold lighting, fortified laminated-glass display counters, private bridal consultation lounges, and vault-adjacent back-of-house planning — all prefabricated in-house for ultra-fast commercial handovers.',
    ],
    highlights: [
      { label: 'Proven Flagship Speed', value: 'PNG Jewellers: 27 Days' },
      { label: 'Optical Standard', value: '95–98+ CRI Dual-CCT Optics' },
      { label: 'Counter Security', value: '12–19mm Laminated Glass' },
      { label: 'Showrooms Built', value: 'PNG, Giva, Malabar, Indriya' },
    ],
    sections: [
      {
        heading: 'Jewellery showroom interior design built around trust, sparkle, and security',
        body: 'Designing a jewellery showroom is a specialized architectural discipline where luxury hospitality meets bank-grade physical security. As an experienced jewellery showroom interior designer, we choreograph grand entrances, dedicated gold, diamond, polki, and solitaire zones, sit-down bridal VIP rooms, clear staff sightlines, and discreet security vestibules so shoppers feel welcomed and pampered without feeling restricted.',
      },
      {
        heading: 'Precision 95+ CRI gold & diamond illumination engineering',
        body: 'Ordinary commercial LEDs flatten 22K gold tones and cast dull green/yellow tints on VVS diamonds. Our jewellery showroom fit-out contractor lighting engineers deploy dual-temperature optical schemes — warm 3000K high-CRI spots for rich gold radiance paired with crisp 4500K–5500K narrow-beam pin-spots for diamond fire and scintillation — achieving balanced 1,500–2,500 lux on display trays with anti-glare baffles for buyer comfort.',
      },
      {
        heading: 'In-house fabricated security display counters & vault integration',
        body: 'Every display counter, pull-out velvet tray drawer, wall vitrine, and back-wall niche is manufactured inside our Indore CNC joinery plant. Counters feature extra-clear low-iron laminated security glass (12mm–19mm with PVB interlayer), concealed multi-point locking hardware, steel-reinforced sub-frames, PVD champagne-brass trims, hidden panic-button/CCTV conduits, and direct alignment with strongroom/vault specifications.',
      },
      {
        heading: '27-day fast-track jewellery store handover that minimizes lost sales',
        body: 'High-street and mall jewellery spaces carry steep monthly rents and critical festive launch windows (Akshaya Tritiya, Dhanteras, wedding seasons). Because our jewellery store interior contractor team manufactures every counter, chandelier framing, and wall boiserie in parallel with site civil and MEP works, we handed over the 3,400 sq ft PNG Jewellers flagship in Goregaon, Mumbai in just 27 days from bare shell to opening.',
      },
    ],
    deliverables: [
      { title: 'Zoned Showroom Master Planning', detail: 'Dedicated gold, diamond, silver, bridal VIP lounge, billing, weighing/karatmeter, and strongroom adjacency planning.' },
      { title: 'High-CRI Optical Lighting Design', detail: '3000K gold & 5000K diamond LED fixtures, micro-profile showcase strips, glare-free ceiling geometry, and heat-managed drivers.' },
      { title: 'Reinforced Security Display Counters', detail: 'Low-iron laminated security glass, concealed multi-point locks, steel reinforcement, PVD brass detailing, and smooth pull-out trays.' },
      { title: 'Vault, CCTV & Access-Control MEP', detail: 'Concealed alarm loops, HD overhead counter cameras, biometric staff doors, UPS power redundancy, and fire-safety integration.' },
      { title: 'Luxury Architectural Finishes', detail: 'Book-matched Italian marble/porcelain floors, fluted wood and velvet wall paneling, bespoke chandeliers, and plush consultation seating.' },
      { title: 'Pan-India Fast-Track Installation', detail: 'Pre-assembled factory mockups tested in Indore before rapid night/day installation in Mumbai, Indore, Bhopal, Ujjain, and nationwide.' },
    ],
    serviceAreas: CORE_HUB_AREAS,
    faqs: [
      { q: 'Why hire a specialized jewellery showroom interior designer instead of a general interior firm?', a: 'Jewellery retail requires calibrated 95+ CRI gold/diamond lighting, reinforced laminated-glass security counters, concealed CCTV/alarm conduits, heat-dissipating vitrines, and strongroom planning — specialized details general residential or office firms rarely engineer properly.' },
      { q: 'How fast can a jewellery showroom fit-out contractor complete a store?', a: 'Depending on store footprint (1,000–6,000 sq ft), parallel factory prefabrication allows handovers in 25 to 45 days. Brand Kettle delivered the 3,400 sq ft PNG Jewellers Mumbai showroom in 27 days.' },
      { q: 'Do you manufacture jewellery display counters in-house?', a: 'Yes. All showcase counters, perimeter wall vitrines, bridal lounge tables, and billing desks are built in our own Indore CNC joinery facility using low-iron laminated glass, PVD metals, fine veneers, and concealed locks.' },
      { q: 'What lighting colour temperature works best for gold vs diamond displays?', a: 'We combine 3000K high-CRI (95+) luminaires for warm 22K gold brilliance with 4500K–5500K narrow-beam spotlights for sharp diamond sparkle and dispersion, carefully controlled to avoid eye glare and display heat buildup.' },
      { q: 'Which jewellery brands have trusted Brand Kettle as their jewellery store interior contractor?', a: 'We have executed showrooms and display environments for PNG Jewellers, Malabar Gold & Diamonds, Giva, and Indriya across multiple formats.' },
      { q: 'Can you renovate an existing jewellery showroom before festive season?', a: 'Yes. We fabricate new display counters and paneling off-site first, then execute rapid phased refurbishment to minimize showroom closure days.' },
    ],
    related: [
      { href: '/industries/jewellery-retail-flagships', label: 'Jewellery flagship case insights' },
      { href: '/retail-fit-outs', label: 'Retail fit-outs' },
      { href: '/custom-furniture', label: 'Custom commercial joinery' },
      { href: '/portfolio/png', label: 'PNG Jewellers 27-day case study' },
      { href: '/portfolio/malabar-gold', label: 'Malabar Gold case study' },
      ...RELATED_CORE,
    ],
  },

  'custom-furniture': {
    intro: [
      'Brand Kettle BuildSpaces is a premier commercial furniture manufacturer in India, custom commercial furniture manufacturer, and commercial joinery manufacturer operating a direct CNC woodworking, metal fabrication, and modular furniture facility in Indore.',
      'Unlike trading brokers who outsource to unorganized workshops, our factory sits directly alongside our architectural design and engineering teams — enabling millimeter-accurate (±0.5 mm) production of corporate workstations, executive boardroom tables, luxury retail displays, hotel FF&E, reception desks, and architectural wall paneling dispatched and installed across India.',
    ],
    highlights: [
      { label: 'Manufacturing Base', value: 'Direct CNC Factory, Indore' },
      { label: 'Joinery Tolerance', value: '±0.5 mm Automated Precision' },
      { label: 'Cost Advantage', value: 'Factory-Direct B2B Pricing' },
      { label: 'Fulfillment', value: 'Pan-India Dispatch & Install' },
    ],
    sections: [
      {
        heading: 'Direct commercial furniture manufacturer in India with 5-axis CNC precision',
        body: 'Commercial environments face relentless daily wear. As a dedicated custom commercial furniture manufacturer, we use calibrated German-grade CNC cutting, automated PUR/zero-joint edge-banding, vacuum membrane pressing, and dust-free PU/Italian lacquer spray booths. Every joint, mitre, cable grommet, and concealed hinge is pre-fitted and QC-checked on the factory floor before leaving Indore.',
      },
      {
        heading: 'Architectural commercial joinery built to exact site drawings',
        body: 'As a specialized commercial joinery manufacturer, we translate complex architectural CAD drawings into repeatable built-in millwork: sculptural reception desks, fluted timber and veneer wall paneling, acoustic slat ceilings, curved hospitality bar counters, concealed jib doors, wardrobe/pantry cabinetry, and integrated AV credenzas tailored to millimeter site dimensions.',
      },
      {
        heading: 'Commercial-grade substrates, metals, glass & hardware',
        body: 'We specify materials engineered for 10+ year commercial lifecycles: IS:710 BWP marine-grade plywood, moisture-resistant E1/E0 low-VOC HDHMR and particle boards, 1mm high-pressure laminates, natural wood veneers, Corian/quartz solid surfaces, PVD-coated stainless steel and brass frames, toughened/laminated glass, acoustic PET felt, and BIFMA/Hettich/Hafele-grade commercial hardware.',
      },
      {
        heading: 'Bulk corporate rollouts, hospitality FF&E & nationwide installation',
        body: 'Whether you need 300 power-integrated modular workstations for an IT park in Indore, Bhopal, or Bengaluru, 60 hotel guest-room furniture suites, or standardized retail fixture kits for 15 stores nationwide, our factory scales production cleanly, packs every unit in protective transit crating, and dispatches our own installation technicians for zero-defect site fitting.',
      },
    ],
    deliverables: [
      { title: 'Corporate Office Furniture Systems', detail: 'Linear & cluster workstation benching with raceways, executive desks, conference/boardroom tables, storage pedestals, and acoustic phone pods.' },
      { title: 'Bespoke Reception & Architectural Millwork', detail: 'Stone/veneer reception counters, fluted wall boiserie, acoustic timber baffles, pantry cabinets, and executive cabin paneling.' },
      { title: 'Retail & Jewellery Display Fixtures', detail: 'Illuminated display counters, perimeter shelving systems, nesting tables, cash wraps, and brand-book compliant metal/glass vitrines.' },
      { title: 'Hospitality & Lounge FF&E', detail: 'Hotel headboards, wardrobes, study desks, luggage racks, restaurant banquettes, bar counters, and weather-resistant rooftop joinery.' },
      { title: 'Prototyping & Mockup Approvals', detail: 'Full-scale 1:1 physical mockups inspected at our Indore factory before bulk manufacturing sign-off.' },
      { title: 'Pan-India Logistics & On-Site Installation', detail: 'Protective multi-layer packaging, insured highway freight across India, and dedicated Brand Kettle site assembly teams.' },
    ],
    serviceAreas: CORE_HUB_AREAS,
    faqs: [
      { q: 'Can I order commercial furniture directly without a full interior fit-out contract?', a: 'Yes. As a direct commercial furniture manufacturer in India, we supply standalone B2B furniture and architectural joinery packages for offices, retail chains, hotels, schools, and architects based on your BOQ or drawings.' },
      { q: 'What is the difference between a custom commercial furniture manufacturer and standard retail furniture?', a: 'Commercial furniture is engineered for heavy daily multi-user wear with commercial-grade substrates, thicker edge-banding, concealed wire management, BIFMA-grade hardware, and exact custom sizing to fit your floor plan and brand palette.' },
      { q: 'Can architects and enterprise clients inspect our Indore joinery factory?', a: 'Yes. We welcome clients, procurement teams, and consulting architects to visit our Vijay Nagar studio and Indore manufacturing facility to review finishes, machinery, and 1:1 prototypes.' },
      { q: 'What materials do you use for commercial joinery manufacturing?', a: 'We work with BWP plywood, high-density HDHMR, E1/E0 engineered boards, natural veneers, HPL laminates, solid wood, Corian/stone, PVD stainless steel/brass, powder-coated steel, glass, and PET acoustic panels.' },
      { q: 'Do you ship and install custom commercial furniture outside Indore?', a: 'Yes. We routinely manufacture in Indore and deliver/install across Bhopal, Ujjain, Mumbai, Delhi NCR, Gurugram, Hyderabad, Bengaluru, Pune, and Bareilly.' },
      { q: 'What lead time is required for custom commercial furniture production?', a: 'Standard office workstation or retail fixture orders are typically fabricated in 2 to 4 weeks depending on batch size and finish complexity.' },
    ],
    related: [
      { href: '/library-institutional-furniture', label: 'Institutional & library furniture' },
      { href: '/commercial-fit-outs', label: 'Commercial fit-outs' },
      { href: '/services/corporate-office-fit-outs', label: 'Corporate office fit-outs' },
      { href: '/locations/indore', label: 'Indore factory & HQ' },
      ...RELATED_CORE,
    ],
  },

  'residential-interiors': {
    intro: [
      'Luxury home interior designers in Indore creating premium residences with the same engineering discipline we bring to commercial projects. From space planning to final styling, your home is designed, built and furnished by one accountable team.',
    ],
    sections: [
      { heading: 'Design led by how you live', body: 'We begin with routines, storage needs and entertaining habits, then shape layouts, materials and lighting around them.' },
      { heading: 'Bespoke joinery throughout', body: 'Wardrobes, kitchens, TV units, panelling and furniture are made in our factory so that every piece fits and finishes consistently.' },
      { heading: 'Turnkey execution', body: 'Civil changes, electrical, plumbing coordination, false ceilings, flooring and painting are managed by our project team, with regular updates and a clear schedule.' },
      { heading: 'Apartments, villas and penthouses', body: 'We handle homes of different sizes, from compact apartments to large independent villas.' },
    ],
    faqs: [
      { q: 'What is included in luxury home interior design?', a: 'Concept and layout design, 3D visuals, material selection, bespoke furniture and joinery, execution and handover.' },
      { q: 'Do you take on turnkey home projects in Indore?', a: 'Yes. We manage design and execution end to end for homes in Indore and select other cities.' },
      { q: 'Can I see completed work first?', a: 'Our portfolio shows completed projects, and you can request a consultation to discuss relevant examples.' },
      { q: 'Is furniture made specifically for my home?', a: 'Yes. We manufacture custom furniture and joinery sized to your interior.' },
    ],
    related: [
      { href: '/custom-furniture', label: 'Custom furniture' },
      ...RELATED_CORE,
    ],
  },

  'library-institutional-furniture': {
    intro: [
      'Brand Kettle BuildSpaces is a trusted institutional furniture manufacturer, library furniture manufacturer, and custom library furniture company serving universities, schools, public libraries, research institutes, and government organizations across India.',
      'Engineered and fabricated in our direct CNC joinery and steel-working facility in Indore, our institutional and library furniture systems combine high-load structural engineering, ergonomic student comfort, acoustic reading quietness, and multi-decade durability for continuous high-traffic campus use.',
    ],
    highlights: [
      { label: 'Core Specialism', value: 'Libraries, Campuses & Govt' },
      { label: 'Structural Grade', value: 'Heavy-Gauge Steel + HPL/Wood' },
      { label: 'Custom Engineering', value: 'Built to Tender & Campus Specs' },
      { label: 'Delivery Capacity', value: 'Bulk Turnkey Supply & Install' },
    ],
    sections: [
      {
        heading: 'Custom library furniture company for academic, public & corporate libraries',
        body: 'Modern libraries serve both deep quiet study and digital group collaboration. As a specialized library furniture manufacturer, we design and build single-sided and double-sided bookstacks rated for heavy hardbound loads, adjustable shelf bays with book-end tracks, individual acoustic study carrels with built-in task lighting and power/USB outlets, communal reading tables, periodical display racks, OPAC kiosk counters, and welcoming library circulation/issue desks.',
      },
      {
        heading: 'Institutional furniture manufacturer built for decades of heavy campus traffic',
        body: 'School, college, and public administration spaces endure constant daily wear that standard retail furniture cannot survive. We engineer classroom dual-desks, tiered lecture-hall seating, science and computer lab benches with chemical-resistant tops, auditorium seating, hostel storage wardrobes, faculty office suites, and public waiting counters using CRCA powder-coated steel frames, scratch-resistant HPL surfaces, rounded 2mm PVC safety edge-banding, and tamper-resistant fasteners.',
      },
      {
        heading: 'Ergonomics, acoustics, safety & low-VOC campus compliance',
        body: 'Every table height, seat angle, aisle clearance, and reading sightline is tailored to student age groups and accessibility norms. We use non-toxic low-VOC finishes, E1-grade engineered boards, anti-tip anchoring on tall library bookstacks, and integrated acoustic dividers that keep reading halls serene even at peak exam occupancy.',
      },
      {
        heading: 'Transparent tender documentation, bulk manufacturing & vacation-window handovers',
        body: 'For institutional procurement committees, universities, and government departments (such as our work for LIC and GEM Jeevan Tara), we provide clear technical specifications, material samples, 1:1 mockups, structured milestone schedules, and fast bulk installation timed around academic vacations so campus operations never face disruption.',
      },
    ],
    deliverables: [
      { title: 'Library Bookstacks & Shelving Systems', detail: 'Single/double-sided heavy-load steel & laminated wood racks, adjustable shelves, end-panel signage, and seismic/floor anchoring.' },
      { title: 'Study Carrels & Reading Tables', detail: 'Individual acoustic reading carrels, 4–8 seater library tables with concealed power/data raceways, and ergonomic library chairs.' },
      { title: 'Circulation, Issue & Reference Desks', detail: 'Custom curved or modular library reception counters with book-drop slots, staff storage, and RFID/barcode counter integration.' },
      { title: 'Classroom, Lecture & Lab Furniture', detail: 'Ergonomic student desks, tiered lecture-hall benching, teacher podiums, computer lab tables, and storage lockers.' },
      { title: 'Administrative & Institutional Offices', detail: 'Durable faculty workstations, conference rooms, archival file cabinets, and public citizen-service counters.' },
      { title: 'Complete Campus Interior Fit-Outs', detail: 'Acoustic wall panels, library ceilings, anti-glare reading illumination, flooring, and full turnkey installation.' },
    ],
    serviceAreas: CORE_HUB_AREAS,
    faqs: [
      { q: 'What products do you make as a library furniture manufacturer?', a: 'We manufacture single and double-sided library bookstacks, periodical racks, acoustic individual study carrels, reading tables with power/USB modules, circulation/issue desks, lounge seating, and digital media counters.' },
      { q: 'Can a custom library furniture company match our campus architecture and dimensions?', a: 'Yes. Because we fabricate in-house on CNC machinery, every shelf bay width, carrel divider height, wood veneer/laminate shade, and institutional colour palette can be customized to your exact layout.' },
      { q: 'What makes your institutional furniture durable enough for universities and government buildings?', a: 'We use heavy-gauge powder-coated CRCA steel frames, IS-grade BWP/HDHMR cores, scratch-resistant high-pressure laminates, thick 2mm impact-resistant PVC edge-banding, and commercial-grade hardware designed for 10–15+ years of daily traffic.' },
      { q: 'Do you handle bulk institutional orders and phased campus delivery?', a: 'Yes. Our Indore factory supports bulk repeat production and phased floor-by-floor or summer-vacation delivery and installation across Madhya Pradesh and pan-India.' },
      { q: 'Do you supply and install institutional furniture for projects in Indore, Bhopal, Ujjain, and nationwide?', a: 'Yes. We supply schools, colleges, universities, public libraries, and government offices across Indore, Bhopal, Ujjain, and all major Indian states.' },
      { q: 'Can you provide BOQ documentation and physical mockups for institutional tenders?', a: 'Yes. We prepare itemized technical specifications, material test sheets, and 1:1 physical furniture samples for committee approval prior to mass production.' },
    ],
    related: [
      { href: '/industries/educational-institutions', label: 'Educational campus fit-outs' },
      { href: '/industries/government-institutions', label: 'Government & institutional interiors' },
      { href: '/custom-furniture', label: 'Custom commercial furniture' },
      { href: '/portfolio/gem-jeevan-tara', label: 'GEM Jeevan Tara case study' },
      { href: '/portfolio/lic', label: 'LIC institutional case study' },
      ...RELATED_CORE,
    ],
  },
};

/** Industry-vertical pages served at /industries/[slug]. */
export type Industry = {
  slug: string;
  name: string;
  title: string;
  description: string;
  heroSubtitle: string;
  image: string;
  content: LandingContent;
};

export const INDUSTRIES: Industry[] = [
  {
    slug: 'corporate-offices',
    name: 'Corporate Offices',
    title: 'Corporate Office Interior Design & Fit-Out in Indore',
    description: 'Office interior design and turnkey corporate fit-outs in Indore and across India. Workspaces designed for productivity, brand and growth by Brand Kettle BuildSpaces.',
    heroSubtitle: 'Workplaces designed for productivity, culture and brand.',
    image: '/imgs/commercial/brandkettle1.jpg',
    content: {
      intro: [
        'Office interior design in Indore that balances focus, collaboration and brand. We plan, build and furnish corporate offices of every size under one contract.',
      ],
      sections: [
        { heading: 'Planning around how teams work', body: 'We map departments, meeting needs and growth plans before drawing, so the layout supports real working patterns.' },
        { heading: 'Comfort and wellbeing', body: 'Acoustics, daylight, ventilation and ergonomic furniture are considered from the start, because they shape daily comfort and performance.' },
        { heading: 'Brand in every detail', body: 'Reception, boardrooms and breakout areas carry your identity through materials, graphics and custom joinery.' },
        { heading: 'Minimal disruption', body: 'Phased work and prefabricated furniture shorten time on site, which matters when you are relocating or expanding.' },
      ],
      faqs: [
        { q: 'How much does office interior design cost in Indore?', a: 'Cost depends on area, specification and scope. After a brief and site visit, we provide a scoped estimate. Contact us to begin.' },
        { q: 'Can you fit out a co-working space?', a: 'Yes. We have delivered co-working and corporate spaces, including And Work in Faridabad.' },
        { q: 'Do you manage furniture and workstations?', a: 'Yes. Workstations, storage and meeting furniture are made in our own factory.' },
      ],
      related: [
        { href: '/commercial-fit-outs', label: 'Commercial fit-outs' },
        ...RELATED_CORE,
      ],
    },
  },
  {
    slug: 'hotels-hospitality',
    name: 'Hotels & Hospitality',
    title: 'Hotel & Hospitality Interior Design and Fit-Out',
    description: 'Turnkey hotel, resort and lounge interiors across India by Brand Kettle BuildSpaces, including work for Ramada Encore Bareilly and Havana Lounge.',
    heroSubtitle: 'Hospitality interiors that guests remember.',
    image: '/imgs/commercial/havana-lounge-bareilly-1.jpg',
    content: {
      intro: [
        'Hospitality interior design for hotels, lounges and guest spaces. Our projects include Ramada Encore in Bareilly and Havana Lounge in Bareilly.',
      ],
      sections: [
        { heading: 'Guest experience first', body: 'Arrival, lobby, rooms and dining are designed as one journey, with lighting and materials that set the mood.' },
        { heading: 'Durable finishes for heavy use', body: 'Hospitality interiors take daily wear. We specify finishes and fabricate joinery that retain appearance with regular cleaning and traffic.' },
        { heading: 'Phased and fast-track delivery', body: 'We plan around opening dates and can phase work to keep parts of a property operational.' },
      ],
      faqs: [
        { q: 'Do you design and build hotel interiors?', a: 'Yes. We provide design and turnkey execution for hotels, lounges and hospitality venues.' },
        { q: 'Can you renovate while the hotel operates?', a: 'We can phase works to limit disruption, depending on the property and scope.' },
        { q: 'Do you make hotel furniture?', a: 'Yes. Beds, headboards, wardrobes, lobby seating and reception desks can be made in our factory.' },
      ],
      related: [
        { href: '/industries/restaurants-cafes', label: 'Restaurants and cafés' },
        ...RELATED_CORE,
      ],
    },
  },
  {
    slug: 'restaurants-cafes',
    name: 'Restaurants & Cafés',
    title: 'Restaurant & Café Interior Design and Fit-Out',
    description: 'Turnkey restaurant, café and F&B outlet interiors by Brand Kettle BuildSpaces, including Pret A Manger Delhi.',
    heroSubtitle: 'Food and beverage spaces designed to run well and look right.',
    image: '/imgs/commercial/havana-lounge-bareilly-1.jpg',
    content: {
      intro: [
        'Restaurant and café interior design in Indore and across India. We deliver F&B outlets that work in the kitchen and in the dining room, including the Pret A Manger outlet in Delhi.',
      ],
      sections: [
        { heading: 'Layouts that serve both guests and staff', body: 'Seating density, service routes and kitchen adjacency are planned together to support smooth service.' },
        { heading: 'Atmosphere through lighting and materials', body: 'Lighting, textures and acoustics shape how a venue feels. We tune them to your concept and clientele.' },
        { heading: 'Brand and chain rollouts', body: 'We follow brand guidelines for chains and replicate fixtures consistently across outlets.' },
      ],
      faqs: [
        { q: 'Do you handle kitchen and MEP coordination?', a: 'Yes. We coordinate civil, electrical, plumbing and ventilation work as part of a turnkey fit-out.' },
        { q: 'How long does a café fit-out take?', a: 'It depends on size and approvals. Prefabricated joinery shortens site time considerably.' },
        { q: 'Can you work to a franchise design manual?', a: 'Yes. We have delivered to global brand standards, including for Pret A Manger.' },
      ],
      related: [
        { href: '/industries/hotels-hospitality', label: 'Hotels and hospitality' },
        ...RELATED_CORE,
      ],
    },
  },
  {
    slug: 'apparel-fashion-retail',
    name: 'Apparel & Fashion Retail',
    title: 'Apparel & Fashion Store Interior Design and Fit-Out',
    description: 'Fashion and apparel store fit-outs, including luxury flagships, by Brand Kettle BuildSpaces. Brand-compliant, fast, and finished to detail.',
    heroSubtitle: 'Fashion retail spaces with luxury-grade finish.',
    image: '/imgs/commercial/brandkettle1.jpg',
    content: {
      intro: [
        'Apparel and fashion store interiors from boutiques to flagships. We have fabricated fixtures and fit-outs for luxury brand Gucci, working to demanding finish standards.',
      ],
      sections: [
        { heading: 'Merchandising-led design', body: 'Rails, shelving, mannequins and focal points are planned around the collection and how it is sold.' },
        { heading: 'Luxury-grade finishing', body: 'Metals, stone, glass and fine veneers are fabricated and installed with close tolerances.' },
        { heading: 'Fitting rooms and service areas', body: 'Comfortable, well-lit fitting rooms and efficient stockrooms support both customers and staff.' },
      ],
      faqs: [
        { q: 'Can you build luxury fashion stores?', a: 'Yes. We have worked with luxury brand Gucci and follow detailed brand specifications.' },
        { q: 'Do you handle mall approvals?', a: 'We coordinate mall design submissions and site requirements as part of delivery.' },
        { q: 'Can fixtures be reused across stores?', a: 'Yes. Modular, factory-made fixtures make multi-store rollouts consistent.' },
      ],
      related: [
        { href: '/retail-fit-outs', label: 'Retail fit-outs' },
        ...RELATED_CORE,
      ],
    },
  },
  {
    slug: 'banquet-halls',
    name: 'Banquet Halls',
    title: 'Banquet Hall & Event Venue Interior Design',
    description: 'Banquet hall and event venue interiors by Brand Kettle BuildSpaces: ceilings, lighting, stages, acoustics and furniture, delivered turnkey.',
    heroSubtitle: 'Event venues built for scale and celebration.',
    image: '/imgs/commercial/havana-lounge-bareilly-1.jpg',
    content: {
      intro: [
        'Banquet hall interior design for weddings, receptions and corporate events. We design and build large-span venues where ceilings, lighting, stage and acoustics work together.',
      ],
      sections: [
        { heading: 'Flexible large spaces', body: 'Layouts that can be partitioned or opened up let one venue host events of different sizes.' },
        { heading: 'Lighting and ceilings', body: 'Layered lighting and ceiling design set the atmosphere and photograph well.' },
        { heading: 'Acoustics and comfort', body: 'Sound treatment, ventilation and durable furniture keep guests comfortable through long events.' },
      ],
      faqs: [
        { q: 'Do you build stages and bar counters?', a: 'Yes. Stages, bar counters, décor panels and furniture are part of the turnkey scope.' },
        { q: 'Can you complete a venue before the wedding season?', a: 'We plan backwards from your opening date, using factory prefabrication to protect the schedule.' },
        { q: 'Do you cover acoustics?', a: 'Yes. We specify and install acoustic treatment suited to the hall.' },
      ],
      related: [
        { href: '/industries/hotels-hospitality', label: 'Hotels and hospitality' },
        ...RELATED_CORE,
      ],
    },
  },
  {
    slug: 'government-institutions',
    name: 'Government & Institutions',
    title: 'Government & Institutional Interior Fit-Out',
    description: 'Interior fit-outs and furniture for government offices, schools and institutions by Brand Kettle BuildSpaces.',
    heroSubtitle: 'Durable, compliant interiors for public institutions.',
    image: '/imgs/commercial/brandkettle1.jpg',
    content: {
      intro: [
        'Interior fit-outs and furniture for government offices, educational institutions and public buildings, with a focus on durability, documentation and on-time delivery.',
      ],
      sections: [
        { heading: 'Clear scope and documentation', body: 'Detailed BOQs, drawings and progress reports support transparent project management and approvals.' },
        { heading: 'Durable by design', body: 'Materials and hardware are selected for heavy daily use and low maintenance.' },
        { heading: 'Furniture manufactured in-house', body: 'Offices, libraries and classrooms can be furnished from one factory, with consistent quality.' },
      ],
      faqs: [
        { q: 'Do you work on institutional and government projects?', a: 'Yes. We handle interiors and furniture for institutions, subject to tender and eligibility requirements.' },
        { q: 'Can you supply furniture only?', a: 'Yes. Library, classroom and office furniture can be supplied and installed.' },
        { q: 'How do you report progress?', a: 'Through scheduled site updates, drawings and milestone documentation agreed at the start.' },
      ],
      related: [
        { href: '/library-institutional-furniture', label: 'Institutional furniture' },
        ...RELATED_CORE,
      ],
    },
  },
  {
    slug: 'coworking-spaces',
    name: 'Co-Working & Flexible Workspaces',
    title: 'Co-Working Space Interior Design & Fit-Out Contractor',
    description: 'Turnkey co-working space interiors, flexible hubs, and private cabin build-outs by Brand Kettle BuildSpaces. Realized projects include &Work Faridabad (15,000 sq ft).',
    heroSubtitle: 'Flexible, high-density workspaces engineered for community and revenue per square foot.',
    image: '/imgs/commercial/and-work-faridabad-coworking.jpg',
    content: {
      intro: [
        'Co-working spaces demand a delicate balance between maximum seat density and vibrant community acoustics. Brand Kettle BuildSpaces designs and builds flexible workspaces, open hot-desks, private cabins, and common café lounges under one turnkey contract.',
        'Our project portfolio includes the 15,000 sq ft &Work Co-working space in Faridabad, delivered on-time and with high occupant satisfaction.',
      ],
      sections: [
        { heading: 'Revenue per square foot optimization', body: 'We calculate circulation ratios, phone booth distributions, and meeting room turns to ensure co-working operators maximize rentable workstation yield without feeling overcrowded.' },
        { heading: 'Acoustic privacy & phone booths', body: 'Sound leakage is the number one complaint in flexible workspaces. We engineer double-glazed partitions, acoustic baffles, and isolated phone pods so calls remain confidential.' },
        { heading: 'Modular, reconfigurable joinery', body: 'Teams expand and contract. Our in-house joinery facility builds modular demountable partitions and power-integrated benching that reconfigures in hours.' },
        { heading: 'Turnkey MEP & power infrastructure', body: 'High-density IT power drops, redundant Wi-Fi routing, access-control biometric doors, and multi-zone HVAC cooling ensure zero downtime for member tenants.' },
      ],
      faqs: [
        { q: 'What is the ideal seat density for a co-working space?', a: 'Modern flexible workspaces target 50 to 65 sq ft per workstation including common circulation, phone booths, meeting rooms, and pantry areas.' },
        { q: 'Can you deliver a co-working space on a tight schedule?', a: 'Yes. We build all workstations, reception desks, and acoustic panels in our factory while flooring and MEP rough-ins happen on-site, shortening project duration by 35%.' },
        { q: 'Do you supply ergonomic furniture for co-working hubs?', a: 'Yes. We manufacture heavy-duty commercial workstations and source BIFMA-certified ergonomic seating built for 24/7 commercial durability.' },
      ],
      related: [
        { href: '/commercial-fit-outs', label: 'Commercial fit-outs' },
        { href: '/industries/corporate-offices', label: 'Corporate offices' },
        ...RELATED_CORE,
      ],
    },
  },
  {
    slug: 'healthcare-clinics',
    name: 'Healthcare & Specialty Clinics',
    title: 'Healthcare Interior Design & Clinic Fit-Out Contractors',
    description: 'Turnkey specialty clinic interiors, diagnostic centers, and wellness spaces designed for sterile compliance, patient comfort, and smooth practitioner flow.',
    heroSubtitle: 'Sterile efficiency meets calming architectural reassurance.',
    image: '/imgs/commercial/gem-jeevan-tara-1.jpg',
    content: {
      intro: [
        'Healthcare interior design requires medical-grade hygienic finishes, strict accessibility compliance, and an environment that reduces patient anxiety. Brand Kettle delivers turnkey interiors for medical centers, dental studios, aesthetic clinics, and diagnostic labs.',
      ],
      sections: [
        { heading: 'Hygienic, anti-microbial material selection', body: 'Seamless medical-grade vinyl flooring, non-porous solid-surface countertops, anti-bacterial wall cladding, and touchless fixtures ensure clinical hygiene standards.' },
        { heading: 'Doctor & patient circulation separation', body: 'We plan distinct sterile corridors, private consultation rooms, patient recovery zones, and comfortable waiting lounges to prevent cross-contamination and maintain privacy.' },
        { heading: 'MEP, medical gases & radiation shielding', body: 'From lead-lined X-ray and imaging room partitions to specialized HVAC negative pressure airflow and clean power backups, our engineering team handles technical compliance.' },
      ],
      faqs: [
        { q: 'Do you install anti-bacterial materials for clinics?', a: 'Yes. We specify and install medical-grade PVC wall protection, seamless vinyl floors with coved skirting, and non-porous joinery surfaces.' },
        { q: 'Can you handle X-ray room lead shielding?', a: 'Yes. We execute certified lead-sheet wall lining and lead-glass observation windows in accordance with AERB safety standards.' },
        { q: 'How do you design calming waiting rooms?', a: 'We utilize indirect biophilic illumination, acoustic dampening, warm natural timber laminates, and comfortable seating layouts to alleviate patient stress.' },
      ],
      related: [
        { href: '/commercial-fit-outs', label: 'Commercial fit-outs' },
        { href: '/library-institutional-furniture', label: 'Institutional furniture' },
        ...RELATED_CORE,
      ],
    },
  },
  {
    slug: 'educational-institutions',
    name: 'Educational Institutions & Campus Facilities',
    title: 'School, College & University Campus Interior Fit-Outs',
    description: 'Campus interiors, modern lecture halls, libraries, and administrative headquarters by Brand Kettle BuildSpaces. Durable, inspiring educational environments.',
    heroSubtitle: 'Inspiring spaces that empower learning, collaboration, and institutional legacy.',
    image: '/imgs/commercial/gem-jeevan-tara-1.jpg',
    content: {
      intro: [
        'Educational environments must withstand decades of vigorous daily use while providing modern, collaborative spaces for students and faculty. Brand Kettle fits out university auditoriums, campus libraries, administrative blocks, and digital learning classrooms across India.',
      ],
      sections: [
        { heading: 'Heavy-duty commercial joinery for campuses', body: 'All library study carrels, seminar tables, and classroom benches are manufactured with scratch-resistant high-pressure laminates, impact-resistant PVC edge-banding, and heavy-gauge powder-coated steel.' },
        { heading: 'Acoustics for lecture halls & auditoriums', body: 'Clear speech intelligibility is essential. We calculate reverberation times (RT60) and install perforated wooden acoustic paneling, fabric-wrapped baffles, and stage millwork.' },
        { heading: 'Campus library transformations', body: 'Modern academic libraries blend quiet book stacks with collaborative group study pods and digital media labs. We provide modular, flexible layouts tailored to campus needs.' },
      ],
      faqs: [
        { q: 'Do you manufacture classroom and library furniture?', a: 'Yes. Our factory produces custom library racks, study carrels, collaborative tables, and administrative desks in bulk.' },
        { q: 'Can work be executed during school or college vacations?', a: 'Yes. We specialize in fast-track execution during semester breaks and summer vacations to ensure zero disruption to student classes.' },
        { q: 'Are your materials certified for educational use?', a: 'We use non-toxic, low-VOC paints, E1/E0 grade engineered boards, and fire-retardant fabric finishes.' },
      ],
      related: [
        { href: '/library-institutional-furniture', label: 'Institutional furniture' },
        { href: '/custom-furniture', label: 'Custom furniture' },
        ...RELATED_CORE,
      ],
    },
  },
  {
    slug: 'jewellery-retail-flagships',
    name: 'Jewellery Retail Flagships & Boutiques',
    title: 'Jewellery Flagship Interior Design & High-Security Retail Build',
    description: 'Specialized luxury jewellery showroom design and fit-out. Turnkey delivery for PNG Jewellers, Giva, Malabar Gold, and Indriya. High-CRI lighting and reinforced security joinery.',
    heroSubtitle: 'Luminous luxury display engineering backed by vault-grade security.',
    image: '/imgs/commercial/malbargold1.jpg',
    content: {
      intro: [
        'Jewellery showrooms represent the pinnacle of high-value retail interior contracting. Every square foot must inspire customer trust, showcase diamond and gold brilliance under calibrated lux levels, and protect multi-crore inventory without feeling like a fortress.',
        'Brand Kettle BuildSpaces is a recognized leader in jewellery retail fit-outs, having completed flagship showrooms for PNG Jewellers (delivered in 27 days), Giva, Indriya, and Malabar Gold.',
      ],
      sections: [
        { heading: 'High-CRI & Lux-calibrated illumination', body: 'Standard commercial lights make gold look dull and diamonds look yellow. We specify specialized 95+ CRI luminaires with dual-circuit 3000K (gold warmth) and 5000K (diamond brilliance) optics to make jewelry glitter with maximum dispersion.' },
        { heading: 'Vault-adjacent & reinforced security millwork', body: 'Our factory fabricates display counters with concealed multi-point mechanical locks, shatter-resistant laminated glass (12mm to 19mm), concealed alarm cabling, and fortified steel kick-plates.' },
        { heading: 'Fast-track execution to minimize retail downtime', body: 'Every day a flagship jewellery store remains closed is lost revenue. By prefabricating all display counters, chandeliers, and wall boiseries in our factory, we handed over PNG Jewellers in Goregaon in just 27 days.' },
      ],
      faqs: [
        { q: 'Why is lighting critical in jewellery store interiors?', a: 'High-CRI (Color Rendering Index > 95) is required to render true diamond clarity and rich 22K gold color. Calibrated beam angles prevent glare while creating diamond scintillation.' },
        { q: 'What glass specifications do you use for jewellery counters?', a: 'We install extra-clear low-iron laminated security glass (typically 12mm to 19mm thickness with PVB interlayers) to maximize transparency and prevent smash-and-grab attempts.' },
        { q: 'Can you execute jewellery stores pan-India?', a: 'Yes. We have delivered jewellery flagships in Mumbai, Hyderabad, and tier-1/tier-2 hubs with factory prefabrication from Indore.' },
      ],
      related: [
        { href: '/jewellery-showrooms', label: 'Jewellery showrooms' },
        { href: '/portfolio/indriya', label: 'Indriya jewellery showroom' },
        { href: '/retail-fit-outs', label: 'Retail fit-outs' },
        ...RELATED_CORE,
      ],
    },
  },
];

export function getIndustry(slug: string) {
  return INDUSTRIES.find((i) => i.slug === slug);
}

