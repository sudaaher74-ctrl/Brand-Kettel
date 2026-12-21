/**
 * Homepage FAQ copy.
 *
 * Single source of truth: RonnFAQ renders these and the homepage emits them as
 * FAQPage JSON-LD. Keeping one array means the visible answers and the markup
 * can never drift apart — Google treats a mismatch as a structured-data
 * violation.
 */
export type Faq = { q: string; a: string };

export const HOME_FAQS: Faq[] = [
  {
    q: 'What does Brand Kettle deliver as a commercial fit-out company in India?',
    a: 'Brand Kettle BuildSpaces is a turnkey commercial interior contractor in India delivering corporate office fit-outs, office interior design and space planning, retail store fit-outs, jewellery showrooms, commercial renovations, and custom commercial & institutional library furniture from bare-shell civil works and MEP to final handover.',
  },
  {
    q: 'Do you manage design, manufacturing, and site execution in-house?',
    a: 'Yes. We provide single-point turnkey interior design and execution: our in-house architects, project engineers, and Indore CNC joinery & commercial furniture factory handle drawings, MEP coordination, bespoke millwork fabrication, and on-site installation under one fixed-milestone contract.',
  },
  {
    q: 'How do you deliver fast-track commercial projects like PNG Jewellers in 27 days?',
    a: 'Fast-track execution relies on parallel processing: while on-site civil works and MEP rough-ins are underway, all custom display counters, workstations, and architectural joinery are prefabricated concurrently at our Indore manufacturing facility so site installation finishes in days.',
  },
  {
    q: 'Do you serve Indore, Bhopal, Ujjain, and other Indian cities?',
    a: 'Yes. Headquartered in Vijay Nagar, Indore with our direct CNC manufacturing base, we execute commercial, office, retail, and turnkey interior projects across Indore, Bhopal, and Ujjain in Madhya Pradesh, as well as Mumbai, Delhi NCR, Gurugram, Hyderabad, Bengaluru, Pune, and Bareilly nationwide.',
  },
  {
    q: 'Can you fabricate custom commercial joinery and institutional library furniture?',
    a: 'Yes. As a commercial furniture manufacturer and custom library furniture company, we fabricate bespoke retail fixtures (for brands including Gucci, PNG Jewellers, and Giva), modular office workstations, reception desks, library shelving, study carrels, and heavy-duty institutional furniture.',
  },
];
