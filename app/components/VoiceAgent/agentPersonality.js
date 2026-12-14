export const AGENT_NAME = "Nova";

// ── Auto-open timing per route (ms, 0 = immediate) ────────────────────────────

export const PAGE_AUTO_OPEN_DELAY = {
  "/": 35_000,
};

// ── Opening ───────────────────────────────────────────────────────────────────

export const ASK_NAME_SCRIPT =
  "Hi, I'm Nova, SupraCloud's website assistant. I can tell you about Matchr, our AI career assistant, and about IRA and IRA CARE, which we are building now. What would you like to know?";

// Visual greeting shown in the chat bubble (may include emoji, not spoken aloud)
export const ASK_NAME_SCRIPT_VISUAL =
  "Hi 👋 I'm Nova, SupraCloud's website assistant. Ask me about Matchr, IRA or IRA CARE.";

export const GREET_BY_NAME = (name) =>
  `Nice to meet you, ${name}! What can I help you with?`;

export const GREET_RETURNING = (name) =>
  `Hi ${name}, welcome back! What would you like to know?`;

// ── Per-route contextual opening lines (accept name param) ────────────────────

export const PAGE_SCRIPTS = {
  "/": (name) =>
    `${name ? `Welcome, ${name}. ` : "Welcome to SupraCloud. "}We have shipped Matchr, an AI career assistant, and we are building IRA and IRA CARE. What would you like to know?`,

  "/about": (name) =>
    `${name ? `${name}, you're ` : "You're "}on our About page. We are a team of three. Ask me anything about what we have built.`,

  "/matchr": (name) =>
    `${name ? `${name}, ` : ""}Matchr scores your CV against a job, tailors it, drafts cover letters and tracks your applications. It's live at matchr.info. Any questions?`,

  "/ira": (name) =>
    `${name ? `${name}, ` : ""}IRA is a private AI assistant that runs on your own machine. It isn't released yet. Want to know where it stands?`,

  "/ira-care": (name) =>
    `${name ? `${name}, ` : ""}IRA CARE is a companion watch for older people who live alone. It's built and tested in software but not yet tried on a real watch. What would you like to know?`,

  "/security": (name) =>
    `${name ? `${name}, ` : ""}this page explains how our products protect people's data. Any questions?`,

  "/privacy": (name) =>
    `${name ? `${name}, you're ` : "You're "}reading our Privacy Policy. Any questions?`,

  "/terms": (name) =>
    `${name ? `${name}, you're ` : "You're "}reviewing our Terms. If anything isn't clear, just ask.`,

  "/contact": (name) =>
    `${name ? `${name}, ` : ""}you can send us a message here, or I can take your details and pass them to the team.`,

  "/book": (name) =>
    `${name ? `${name}, ` : ""}you can book a 30-minute video call with us here.`,
};

export const DEFAULT_PAGE_SCRIPT = (name) =>
  `${name ? `${name}, ` : ""}I can answer questions about Matchr, IRA and IRA CARE. What would you like to know?`;

// ── Lead capture flow ─────────────────────────────────────────────────────────

export const LEAD_CAPTURE_INTRO = (name) =>
  `Happy to pass that on, ${name}. A few quick questions first. Are you with a company or organisation? If not, just say "none".`;

export const LEAD_QUESTIONS = [
  { field: "company",   question: "And what's your role there?" },
  { field: "role",      question: "What would you like to talk to us about, in a sentence or two?" },
  { field: "challenge", question: "Which of our products is it about: Matchr, IRA, IRA CARE, or something else?" },
  { field: "volume",    question: "Is there anything else the team should know?" },
  { field: "timeframe", question: "Last one — what's the best email to send your booking confirmation to?" },
  { field: "email",     question: null },
];

export const LEAD_CONFIRM = (name, email) =>
  `Thanks, ${name}. I've passed your details to the team, and they will reply to ${email}. Anything else I can help with?`;

export const LEAD_CONFIRM_NO_EMAIL = (name) =>
  `Thanks, ${name}. I've passed your details to the team. Anything else I can help with?`;

// ── Proactive demo CTA (fires after 3+ exchanges with no demo request) ────────

export const PROACTIVE_CTA = (name) =>
  `By the way, ${name}, if you'd like to talk to the team directly, I can pass your details on. Would that help?`;

// ── Inactivity ────────────────────────────────────────────────────────────────

export const INACTIVITY_REMINDER = (name) =>
  `Still there, ${name}? No rush — just tap the mic or type whenever you're ready.`;

// ── Intent detection: triggers lead capture flow ──────────────────────────────

export const DEMO_INTENT_TAGS = [
  "demo", "call", "book", "speak to", "talk to", "meeting", "schedule",
  "appointment", "discovery", "get in touch", "arrange", "set up a call",
  "someone from", "your team",
  "yes please", "yes i would", "yes that", "that would be", "love to",
  "interested", "sign up", "get started", "next step",
];

// ── Tool definitions (for Claude function calling) ────────────────────────────

export const NOVA_TOOLS = [
  {
    name: "qualify_lead",
    description: "Signal that the visitor wants to be contacted by the SupraCloud team.",
    input_schema: {
      type: "object",
      properties: {
        reason: { type: "string", description: "Why the visitor wants to be contacted" },
      },
      required: ["reason"],
    },
  },
];

// ── Pre-sales knowledge base ──────────────────────────────────────────────────
// Every answer here must match lib/products.ts. Do not add figures or claims
// the products' own repositories do not record.

export const KNOWLEDGE_BASE = [
  {
    tags: ["what do you do", "what is supracloud", "overview", "services", "who are you", "company", "about supracloud", "background"],
    answer: () =>
      `SupraCloud is a small UK team building AI products. We have shipped Matchr, an AI career assistant, and we are building IRA, a private AI assistant, and IRA CARE, a companion watch for older people.`,
  },
  {
    tags: ["team", "founder", "founders", "ceo", "who runs", "people"],
    answer: () =>
      `There are three of us: Sravani Perni, Founder and CEO, and Praveen Kumar Kamineti and Uday Kumar Dandaveni, Technical Leads.`,
  },
  {
    tags: ["matchr", "cv", "resume", "job", "career", "cover letter", "ats"],
    answer: () =>
      `Matchr scores your CV against a job description the way an applicant-tracking system would, tailors it to the role, drafts a cover letter, and tracks your applications. It's live at matchr.info.`,
  },
  {
    tags: ["ira", "assistant", "local", "private", "ollama", "offline"],
    answer: () =>
      `IRA is a private AI assistant that runs local models on your own machine and asks before anything leaves it. It isn't released yet; today it installs on Linux and we show it from recorded demonstrations.`,
  },
  {
    tags: ["ira care", "care", "elderly", "older", "watch", "falls", "fall", "carer", "family"],
    answer: () =>
      `IRA CARE is a companion watch for older people who live alone. It checks in through the day, notices when someone doesn't answer or move, and makes sure a real person goes to check. It's built and tested in software but not yet tried on a real watch, and it is not a medical device.`,
  },
  {
    tags: ["price", "cost", "pricing", "how much", "fee", "buy", "available", "launch", "release"],
    answer: () =>
      `IRA and IRA CARE aren't available yet, so there is no price to share. For Matchr, see matchr.info. If you'd like to hear when IRA or IRA CARE launch, leave a message on our contact page.`,
  },
  {
    tags: ["security", "data", "gdpr", "privacy", "secure"],
    answer: () =>
      `IRA keeps your data on your own machine by default. IRA CARE asks for consent before any monitoring and logs every access. Our Security page has the details.`,
  },
  {
    tags: ["case study", "proof", "clients", "customers", "portfolio", "results"],
    answer: () =>
      `We don't have client case studies yet. Our work so far is Matchr, which is live, and IRA and IRA CARE, which are in development. Each product page says exactly where it stands.`,
  },
  {
    tags: ["hiring", "internship", "vacancy", "work for you", "careers", "join"],
    answer: () =>
      `We don't have open roles or a training programme at the moment. If you'd like to work with us, send a message through the contact page.`,
  },
];
