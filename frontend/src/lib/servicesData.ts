export type ServiceDetail = {
  slug: string;
  name: string;
  h1?: string;
  eyebrow?: string;
  title: string;
  description: string;
  keywords?: string[];
  heroImage: string;
  keyMetrics?: {
    label: string;
    value: string;
  }[];
  overview?: string[];
  detailedGuide?: {
    heading: string;
    body: string;
  }[];
  scopeOfWork: {
    no: string;
    title: string;
    desc: string;
  }[];
  businessBenefits: {
    title: string;
    desc: string;
  }[];
  faqs: {
    q: string;
    a: string;
  }[];
  relatedProjects: {
    name: string;
    slug: string;
    category: string;
    image: string;
  }[];
  relatedLinks?: {
    href: string;
    label: string;
  }[];
};

export const SERVICES_DATA: ServiceDetail[] = [
  {
    slug: 'turnkey-interior-solutions',
    name: 'Turnkey Interior Solutions',
    h1: 'Turnkey Interior Contractor in India — Design & Execution',
    eyebrow: 'Turnkey Commercial Interior Company',
    title: 'Turnkey Interior Contractor in India | Turnkey Commercial Interior Company',
    description:
      'Brand Kettle BuildSpaces is a turnkey interior contractor in India and turnkey commercial interior company offering single-point turnkey interior design and execution — from civil works and MEP to in-house CNC joinery and move-in handover.',
    keywords: [
      'Turnkey interior contractor in India',
      'Turnkey commercial interior company',
      'Turnkey interior design and execution',
      'Turnkey commercial fit-out India',
    ],
    heroImage: '/imgs/commercial/brandkettle1.jpg',
    keyMetrics: [
      { label: 'Accountability', value: '100% Single-Contract' },
      { label: 'Timeline Advantage', value: '30–40% Faster Delivery' },
      { label: 'Manufacturing', value: 'In-House Indore CNC Plant' },
      { label: 'Coverage', value: 'Indore, Bhopal, Ujjain & Pan-India' },
    ],
    overview: [
      'As a full-service turnkey interior contractor in India, Brand Kettle BuildSpaces replaces the friction of managing separate architects, civil vendors, MEP consultants, and carpentry workshops with one integrated design-build contract. From initial site feasibility through architectural drawings, civil shell preparation, HVAC/electrical engineering, factory-built joinery, and final testing, one accountable leadership team owns your budget, schedule, and finished quality.',
      'Whether you are commissioning a 15,000 sq ft corporate headquarters, a multi-floor commercial campus, a flagship showroom, or a hospitality venue, our turnkey interior design and execution methodology runs factory prefabrication in parallel with on-site construction — protecting your launch date and eliminating rent burn.',
    ],
    detailedGuide: [
      {
        heading: 'How turnkey interior design and execution eliminates cost overruns',
        body: 'In traditional fragmented contracting, architects draw concepts without live procurement validation, leading to contractor change orders, mismatched tolerances, and 15–25% cost escalation mid-project. As an integrated turnkey commercial interior company, our design studio and commercial estimators lock an itemized Bill of Quantities (BOQ) and material sample board before site mobilization begins.',
      },
      {
        heading: 'Four-stage bare-shell to handover execution workflow',
        body: 'Stage 1 (Brief, Space Plan & Locked BOQ): Site audit, test-fit layouts, 3D visuals, and fixed milestone pricing. Stage 2 (GFC Drawings & Approvals): Coordinated architectural, electrical, HVAC, fire-safety, and landlord/mall submittals. Stage 3 (Parallel Site Build & Factory Production): Civil, partitions, ceilings, and MEP run on-site while reception desks, workstations, display units, and paneling are CNC-fabricated in Indore. Stage 4 (Installation, Testing & Handover): Modular assembly, MEP commissioning, 100-point snag audit, and as-built handover dossier.',
      },
      {
        heading: 'Single-contract turnkey vs multi-vendor contracting',
        body: 'Managing 6–8 independent vendors forces founders and facility heads into daily site firefighting. With Brand Kettle as your turnkey interior contractor in India, you receive weekly photo/video milestone reports, certified material batch checks, factory-direct joinery pricing without middleman markups, and a single warranty covering civil finishes, MEP systems, and custom furniture.',
      },
    ],
    scopeOfWork: [
      { no: '01', title: 'Architectural Design, 3D & Locked BOQ', desc: 'Test-fit layouts, photorealistic renders, GFC working drawings, and transparent line-item budgeting.' },
      { no: '02', title: 'Bare-Shell Civil & Partition Works', desc: 'Demolition, floor screeding, commercial tiling/carpets, acoustic drywalls, glass glazing, and ceiling systems.' },
      { no: '03', title: 'Integrated MEP, HVAC & Fire Safety', desc: 'Electrical load balancing, UPS circuits, structured IT cabling, VRF/chilled-water HVAC ducting, and NBC-compliant fire sprinklers.' },
      { no: '04', title: 'In-House CNC Factory Joinery & FF&E', desc: 'Prefabricated architectural millwork, reception desks, workstations, executive suites, and custom retail fixtures.' },
      { no: '05', title: 'Commissioning & Snag-Free Handover', desc: 'Multi-stage quality audits, lux/airflow/electrical testing certifications, as-built drawings, and documented move-in readiness.' },
    ],
    businessBenefits: [
      { title: 'Single Point of Accountability', desc: 'Eliminate finger-pointing between architects, civil contractors, MEP teams, and furniture suppliers.' },
      { title: 'Locked Timelines & Fixed Milestones', desc: 'Contractual handover schedules backed by concurrent factory prefabrication and weekly Gantt tracking.' },
      { title: 'Factory-Direct Cost Efficiency', desc: 'In-house CNC manufacturing in Indore removes third-party joinery markups while guaranteeing ±0.5 mm precision.' },
      { title: 'Pan-India & Madhya Pradesh Delivery', desc: 'Direct deployment across Indore, Bhopal, Ujjain, Mumbai, Delhi NCR, Gurugram, Hyderabad, Bengaluru, and Pune.' },
    ],
    faqs: [
      { q: 'What does a turnkey interior contractor in India include in one contract?', a: 'A turnkey interior contractor manages every phase from empty bare-shell handover to operational readiness: space planning, 3D visualization, civil works, electrical, HVAC, fire safety, lighting, flooring, custom furniture manufacturing, installation, and final snag clearance.' },
      { q: 'How does turnkey interior design and execution save cost and time?', a: 'Because design, BOQ estimation, MEP coordination, and in-house factory joinery happen under one roof, fabrication runs concurrently with site civil works — cutting project duration by 30–40% and avoiding vendor-to-vendor markups and rework.' },
      { q: 'What is the typical timeline for a turnkey commercial interior project?', a: 'Projects of 2,000–4,000 sq ft typically complete in 25–40 days (such as our 27-day PNG Jewellers handover), while 10,000–25,000 sq ft corporate or hospitality fit-outs take 45–75 days.' },
      { q: 'Do you execute turnkey commercial projects outside Madhya Pradesh?', a: 'Yes. While our headquarters and CNC joinery factory are in Indore (enabling rapid execution across Indore, Bhopal, and Ujjain), we deliver turnkey projects across Mumbai, Delhi NCR, Bengaluru, Hyderabad, Pune, and Bareilly.' },
      { q: 'How is billing structured for a turnkey commercial interior company?', a: 'Billing is tied transparently to verified physical milestones (mobilization, civil/MEP completion, factory dispatch, installation, and final snag-free handover) against an approved itemized BOQ.' },
    ],
    relatedProjects: [
      { name: 'PNG Jewellers (27-Day Turnkey)', slug: 'png', category: 'Jewellery Showroom', image: '/imgs/commercial/png1.jpg' },
      { name: 'Ramada Encore Hotel', slug: 'ramada-encore-bareilly', category: 'Hospitality', image: '/imgs/commercial/ramada-encore-bareilly-hotel.jpg' },
    ],
    relatedLinks: [
      { href: '/commercial-fit-outs', label: 'Commercial fit-outs India' },
      { href: '/locations/indore', label: 'Turnkey contractor in Indore' },
      { href: '/locations/turnkey-interior-contractor-bhopal', label: 'Turnkey contractor in Bhopal' },
      { href: '/resources/turnkey-fit-out-process-guide', label: 'Turnkey fit-out process guide' },
      { href: '/resources/fit-out-cost-calculator', label: 'Fit-out cost calculator' },
    ],
  },
  {
    slug: 'office-interior-design',
    name: 'Office Interior Design & Space Planning',
    h1: 'Office Interior Design & Corporate Space Planning Company',
    eyebrow: 'Corporate Workplace Design Company',
    title: 'Office Interior Design Company | Office Space Planning & Workplace Design',
    description:
      'Brand Kettle BuildSpaces is a specialized office interior design company, office space planning company, and corporate workplace design company engineering ergonomic, acoustic, brand-aligned offices across India.',
    keywords: [
      'Office interior design company',
      'Office space planning company',
      'Corporate workplace design company',
      'Corporate office interior design India',
    ],
    heroImage: '/imgs/commercial/nanokirti-office-1.jpg',
    keyMetrics: [
      { label: 'Space Efficiency', value: '60–85 sq ft / Seat Optimized' },
      { label: 'Acoustic Target', value: 'STC 45+ Boardrooms' },
      { label: 'Design Visualization', value: 'Full 3D & Material Boards' },
      { label: 'Design-to-Build', value: 'Seamless Turnkey Execution' },
    ],
    overview: [
      'As an architectural office interior design company and office space planning company, Brand Kettle designs workplaces that directly improve team productivity, acoustic clarity, and real estate ROI. Before selecting a single finish, our workplace strategists audit departmental workflows, collaboration ratios, hybrid attendance patterns, and 3-year headcount projections.',
      'Operating as both a corporate workplace design company and a turnkey contractor means every creative detail we draw — from acoustic wood-slat ceilings to executive boardroom glass partitions and custom workstations — is engineered for real-world buildability, budget discipline, and rapid execution.',
    ],
    detailedGuide: [
      {
        heading: 'Data-driven office space planning that recovers 15–20% usable floor area',
        body: 'Poor floor layouts waste expensive leased square footage on oversized corridors, dead corners, and underutilized cabins. As an experienced office space planning company, we run multi-option test-fits optimizing circulation loops, workstation module grids (1200mm–1500mm benching), huddle-room ratios (1 meeting seat per 4–6 staff), acoustic phone booths, server/UPS rooms, and breakout pantries.',
      },
      {
        heading: 'Acoustic engineering, ergonomic lighting & indoor air quality',
        body: 'Open-plan offices fail when noise travel and harsh glare cause cognitive fatigue. Our corporate workplace design company specifies layered acoustic control (double-glazed partitions with drop seals, ceiling baffles, carpet tiles, and PET wall panels), 350–500 lux UGR < 19 glare-free workstation lighting, circadian-friendly warmer lounge zones, and fresh-air HVAC circulation.',
      },
      {
        heading: 'Expressing corporate brand identity through tactile materials',
        body: 'Your reception lounge, client boardroom, and collaboration zones communicate brand credibility within seconds of arrival. We translate corporate brand palettes into architectural timber veneers, fluted glass, matte stone, brushed bronze trims, biophilic planter walls, and bespoke signage fabricated in our own joinery workshop.',
      },
    ],
    scopeOfWork: [
      { no: '01', title: 'Workplace Strategy & Headcount Test-Fits', desc: 'Departmental adjacency mapping, circulation optimization, and future growth capacity planning before lease sign-off.' },
      { no: '02', title: 'Concept Design & 3D Photorealistic Renders', desc: 'Full spatial walkthroughs, lighting simulations, and curated tactile material boards for stakeholder approval.' },
      { no: '03', title: 'Acoustic, Lighting & Biophilic Zoning', desc: 'Strategic placement of quiet focus zones, STC 45+ meeting rooms, phone booths, daylighting, and ergonomic seating.' },
      { no: '04', title: 'GFC Working Drawings & MEP Integration', desc: 'Coordinated ceiling, HVAC diffuser, power/data point, AV conferencing, and custom millwork shop drawings.' },
    ],
    businessBenefits: [
      { title: 'Higher Space Yield per Sq Ft', desc: 'Recover up to 20% more functional seats and meeting rooms within the same leased commercial footprint.' },
      { title: 'Measurable Productivity & Comfort', desc: 'Balanced acoustics, glare-free lighting, and ergonomic furniture reduce fatigue and support hybrid collaboration.' },
      { title: 'Buildable, Budget-Validated Designs', desc: 'Because our designers work alongside our in-house engineers and factory, drawings match real BOQ budgets with zero surprises.' },
    ],
    faqs: [
      { q: 'How does an office space planning company calculate space per employee?', a: 'Modern corporate workplaces typically allocate 60 to 85 sq ft per employee (or 50–65 sq ft in agile/co-working layouts), accounting for workstations, circulation aisles, meeting rooms, phone booths, reception, server room, and cafeteria.' },
      { q: 'Can you help evaluate a commercial property before we sign the lease?', a: 'Yes. We provide pre-lease test-fit layouts and bare-shell MEP/HVAC feasibility checks so you know exact seating capacity and fit-out cost before committing to rent.' },
      { q: 'Do you only provide office interior design drawings, or also execute the build?', a: 'While our core strength is end-to-end turnkey design and build, we deliver complete architectural design, 3D visualization, space planning, BOQ preparation, and full turnkey execution under one roof.' },
      { q: 'How do you handle video conferencing and acoustic privacy in open offices?', a: 'We combine double-glazed partitions with acoustic perimeter seals, sound-absorbing wall paneling, ceiling baffles, and isolated 1–2 person acoustic phone pods placed strategically away from high-traffic walkways.' },
      { q: 'Which cities do you serve as a corporate workplace design company?', a: 'We design and execute corporate offices across Indore, Bhopal, Ujjain, Mumbai, Delhi NCR, Gurugram, Bengaluru, Hyderabad, and Pune.' },
    ],
    relatedProjects: [
      { name: 'Nanokirti Pvt Corporate HQ', slug: 'nanokirti-pvt', category: 'Corporate Office', image: '/imgs/commercial/nanokirti-office-1.jpg' },
      { name: '&Work Co-Working Campus', slug: 'and-work-faridabad', category: 'Workspace Interior', image: '/imgs/commercial/and-work-faridabad-coworking.jpg' },
    ],
    relatedLinks: [
      { href: '/services/corporate-office-fit-outs', label: 'Corporate office fit-outs' },
      { href: '/locations/office-interior-contractor-indore', label: 'Office interior contractor in Indore' },
      { href: '/resources/office-interior-planning-checklist', label: 'Office interior planning checklist' },
      { href: '/industries/corporate-offices', label: 'Corporate office industry guide' },
    ],
  },
  {
    slug: 'commercial-design-and-build',
    name: 'Commercial Design & Build Services',
    h1: 'Commercial Design & Build General Contractors in India',
    eyebrow: 'Integrated Design-Build Delivery',
    title: 'Commercial Design & Build General Contractors in India',
    description:
      'Integrated architecture and construction engineering under one team. Faster approvals, zero handoff gaps, and streamlined commercial execution across India.',
    heroImage: '/imgs/commercial/experties1.jpeg',
    scopeOfWork: [
      { no: '01', title: 'Concept to Detailed Engineering Drawings', desc: 'Architectural, civil, electrical, plumbing, and structural CAD packages.' },
      { no: '02', title: 'Procurement & Factory Production', desc: 'Direct raw material sourcing and prefabrication in our proprietary facility.' },
      { no: '03', title: 'On-Site General Contracting', desc: 'Full-time site engineers ensuring construction safety and milestone compliance.' },
    ],
    businessBenefits: [
      { title: '30–40% Faster Delivery', desc: 'Design and construction phases overlap rather than running sequentially.' },
      { title: 'Value Engineering', desc: 'Cost optimization built into design drawings before site execution begins.' },
    ],
    faqs: [
      { q: 'How does Design & Build differ from traditional Design-Bid-Build?', a: 'In traditional models, an architect designs and multiple contractors bid, creating disputes when construction begins. Design & Build unites designers and builders under one roof for complete accountability.' },
    ],
    relatedProjects: [
      { name: 'Taksha Spaces', slug: 'taksha-hyderabad', category: 'Commercial Spaces', image: '/imgs/commercial/taksha-hyderabad-cover.webp' },
    ],
  },
  {
    slug: 'corporate-office-fit-outs',
    name: 'Corporate Office Fit-Outs',
    h1: 'Corporate Office Fit-Out Contractor & Turnkey Office Interiors',
    eyebrow: 'Office Interior Fit-Out Company',
    title: 'Corporate Office Fit-Out Contractor | Turnkey Office Interior Company India',
    description:
      'Brand Kettle BuildSpaces is a corporate office fit-out contractor, office interior fit-out company, and turnkey office interior contractor delivering bare-shell to handover corporate headquarters, IT offices, and flexible workspaces across India.',
    keywords: [
      'Corporate office fit-out contractor',
      'Office interior fit-out company',
      'Turnkey office interior contractor',
      'Corporate office interior fit-out India',
    ],
    heroImage: '/imgs/commercial/nanokirti-office-1.jpg',
    keyMetrics: [
      { label: 'Typical Timeline', value: '40–65 Days (5k–15k sq ft)' },
      { label: 'Budget Range', value: '₹1,800 – ₹4,500+ / sq ft' },
      { label: 'Furniture Factory', value: 'In-House Modular Benching' },
      { label: 'Project Proof', value: 'Nanokirti (12k) · &Work (15k)' },
    ],
    overview: [
      'Brand Kettle BuildSpaces operates as a specialized corporate office fit-out contractor and turnkey office interior contractor for growing technology enterprises, financial services firms, corporate headquarters, and co-working operators across India. We take raw bare-shell or warm-shell commercial floor plates and deliver fully engineered, acoustically calibrated, IT-ready workplaces on guaranteed handover schedules.',
      'As an end-to-end office interior fit-out company with our own CNC joinery and modular workstation factory in Indore, we eliminate the biggest bottleneck in corporate builds: waiting weeks for third-party furniture and millwork. Every desk, conference table, executive cabin credenza, and reception desk is manufactured concurrently with site civil and MEP works.',
    ],
    detailedGuide: [
      {
        heading: 'Complete bare-shell to move-in corporate office build scope',
        body: 'Our turnkey office interior contractor teams handle floor leveling, modular carpet tiles and stone reception flooring, full-height double-glazed acoustic cabin partitions, open-plenum or mineral-fiber acoustic ceilings, dual-source electrical DBs with raw + UPS power drops to every seat, server room precision cooling, VRF/ducted HVAC balancing, fire sprinklers, access control, AV boardrooms, and pantry/cafeteria plumbing.',
      },
      {
        heading: 'Modular workstation systems & executive millwork made in-house',
        body: 'Because we manufacture our own commercial office furniture, we supply heavy-duty linear and cluster workstation benching with integrated wire raceways, acoustic desk screens, storage pedestals, executive director suites, boardroom tables with pop-up power/HDMI boxes, and breakout lounge seating at direct factory pricing — engineered to scale smoothly as your team grows.',
      },
      {
        heading: 'IT Park & Grade-A commercial tower compliance across India',
        body: 'From Crystal IT Park and Super Corridor in Indore to MP Nagar in Bhopal, DLF Cyber City in Gurugram, Hinjawadi in Pune, Whitefield in Bengaluru, and BKC in Mumbai, our engineers manage landlord fit-out manuals, fire NOC documentation, work permits, CAR insurance, and silent after-hours construction without interrupting neighboring tenants.',
      },
    ],
    scopeOfWork: [
      { no: '01', title: 'Civil Works, Glazing & Acoustic Partitions', desc: 'Flooring, demountable single/double-glazed aluminum partitions with drop seals, and acoustic ceiling systems.' },
      { no: '02', title: 'Electrical, UPS, IT Cabling & Server Rooms', desc: 'Dedicated workstation raw/UPS power, structured CAT6A/fiber cabling, server racks, and biometric access control.' },
      { no: '03', title: 'HVAC Airflow & Fire-Safety Compliance', desc: 'Heat-load calculated VRF/chilled-water ducting, fresh air intake, fire sprinklers, and smoke-detector interfacing.' },
      { no: '04', title: 'Workstation Benching & Executive Suites', desc: 'In-house manufactured cable-managed modular desks, executive cabins, acoustic boardrooms, and AV conference suites.' },
      { no: '05', title: 'Reception, Cafeteria & Townhall Zones', desc: 'Branded arrival lounges, pantry millwork, collaborative breakout seating, and acoustic phone booths.' },
    ],
    businessBenefits: [
      { title: 'Faster Move-In, Lower Rent Burn', desc: 'Parallel Indore factory prefabrication shaves 3–5 weeks off traditional corporate office construction schedules.' },
      { title: 'Built for Talent & Productivity', desc: 'Acoustic privacy, glare-free lighting, and ergonomic furniture elevate daily team performance and client impressions.' },
      { title: 'Scalable Modular Infrastructure', desc: 'Reconfigurable benching, modular glass partitions, and clean MEP routing adapt effortlessly as headcount grows.' },
      { title: 'Zero Vendor Coordination Headaches', desc: 'One turnkey office interior contractor manages architecture, BOQ, civil, MEP, joinery, and snag handover.' },
    ],
    faqs: [
      { q: 'What is the cost per sq ft for a corporate office fit-out contractor in India?', a: 'Standard functional corporate fit-outs typically range from ₹1,800 to ₹2,400/sq ft, executive Grade-A corporate offices range from ₹2,500 to ₹3,800/sq ft, and flagship enterprise boardroom floors start from ₹4,000+/sq ft depending on bare-shell vs warm-shell condition and MEP load.' },
      { q: 'How long does an office interior fit-out company take to deliver a 10,000 sq ft office?', a: 'With parallel factory prefabrication of workstations, doors, and cabinetry, a 5,000–10,000 sq ft turnkey corporate office is typically handed over in 45 to 60 days from drawing sign-off.' },
      { q: 'Can you execute a phased fit-out while our office stays operational?', a: 'Yes. We routinely run zoned, night-shift, and weekend execution phases with dust containment so your staff experience minimal operational disruption.' },
      { q: 'Does a turnkey office interior contractor supply workstations and chairs as well?', a: 'Yes. We manufacture modular workstations, executive desks, conference tables, and reception counters in our own Indore factory and supply BIFMA-certified ergonomic seating as part of the turnkey package.' },
      { q: 'Do you execute corporate office fit-outs in Indore, Bhopal, and Tier-1 IT hubs?', a: 'Yes. We have delivered major corporate and co-working spaces such as Nanokirti Pvt (12,000 sq ft) and &Work Faridabad (15,000 sq ft), and serve Indore, Bhopal, Ujjain, Mumbai, Delhi NCR, Gurugram, Pune, Hyderabad, and Bengaluru.' },
    ],
    relatedProjects: [
      { name: 'Nanokirti Pvt Corporate HQ (12,000 sq ft)', slug: 'nanokirti-pvt', category: 'Corporate Office', image: '/imgs/commercial/nanokirti-office-1.jpg' },
      { name: '&Work Co-Working Campus (15,000 sq ft)', slug: 'and-work-faridabad', category: 'Co-Working Office', image: '/imgs/commercial/and-work-faridabad-coworking.jpg' },
    ],
    relatedLinks: [
      { href: '/services/office-interior-design', label: 'Office interior design & space planning' },
      { href: '/locations/office-interior-contractor-indore', label: 'Office interior contractor in Indore' },
      { href: '/commercial-fit-outs', label: 'Commercial fit-out company in India' },
      { href: '/resources/fit-out-cost-calculator', label: 'Office fit-out cost calculator' },
      { href: '/resources/office-interior-planning-checklist', label: 'Office planning checklist' },
    ],
  },
  {
    slug: 'luxury-retail-fit-outs',
    name: 'Luxury Retail Fit-Outs',
    h1: 'Luxury Retail Store Interior Fit-Out Contractors',
    eyebrow: 'Luxury Brand Flagships',
    title: 'Luxury Retail Store Interior Fit-Out Contractors in India',
    description:
      'Impeccable retail store environments for luxury fashion, footwear, and lifestyle brands adhering to exacting global brand books.',
    heroImage: '/imgs/commercial/gucci.webp',
    scopeOfWork: [
      { no: '01', title: 'Precision Metalwork & Bespoke Glass Fixtures', desc: 'PVD brass, brushed stainless steel, and ultra-clear laminated glass vitrines.' },
      { no: '02', title: 'Museum-Grade Accent Lighting', desc: 'Custom luminaires with tight beam spreads and 98+ CRI rendering.' },
      { no: '03', title: 'Fine Architectural Veneers & Lacquers', desc: 'High-gloss Italian lacquers, fluted wall boiserie, and seamless stone cladding.' },
    ],
    businessBenefits: [
      { title: 'Elevated Perceived Brand Value', desc: 'Flawless finishes command premium luxury product pricing.' },
      { title: 'Global Brand Audits Passed', desc: 'Proven track record passing international luxury brand compliance inspections.' },
    ],
    faqs: [
      { q: 'Which luxury retail brands have you worked with?', a: 'We have executed high-end retail projects for Gucci and leading jewellery retail houses.' },
    ],
    relatedProjects: [
      { name: 'Gucci Luxury Retail', slug: 'gucci', category: 'Luxury Retail', image: '/imgs/commercial/gucci-green.webp' },
    ],
  },
  {
    slug: 'mall-retail-fit-outs',
    name: 'Mall Retail Fit-Outs & Landlord Approvals',
    h1: 'Shopping Mall Retail Store Fit-Out Contractors',
    eyebrow: 'Mall Tenant Delivery Specialists',
    title: 'Shopping Mall Retail Store Fit-Out Contractors in India',
    description:
      'Specialized retail store construction inside premier shopping malls. Strict compliance with night work, hoarding, and tenant delivery guidelines.',
    heroImage: '/imgs/commercial/p080_111.jpg',
    scopeOfWork: [
      { no: '01', title: 'Mall Tenant Delivery Approvals & CAD Submissions', desc: 'Coordinating shopfront elevations, fire sprinkler taps, and structural loads.' },
      { no: '02', title: 'Night-Shift Debris & Material Logistics', desc: 'Operating within 11:00 PM to 7:00 AM freight elevator allocations.' },
      { no: '03', title: 'Fire Alarm & Emergency Lighting Integration', desc: 'Interface with central mall BMS and smoke extraction systems.' },
    ],
    businessBenefits: [
      { title: 'Zero Mall Opening Penalties', desc: 'Never miss mall grand opening deadlines and avoid contractual delay fines.' },
      { title: 'Smooth Handover Audits', desc: 'First-time approval on mall operations safety and hygiene walk-throughs.' },
    ],
    faqs: [
      { q: 'How do you handle mall night-time working restrictions?', a: 'We deploy specialized night-shift crews equipped with low-noise tools and coordinate clean morning site handovers before mall public hours.' },
    ],
    relatedProjects: [
      { name: 'Pret A Manger Select City Walk', slug: 'pret-a-manger-delhi', category: 'Hospitality Retail', image: '/imgs/commercial/p080_111.jpg' },
      { name: 'PNG Jewellers Goregaon', slug: 'png', category: 'Jewellery Showroom', image: '/imgs/commercial/png1.jpg' },
    ],
  },
  {
    slug: 'mep-engineering-consulting',
    name: 'Commercial MEP & HVAC Coordination',
    h1: 'Commercial MEP Engineering & HVAC Fit-Out Contractors',
    eyebrow: 'Technical Building Systems',
    title: 'Commercial MEP Engineering & HVAC Fit-Out Contractors',
    description:
      'Integrated electrical load planning, HVAC airflow ducting, public health engineering, and automated fire protection for commercial spaces.',
    heroImage: '/imgs/commercial/brandkettle2.jpg',
    scopeOfWork: [
      { no: '01', title: 'HVAC Heat-Load & CFM Airflow Calculation', desc: 'Sizing VRF, cassette, and centralized chiller ductwork for uniform cooling.' },
      { no: '02', title: 'Electrical Load Balancing & UPS Backups', desc: 'Dual-source power, phase balancing, and server-room dedicated circuits.' },
      { no: '03', title: 'Life Safety & Sprinkler Hydraulics', desc: 'Compliant with National Building Code (NBC) and local fire brigade NOC norms.' },
    ],
    businessBenefits: [
      { title: 'Energy Efficiency', desc: 'Optimized HVAC layouts lower monthly enterprise electricity bills by up to 25%.' },
      { title: 'Life Safety Assurance', desc: 'Complete protection against electrical fires and code violations.' },
    ],
    faqs: [
      { q: 'Why is MEP coordination critical before civil work begins?', a: 'HVAC ductwork, electrical trays, and plumbing lines occupy the ceiling void. Without 3D clash-detection, conflicts cause massive delays and rework on-site.' },
    ],
    relatedProjects: [
      { name: 'Ramada Encore Hotel', slug: 'ramada-encore-bareilly', category: 'Hospitality', image: '/imgs/commercial/ramada-encore-bareilly-hotel.jpg' },
    ],
  },
  {
    slug: 'commercial-renovation-refurbishment',
    name: 'Commercial Renovation & Refurbishment',
    h1: 'Commercial Interior Renovation & Office Refurbishment Contractor',
    eyebrow: 'Commercial Refurbishment Company',
    title: 'Commercial Interior Renovation Contractor | Office Renovation & Refurbishment Company',
    description:
      'Brand Kettle BuildSpaces is a turnkey commercial interior renovation contractor, office renovation contractor, and commercial refurbishment company modernizing offices, retail stores, showrooms, and hotels across India with minimal downtime.',
    keywords: [
      'Commercial interior renovation contractor',
      'Office renovation contractor',
      'Commercial refurbishment company',
      'Commercial space remodeling India',
    ],
    heroImage: '/imgs/commercial/havana-lounge-bareilly-1.jpg',
    keyMetrics: [
      { label: 'Downtime Control', value: 'Phased / Night-Shift Sprints' },
      { label: 'Energy Upgrade', value: 'Up to 25% Lower Power Bills' },
      { label: 'Asset Reuse', value: 'Smart MEP & Core Salvage' },
      { label: 'Turnaround', value: 'Fast-Track 15–35 Day Sprints' },
    ],
    overview: [
      'Upgrading an existing workplace, flagship showroom, or hospitality property requires specialized engineering judgment that new bare-shell builds rarely demand. As a dedicated commercial interior renovation contractor and commercial refurbishment company, Brand Kettle transforms dated commercial spaces into high-performance modern environments while protecting live building systems, preserving reusable assets, and keeping operational downtime to an absolute minimum.',
      'As an experienced office renovation contractor, we audit existing HVAC capacity, electrical distribution loads, structural slabs, and acoustic weak points first — then prefabricate new workstations, wall cladding, and display counters off-site in our Indore factory so on-site remodeling finishes in rapid, cleanly contained phases.',
    ],
    detailedGuide: [
      {
        heading: 'Zero-disruption phased & after-hours office renovation execution',
        body: 'Most enterprises cannot shut down operations for two months to remodel. Our office renovation contractor teams partition active floor plates into sealed work zones with dust barriers, negative-pressure extraction, low-noise tools, and night/weekend execution shifts — allowing staff to keep working uninterrupted while each wing is handed back freshly refurbished.',
      },
      {
        heading: 'Smart MEP salvage vs critical electrical, HVAC & lighting upgrades',
        body: 'A disciplined commercial refurbishment company never wastes budget tearing out sound infrastructure. We test existing electrical risers, chiller taps, and fire loops to salvage what meets code, while upgrading aging fluorescent grids to glare-free LEDs, replacing leaky ductwork with inverter VRF zones, and re-routing structured IT/UPS circuits for modern hybrid density.',
      },
      {
        heading: 'High-impact aesthetic & acoustic modernization for offices, retail & hospitality',
        body: 'Outdated grid ceilings, dark cubicles, and worn floors depress both employee morale and customer conversion. We modernize commercial interiors with acoustic glass conference suites, open collaborative hubs, fluted architectural veneers, refreshed shopfront glazing, upgraded washrooms/pantries, and contemporary lighting that boosts lease value and brand equity immediately.',
      },
    ],
    scopeOfWork: [
      { no: '01', title: 'Technical Strip-Out & Asset Audit', desc: 'Condition assessment of existing MEP/fire systems, selective non-destructive demolition, and certified debris disposal.' },
      { no: '02', title: 'Layout Reconfiguration & Acoustic Upgrades', desc: 'Converting outdated cabins into agile collaborative layouts, double-glazed boardrooms, and quiet focus pods.' },
      { no: '03', title: 'Electrical, Inverter HVAC & LED Retrofits', desc: 'Re-balancing electrical loads, modernizing inverter VRF air conditioning, and installing energy-saving LED illumination.' },
      { no: '04', title: 'Ceiling, Flooring & Millwork Renewal', desc: 'Replacing worn carpets/tiles and dated grids with acoustic ceilings, vinyl/stone floors, and factory-built reception/workstation joinery.' },
      { no: '05', title: 'Façade, Shopfront & Washroom Modernization', desc: 'Refreshing glass shopfronts, signage portals, executive restrooms, and breakout pantries to Grade-A standards.' },
    ],
    businessBenefits: [
      { title: 'Minimal Business Downtime', desc: 'Off-site factory fabrication plus phased night/weekend sprints keep your office or retail store trading smoothly.' },
      { title: '15–30% Savings via Smart Asset Reuse', desc: 'Engineering audits preserve compliant core infrastructure so capital goes straight into high-impact upgrades.' },
      { title: 'Lower Monthly Operating Costs', desc: 'Modern LED lighting, occupancy sensors, and balanced VRF HVAC systems cut recurring utility bills.' },
      { title: 'Higher Property & Brand Value', desc: 'Revitalized commercial spaces attract stronger retail footfall, corporate talent, and Grade-A rental yields.' },
    ],
    faqs: [
      { q: 'What does a commercial interior renovation contractor handle during a remodel?', a: 'We manage site audits, strip-out and debris removal, layout redesign, acoustic partitions, ceilings, flooring, electrical/HVAC/fire-safety upgrades, custom furniture replacement, painting, and final testing under one turnkey contract.' },
      { q: 'Can an office renovation contractor remodel our workspace while employees remain on-site?', a: 'Yes. We execute zoned phased renovations and night/weekend sprints with dust containment and low-noise equipment, or fast-track 20–30 day sprints while teams work remotely.' },
      { q: 'How much does commercial refurbishment cost compared to a bare-shell fit-out?', a: 'Commercial refurbishment often costs 20–35% less than a bare-shell fit-out when existing HVAC chillers, fire mains, or flooring substrates can be retained — typically ranging from ₹1,100 to ₹2,800 per sq ft depending on scope.' },
      { q: 'Can you renovate a retail showroom or jewellery store rapidly before festive season?', a: 'Yes. Because we prefabricate display counters, wall paneling, and lighting fixtures in our Indore factory before closing the store, on-site showroom refurbishment can be completed in as little as 12–21 days.' },
      { q: 'Which cities do you serve as a commercial refurbishment company?', a: 'We undertake office, retail, institutional, and hospitality renovations across Indore, Bhopal, Ujjain, Mumbai, Delhi NCR, Gurugram, Hyderabad, Bengaluru, Pune, and Bareilly.' },
    ],
    relatedProjects: [
      { name: 'Havana Lounge Rooftop', slug: 'havana-lounge-bareilly', category: 'Hospitality Lounge', image: '/imgs/commercial/havana-lounge-bareilly-1.jpg' },
      { name: 'Nanokirti Pvt Corporate HQ', slug: 'nanokirti-pvt', category: 'Corporate Office', image: '/imgs/commercial/nanokirti-office-1.jpg' },
    ],
    relatedLinks: [
      { href: '/services/corporate-office-fit-outs', label: 'Corporate office fit-outs' },
      { href: '/services/turnkey-interior-solutions', label: 'Turnkey interior solutions' },
      { href: '/commercial-fit-outs', label: 'Commercial fit-outs India' },
      { href: '/locations/indore', label: 'Commercial contractor in Indore' },
      { href: '/locations/bhopal', label: 'Commercial contractor in Bhopal' },
    ],
  },
  {
    slug: 'interior-project-management',
    name: 'Interior Project Management & Site Audits',
    h1: 'Turnkey Interior Project Management & Quality Audits',
    eyebrow: 'PMC & Quality Assurance',
    title: 'Turnkey Interior Project Management & Quality Audits',
    description:
      'Professional project management consultancy ensuring strict milestone tracking, material verification, BOQ cost control, and zero snag handovers.',
    heroImage: '/imgs/commercial/brandkettle1.jpg',
    scopeOfWork: [
      { no: '01', title: 'Detailed Gantt Chart & Milestone Tracking', desc: 'Daily site progress monitoring against planned critical path timelines.' },
      { no: '02', title: 'Multi-Stage Material Quality Testing', desc: 'Verifying ply grades, laminate thickness, copper wire certifications, and paint finishes.' },
      { no: '03', title: 'Comprehensive Snagging Audit', desc: 'Rectifying minor aesthetic or functional defects prior to formal client handover.' },
    ],
    businessBenefits: [
      { title: 'Predictable Handover Dates', desc: 'Rigorous management prevents deadline creep and project abandonment.' },
      { title: 'Transparent Financials', desc: 'Real-time billing verification against certified physical site milestones.' },
    ],
    faqs: [
      { q: 'How do you report progress during project execution?', a: 'We provide weekly photo/video progress reports, milestone percentage updates, and 24/7 access to your assigned Project Director.' },
    ],
    relatedProjects: [
      { name: 'PNG Jewellers 27-Day Handover', slug: 'png', category: 'Jewellery Showroom', image: '/imgs/commercial/png1.jpg' },
    ],
  },
];

export function getServiceDetail(slug: string): ServiceDetail | undefined {
  return SERVICES_DATA.find((s) => s.slug === slug);
}
