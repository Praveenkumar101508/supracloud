/**
 * Every fact the website states about SupraCloud lives here, so it can be
 * checked in one place. Nothing goes in this file unless it is true and can be
 * shown: no customers, user numbers, partners, quotes, awards or certifications.
 */

export const COMPANY = {
  name: "SupraCloud",
  legalName: "SupraCloud Limited",
  type: "a private company limited by shares",
  jurisdiction: "England and Wales",
  number: "17614068",
  incorporated: "2026-12-02",
  incorporatedText: "2 December 2026",
  address: {
    street: "68 Creighton Avenue",
    locality: "Upton Park",
    city: "London",
    postcode: "E6 3DS",
    country: "GB",
  },
  email: "rk@supracloud.co.uk",
  whatsapp: { display: "+44 7776 456694", link: "https://wa.me/447776456694" },
  linkedin: "https://www.linkedin.com/company/15003181/",
} as const;

export const ADDRESS_LINE = `${COMPANY.address.street}, ${COMPANY.address.locality}, ${COMPANY.address.city} ${COMPANY.address.postcode}`;

/** The statement UK company law requires on a company website. */
export const LEGAL_LINE = `${COMPANY.legalName}. Registered in ${COMPANY.jurisdiction}, company number ${COMPANY.number}. Registered office: ${ADDRESS_LINE}`;

export const TITLE = "SupraCloud | Private, safety-first AI for care";
export const DESCRIPTION =
  "We build private, safety-first AI for people and organisations whose data must not leave their control, starting with care for older people.";

export type Product = {
  id: string;
  name: string;
  /** Shown as a badge only when set. Only a product that is live gets one. */
  status?: string;
  summary: string;
  points: string[];
  link?: { href: string; label: string };
};

export const PRODUCTS: Product[] = [
  {
    id: "ira-care",
    name: "IRA CARE",
    summary:
      "A check-in companion watch for older people living alone or in care homes.",
    points: [
      "The watch checks in every 15 to 20 minutes and asks “Are you OK?” before raising any alert.",
      "It detects possible falls and escalates to family, then carers, then the care organisation.",
      "Family use a phone app; carers use a dashboard.",
      "Its AI runs on self-hosted open models, with no outside AI service. Conversation words are kept only with consent.",
      "200 of 208 simulated falls detected in lab testing (UMAFall dataset).",
      "Watch app, phone app, carer dashboard and server. It is not a medical device.",
    ],
    link: { href: "https://myiracare.co.uk", label: "Visit myiracare.co.uk" },
  },
  {
    id: "ira",
    name: "IRA",
    summary:
      "SupraCloud’s private AI assistant and agent platform for regulated sectors, where data stays inside the client’s own systems.",
    points: [
      "Built for regulated sectors such as health and care, law and finance.",
      "Runs inside the organisation’s own infrastructure, so its data never leaves.",
    ],
  },
  {
    id: "matchr",
    name: "Matchr",
    status: "Live",
    summary:
      "An AI career assistant that tailors CVs and cover letters to a job description.",
    points: [
      "Scores how well a CV matches a job’s keywords.",
      "Helps with interview preparation and searches for jobs.",
      "Powered by Google Gemini.",
    ],
    link: { href: "https://matchr.info", label: "Visit matchr.info" },
  },
];

export type Founder = {
  name: string;
  initials: string;
  title: string;
  bio: string;
  linkedin: string;
};

export const TEAM_INTRO = "Founded by three engineers building private, trustworthy AI in the UK.";

export const FOUNDERS: Founder[] = [
  {
    name: "Venkata Sravani Perni",
    initials: "VSP",
    title: "Co-Founder & CEO",
    bio: "Originated SupraCloud’s product ideas, including IRA CARE, IRA and Matchr. Leads company strategy, product direction, financial planning, and investor and partner relationships.",
    linkedin: "https://www.linkedin.com/in/sperni1508/",
  },
  {
    name: "Praveen Kumar Kamineti",
    initials: "PKK",
    title: "Co-Founder & CTO",
    bio: "Leads engineering, platform architecture and secure deployment for SupraCloud’s products, including IRA CARE, IRA and Matchr.",
    linkedin: "https://www.linkedin.com/in/praveen102415",
  },
  {
    name: "Uday Kumar Dandaveni",
    initials: "UKD",
    title: "Co-Founder, CFO & Head of AI",
    bio: "Leads finance and AI engineering, including emergency detection, AI safety testing and the wearable app for IRA CARE.",
    linkedin: "https://www.linkedin.com/in/uday-ai-engineer",
  },
];

export const PRINCIPLES = [
  {
    title: "Privacy first",
    text: "Data stays under the owner’s control.",
  },
  {
    title: "Safety first",
    text: "We ask before alerting, and people oversee the decisions that matter.",
  },
  {
    title: "Honest about what is tested",
    text: "We say what has been tested and how.",
  },
];
