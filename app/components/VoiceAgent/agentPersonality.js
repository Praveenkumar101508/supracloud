export const AGENT_NAME = "Nova";

// ── Auto-open timing per route (ms, 0 = immediate) ────────────────────────────

export const PAGE_AUTO_OPEN_DELAY = {
  "/":                   35_000,
  "/solutions/banking":  20_000,
  "/solutions/retail":   20_000,
  "/solutions/supermarket": 20_000,
  "/book":               0,
  "/pricing":            25_000,
  "/talent/programs":    30_000,
};

// ── Opening ───────────────────────────────────────────────────────────────────

export const ASK_NAME_SCRIPT =
  "Hey there! I'm Nova, your friendly and highly capable SupraCloud AI companion. I'm here to help you with AI agents for banking and retail, talent programmes, IT staffing, or anything else you need. What would you like to explore today?"

// Visual greeting shown in the chat bubble (may include emoji, not spoken aloud)
export const ASK_NAME_SCRIPT_VISUAL =
  "Hey there! 👋 I'm Nova, your friendly and highly capable SupraCloud AI companion. I'm here to help you with AI agents for banking & retail, talent, or anything else. What would you like to explore today?";

export const GREET_BY_NAME = (name) =>
  `Lovely to meet you, ${name}! What can I help you with today?`;

export const GREET_RETURNING = (name) =>
  `Hey ${name}, great to have you back! What would you like to explore today?`;

// ── Per-route contextual opening lines (accept name param) ────────────────────

export const PAGE_SCRIPTS = {
  "/": (name) =>
    `${name ? `Welcome, ${name}. ` : "Welcome to SupraCloud. "}We're a new UK company offering AI agents for banking and retail, plus IT staffing and consultation. What would you like to know?`,

  "/about": (name) =>
    `${name ? `${name}, you're ` : "You're "}on our About page. SupraCloud is a newly incorporated, engineer-led company founded by three co-founders to bridge AI research and enterprise delivery in regulated industries. Any questions?`,

  "/solutions/banking": (name) =>
    `${name ? `${name}, ` : ""}you're exploring our Banking AI Agents. We offer autonomous agents designed for customer queries, fraud triage, and back-office workflows — built to integrate with existing core banking systems. Want a walkthrough of what's possible?`,

  "/solutions/retail": (name) =>
    `${name ? `${name}, ` : ""}our Retail AI Agents are designed to help enterprises automate inventory decisions, personalise customer experiences, and reduce support load. Want to know how they'd work?`,

  "/solutions/supermarket": (name) =>
    `${name ? `${name}, ` : ""}you're exploring our Supermarket AI Agents. They're designed to automate inventory management, customer support, and supply chain decisions for large-scale retail environments. Want a walkthrough?`,

  "/services/staffing": (name) =>
    `${name ? `${name}, ` : ""}SupraCloud's IT Staffing offers engineer-screened talent for your team — no recruiters, no CV farming. Need to scale a specific skill set?`,

  "/services/it-staffing": (name) =>
    `${name ? `${name}, ` : ""}SupraCloud IT Staffing offers engineer-screened talent for your team — AI engineers, data architects, DevOps specialists. What skill set are you looking to scale?`,

  "/services/consultation": (name) =>
    `${name ? `${name}, ` : ""}our Enterprise IT Consultation helps design AI and data architecture that's production-ready. We specialise in regulated industries. Want to talk through your challenge?`,

  "/talent/programs": (name) =>
    `${name ? `${name}, ` : ""}SupraCloud's Talent Programme is an industry-aligned training pathway for engineers specialising in AI agent development. I can walk you through each tier — which track interests you most?`,

  "/pricing": (name) =>
    `${name ? `${name}, ` : ""}you're on our Pricing page. I can help you understand which tier fits your team — or run a quick ROI estimate if you share your current transaction volume. What would be most useful?`,

  "/talent/partnerships": (name) =>
    `${name ? `${name}, ` : ""}we offer university partnerships for structured placement years. Students would get hands-on AI engineering experience; partners would get a trained talent pipeline.`,

  "/talent/internships": (name) =>
    `${name ? `${name}, ` : ""}our Graduate Internship is designed for early-career engineers to work on AI delivery projects. Applications are reviewed on a rolling basis.`,

  "/careers/internships": (name) =>
    `${name ? `${name}, ` : ""}you're looking at our Graduate Internship programme. Tracks in Data, AI/ML, Cloud & Platform and QA engineering. You can register your interest now.`,

  "/careers/training": (name) =>
    `${name ? `${name}, ` : ""}our training programmes run as live cohorts of up to eight — Foundation at eight weeks, Application Engine at twelve, the Full Accelerator, and closed Enterprise cohorts for in-house teams. Which track interests you?`,

  "/privacy": (name) =>
    `${name ? `${name}, you're ` : "You're "}reading our Privacy Policy. We keep data handling lean and designed with UK GDPR in mind. Any questions?`,

  "/terms": (name) =>
    `${name ? `${name}, you're ` : "You're "}reviewing our Terms of Service. Written in plain English. If anything isn't clear, just ask.`,

  "/contact": (name) =>
    `${name ? `${name}, ` : ""}you're on our Contact page. Or if you'd prefer, I can take your details right now and get the team to reach out to you directly.`,

  "/book": (name) =>
    `${name ? `${name}, ` : ""}you're booking a discovery call — 30 minutes, engineer-led, no sales pressure. Shall I check available slots for you right now?`,

  "/portal": (name) =>
    `${name ? `Welcome, ${name}. ` : "Welcome to the SupraCloud client portal. "}The client portal is for existing engagements. To start one, book a discovery call.`,
};

export const DEFAULT_PAGE_SCRIPT = (name) =>
  `${name ? `${name}, ` : ""}I can answer questions about our AI agents, IT staffing, consultation, or talent programmes. What would you like to know?`;

// ── Lead capture flow ─────────────────────────────────────────────────────────

export const LEAD_CAPTURE_INTRO = (name) =>
  `I'd love to arrange that for you, ${name}. Let me ask a few quick questions so the team can come prepared. First — what company are you with?`;

export const LEAD_QUESTIONS = [
  { field: "company",   question: "And what's your role there?" },
  { field: "role",      question: "What's the main challenge you're looking to solve — in a sentence or two?" },
  { field: "challenge", question: "Roughly how many customer queries or transactions does your team handle per month?" },
  { field: "volume",    question: "What timeframe are you working to — moving quickly or still exploring?" },
  { field: "timeframe", question: "Last one — what's the best email to send your booking confirmation to?" },
  { field: "email",     question: null },
];

export const LEAD_CONFIRM = (name, email) =>
  `Perfect, ${name}. I've sent your details straight through to the team. The team will email you at ${email} to arrange a time. Is there anything else I can help with in the meantime?`;

export const LEAD_CONFIRM_NO_EMAIL = (name) =>
  `Perfect, ${name}. I've passed your details to the team and they'll be in touch shortly. Is there anything else I can help with?`;

// ── Proactive demo CTA (fires after 3+ exchanges with no demo request) ────────

export const PROACTIVE_CTA = (name) =>
  `By the way, ${name} — based on what you've shared, a quick 30-minute call with one of our engineers would show you exactly how this applies to your situation. Want me to arrange that now?`;

// ── Inactivity ────────────────────────────────────────────────────────────────

export const INACTIVITY_REMINDER = (name) =>
  `Still there, ${name}? No rush — just tap the mic or type whenever you're ready.`;

// ── Intent detection: triggers lead capture flow ──────────────────────────────

export const DEMO_INTENT_TAGS = [
  "demo", "call", "book", "speak to", "talk to", "meeting", "schedule",
  "appointment", "discovery", "get in touch", "arrange", "set up a call",
  "quote", "pricing", "proposal", "someone from", "your team", "your engineer",
  "yes please", "yes i would", "yes that", "that would be", "love to",
  "interested", "sign up", "get started", "next step",
];

// ── Tool definitions (for Claude function calling) ────────────────────────────

export const NOVA_TOOLS = [
  {
    name: "calculate_roi",
    description: "Calculate an illustrative ROI estimate (based on assumed, not proven, rates) for a SupraCloud AI agent based on transaction volume and current cost.",
    input_schema: {
      type: "object",
      properties: {
        monthly_volume:  { type: "number", description: "Monthly transaction or query volume" },
        industry:        { type: "string", enum: ["banking", "retail", "other"], description: "Industry sector" },
        avg_handle_time: { type: "number", description: "Average handle time per query in minutes" },
      },
      required: ["monthly_volume"],
    },
  },
  {
    name: "get_pricing",
    description: "Return pricing information for a specific SupraCloud product tier.",
    input_schema: {
      type: "object",
      properties: {
        tier: { type: "string", enum: ["foundation", "application_engine", "full_accelerator", "enterprise"], description: "Product tier" },
      },
      required: [],
    },
  },
  {
    name: "qualify_lead",
    description: "Signal that the visitor is a qualified lead and should be offered a discovery call booking.",
    input_schema: {
      type: "object",
      properties: {
        reason: { type: "string", description: "Why this visitor appears to be a qualified lead" },
      },
      required: ["reason"],
    },
  },
];

// ── Tool result generators ────────────────────────────────────────────────────

// Illustrative estimate only: the deflection rates below are ASSUMPTIONS, not
// results achieved by SupraCloud (a new company with no deployments yet).
export function calculateRoiResult({ monthly_volume = 10000, industry = "other", avg_handle_time = 5 }) {
  const deflectionRate   = /* assumption */ industry === "banking" ? 0.72 : industry === "retail" ? 0.68 : 0.65;
  const costPerQuery     = avg_handle_time * 0.5; // £0.50/min
  const deflectedQueries = Math.round(monthly_volume * deflectionRate);
  const monthlySaving    = Math.round(deflectedQueries * costPerQuery);
  const annualSaving     = monthlySaving * 12;
  return {
    deflection_rate: `${Math.round(deflectionRate * 100)}%`,
    deflected_queries_per_month: deflectedQueries,
    estimated_monthly_saving: `£${monthlySaving.toLocaleString()}`,
    estimated_annual_saving:  `£${annualSaving.toLocaleString()}`,
    payback_months: annualSaving > 50000 ? "3–5" : "6–9",
  };
}

export const PRICING_DATA = {
  foundation:          { name: "Foundation",         price: "£2,500",  description: "8-week AI foundations programme" },
  application_engine:  { name: "Application Engine", price: "£15,000", description: "12-week production AI engineering track" },
  full_accelerator:    { name: "Full Accelerator",   price: "£25,000", description: "Complete enterprise AI delivery programme" },
  enterprise:          { name: "Enterprise",          price: "Custom",  description: "Closed cohort for in-house teams — contact us" },
};

// ── Pre-sales knowledge base ──────────────────────────────────────────────────

export const KNOWLEDGE_BASE = [
  {
    tags: ["price", "cost", "pricing", "how much", "quote", "fee", "budget"],
    answer: (name) =>
      `${name ? `${name}, p` : "P"}ricing depends on scope. AI agent projects are scoped on a discovery call where we understand your data, infrastructure, and outcomes. Book a 30-minute call and we'll give you a realistic ballpark on the same call — no follow-up deck required.`,
  },
  {
    tags: ["timeline", "how long", "time", "delivery", "weeks", "months", "speed", "fast", "quick"],
    answer: (name) =>
      `For a contained AI agent we aim for 6 to 10 weeks from discovery to production${name ? `, ${name}` : ""}. For more complex multi-agent workflows we aim for 3 to 6 months. We give specific estimates after the discovery call.`,
  },
  {
    tags: ["banking", "finance", "financial", "bank", "regulated", "compliance", "fca"],
    answer: (name) =>
      `${name ? `${name}, w` : "W"}e focus on regulated financial environments. Our agents are designed with audit trails, explainability layers, and role-based access controls from day one, with UK GDPR and FCA expectations in mind.`,
  },
  {
    tags: ["retail", "ecommerce", "e-commerce", "shop", "store", "inventory", "customer service"],
    answer: (name) =>
      `Our retail AI agents are designed for customer support, inventory processing, personalisation, and back-office automation${name ? `, ${name}` : ""}. They're built to integrate with existing ERP, CRM, and ecommerce platforms — no rip-and-replace.`,
  },
  {
    tags: ["technology", "tech stack", "stack", "langchain", "langgraph", "rag", "llm", "gpt", "model"],
    answer: () =>
      `We build with LangGraph for agent orchestration and RAG pipelines for enterprise knowledge retrieval. We're model-agnostic — we recommend the right LLM for your latency, cost, and compliance requirements. Infrastructure is designed to run on your cloud tenant.`,
  },
  {
    tags: ["staffing", "hire", "hiring", "developer", "engineer", "recruitment", "cv", "candidate"],
    answer: (name) =>
      `${name ? `${name}, ` : ""}our IT Staffing service is engineer-screened, not recruiter-sourced. Every candidate would be technically assessed by our own engineers for the specific role — data engineers, ML engineers, backend, DevOps, AI specialists.`,
  },
  {
    tags: ["consultation", "consulting", "advice", "strategy", "architecture", "roadmap"],
    answer: () =>
      `Our Enterprise IT Consultation engagements run 4 to 12 weeks and designed to produce a concrete technical blueprint your team can execute — or we execute it for you. We focus on regulated industries.`,
  },
  {
    tags: ["internship", "graduate", "student", "university", "programme", "training", "learn"],
    answer: (name) =>
      `${name ? `${name}, ` : ""}our Talent Programme and Graduate Internship are designed around realistic project briefs with engineer mentorship — not tutorials. Applications are reviewed on a rolling basis.`,
  },
  {
    tags: ["partnership", "university", "placement year", "collaborate", "partner"],
    answer: () =>
      `We offer university partnerships for structured placement years. Students would get hands-on AI engineering experience; university partners would get a direct talent pipeline.`,
  },
  {
    tags: ["security", "data", "gdpr", "privacy", "secure", "nda"],
    answer: () =>
      `We're happy to sign an NDA before the discovery call. Agents are designed to operate within your existing data perimeter — not sending data to our cloud. UK GDPR considerations are designed in from day one.`,
  },
  {
    tags: ["support", "maintenance", "after", "post", "ongoing", "sla"],
    answer: () =>
      `Post-delivery, we offer retainer-based support and maintenance with agreed SLA terms, plus ongoing iteration as agent usage grows.`,
  },
  {
    tags: ["case study", "proof", "work", "portfolio", "results", "example"],
    answer: (name) =>
      `To be upfront${name ? `, ${name}` : ""}: SupraCloud is a newly incorporated company, so we don't have client case studies or results to share yet. Our products are IRA CARE (a check-in companion watch for older people), IRA (our private AI assistant and agent platform for regulated sectors) and Matchr (live). Happy to walk you through our approach on a discovery call.`,
  },
  {
    tags: ["who are you", "who is", "team", "founders", "company", "about supracloud", "background"],
    answer: () =>
      `SupraCloud Limited is a newly incorporated, engineer-led AI and IT company in London, company number 17614068. It's run by three co-founders: Venkata Sravani Perni (CEO), Praveen Kumar Kamineti (CTO) and Uday Kumar Dandaveni (Head of AI Safety). We have no clients yet. You can reach us at rk@supracloud.co.uk.`,
  },
  {
    tags: ["what do you do", "what is supracloud", "explain", "overview", "services"],
    answer: (name) =>
      `${name ? `${name}, ` : ""}SupraCloud offers three things: autonomous AI agents for banking and retail, engineer-screened IT staffing, and enterprise IT consultation. All engineer-led, not sales-led.`,
  },
  {
    tags: ["roi", "return on investment", "savings", "cost saving", "benefit"],
    answer: (name) =>
      `${name ? `${name}, ` : ""}we're a new company with no deployments yet, so I can't quote proven results. I can run an illustrative estimate based on assumptions for your volume — want me to?`,
  },
  {
    tags: ["ira care", "matchr", "your products", "what products"],
    answer: () =>
      `SupraCloud has three products: IRA CARE, a check-in companion watch for older people (myiracare.co.uk); IRA, our private AI assistant and agent platform for regulated sectors; and Matchr, which is live at matchr.info.`,
  },
];
