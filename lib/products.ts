/**
 * The single source of truth for what SupraCloud has built and is building.
 * Every statement here is taken from the product's own repository. Do not add
 * a claim (a customer, a figure, a certification) that the repository does
 * not record.
 */

export type ProductStatus = "live" | "in-development";

export type Product = {
  slug: "matchr" | "ira" | "ira-care";
  name: string;
  tagline: string;
  status: ProductStatus;
  statusLabel: string;
  color: string;
  summary: string;
  /** What the product does, in plain words. */
  features: { title: string; body: string }[];
  /** Where it honestly stands today. */
  stage: string[];
  /** What it does not do yet, or will not do. */
  notYet: string[];
  stack: string[];
  link?: { label: string; href: string };
};

export const PRODUCTS: Product[] = [
  {
    slug: "matchr",
    name: "Matchr",
    tagline: "An AI career assistant for job seekers.",
    status: "live",
    statusLabel: "Live",
    color: "#00F5FF",
    summary:
      "Matchr helps people apply for jobs with less guesswork. Upload a CV, and Matchr scores it against a job description the way an applicant-tracking system would, tailors it to the role, drafts a cover letter, and keeps every application in one tracker.",
    features: [
      { title: "ATS score", body: "Checks a CV against a job description and shows what an applicant-tracking system is likely to miss." },
      { title: "CV tailoring", body: "Rewrites a CV for a specific role, and lets the user re-score and download the result." },
      { title: "Cover letters", body: "Drafts a cover letter from the CV and the job, for the user to edit." },
      { title: "Jobs and tracker", body: "Job search and a board that follows each application from applied to offer." },
    ],
    stage: [
      "Built and running in production at matchr.info.",
      "Our first shipped product.",
    ],
    notYet: [],
    stack: ["Next.js", "Supabase", "Google Gemini", "Vercel"],
    link: { label: "Visit matchr.info", href: "https://www.matchr.info" },
  },
  {
    slug: "ira",
    name: "IRA",
    tagline: "A private AI assistant that runs on your own machine.",
    status: "in-development",
    statusLabel: "In development",
    color: "#8B5CF6",
    summary:
      "IRA is a private-first AI assistant. It runs local models by default, routes each request to the right model for the job, keeps its memory in your own database, and asks before anything leaves the machine. Chat, memory and reasoning live on your hardware, with no subscription and no cloud vendor required.",
    features: [
      { title: "Local first", body: "Models run locally through Ollama by default. Web search and outside services are off until the owner turns them on." },
      { title: "Memory you own", body: "IRA remembers what you tell it, and the memory is stored in your own database." },
      { title: "Asks before it acts", body: "Actions that matter wait for the owner's approval, and each one is written to a ledger." },
      { title: "Routing", body: "Each request goes to the agent and model best suited to it." },
    ],
    stage: [
      "Not yet released. It installs from one script on Linux and is shown from recorded demonstrations.",
      "In our own tests it answered 563 of 583 unseen questions correctly and refused 100 of 100 security test prompts.",
      "The cloud companion is built and tested but not launched.",
    ],
    notYet: [
      "Spoken replies, the wake word and image understanding are not yet available.",
      "The macOS and Windows installers have not yet been run on real hardware.",
      "Follow-up and document answers are slower than our target on computers without a graphics card.",
    ],
    stack: ["Python", "FastAPI", "LangGraph", "Ollama", "PostgreSQL"],
  },
  {
    slug: "ira-care",
    name: "IRA CARE",
    tagline: "A companion for older people who live on their own.",
    status: "in-development",
    statusLabel: "In development",
    color: "#10B981",
    summary:
      "IRA CARE puts IRA on a watch worn all day. It starts short, warm conversations by itself (meals, medication, mood, plans), notices when the person does not answer or does not move, and makes sure a real person is told and goes to check. Family use a phone app; carers and care organisations use a web dashboard.",
    features: [
      { title: "Check-ins", body: "Short spoken questions through the day. A missed check-in leads to a check of the watch's own sensors." },
      { title: "Help button", body: "Asks “Do you need help?” and sends an alert if nobody answers, then shows who is on the way." },
      { title: "Falls and inactivity", body: "Follows up on a possible fall or a long time without movement, and escalates to real people." },
      { title: "Privacy by consent", body: "Conversations stay private unless the person agrees to share them, and every access is logged." },
    ],
    stage: [
      "Built and tested in software: every part has automated tests that run on every change.",
      "A 47-point safety and risk audit has been carried through to the code.",
      "Not yet tried on a real watch, and not yet hosted.",
    ],
    notYet: [
      "IRA CARE is not a medical device. It does not diagnose, does not give medical advice and is not clinically validated.",
      "Not yet tested with a real text-message, phone-call or payment provider.",
    ],
    stack: ["Wear OS", "Android and iOS", "Next.js", "Python", "PostgreSQL"],
  },
];

export function getProduct(slug: Product["slug"]): Product {
  const p = PRODUCTS.find((x) => x.slug === slug);
  if (!p) throw new Error(`Unknown product: ${slug}`);
  return p;
}

export const TEAM = [
  {
    initials: "SP",
    name: "Sravani Perni",
    role: "Founder & CEO",
    color: "#00F5FF",
    focus: [
      "Safety and risk audit, and the safety report",
      "Consent before monitoring and two-step sign-in",
      "Tamper-evident access log and incident reports",
      "Release safety and the safety gate",
    ],
    profile: "https://github.com/sravaniperni",
  },
  {
    initials: "PK",
    name: "Praveen Kumar Kamineti",
    role: "Technical Lead",
    color: "#8B5CF6",
    focus: [
      "Product and platform architecture",
      "Watch, phone and dashboard apps",
      "Conversation and fall-detection models",
      "OS layer and hardware prototypes",
    ],
    profile: "https://github.com/Praveenkumar101508",
  },
  {
    initials: "UD",
    name: "Uday Kumar Dandaveni",
    role: "Technical Lead",
    color: "#10B981",
    focus: [
      "Safety engine and independent watchdog",
      "Fall follow-up, inactivity and escalation",
      "Medication schedule and distress detection",
      "Model health and end-to-end journeys",
    ],
    profile: "https://github.com/UdayKumar08",
  },
] as const;

/** Plain-text facts for the Nova assistant, built from the data above. */
export function productFactsForAssistant(): string {
  const products = PRODUCTS.map((p) =>
    [
      `${p.name} (${p.statusLabel}): ${p.tagline}`,
      p.summary,
      `Features: ${p.features.map((f) => `${f.title}: ${f.body}`).join(" ")}`,
      `Where it stands: ${p.stage.join(" ")}`,
      p.notYet.length ? `Not yet, or not at all: ${p.notYet.join(" ")}` : "",
      p.link ? `Link: ${p.link.href}` : "",
    ].filter(Boolean).join("\n")
  ).join("\n\n");
  const team = TEAM.map((m) => `${m.name}, ${m.role}`).join("; ");
  return `${products}\n\nTEAM: ${team}.`;
}

/**
 * Company details, from the Certificate of Incorporation issued by Companies
 * House on 2 December 2026.
 */
export const COMPANY = {
  legalName: "SupraCloud Limited",
  number: "17614068",
  jurisdiction: "England and Wales",
  incorporated: "2026-12-02",
} as const;

export const COMPANY_LINE = `${COMPANY.legalName}, registered in ${COMPANY.jurisdiction}, company number ${COMPANY.number}`;
