"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { HolographicCard } from "./components/ui/HolographicCard";
import { GlowButton } from "./components/ui/GlowButton";
import { TrustBadgeRow } from "./components/ui/TrustBadge";
import { StickyScrollCTA } from "./components/ui/StickyScrollCTA";
import { ExitIntentModal } from "./components/ui/ExitIntentModal";
import { ROICalculator } from "./components/ui/ROICalculator";
import { ComparisonTable } from "./components/ui/ComparisonTable";
import { RegulatedEnvironments } from "./components/sections/RegulatedEnvironments";
import { HowItWorks } from "./components/sections/HowItWorks";
import { TeamCredibility } from "./components/sections/TeamCredibility";
import { EnterprisePlans } from "./components/sections/EnterprisePlans";
import { FAQSection } from "./components/sections/FAQSection";
import { FinalCTA } from "./components/sections/FinalCTA";
import { PRODUCTS } from "@/lib/site";

const NeuralBackground = dynamic(
  () => import("./components/3d/NeuralBackground").then((m) => m.NeuralBackground),
  { ssr: false }
);
const NovaSphere = dynamic(
  () => import("./components/3d/NovaSphere").then((m) => m.NovaSphere),
  { ssr: false }
);
const NovaDemoPreview = dynamic(
  () => import("./components/ui/NovaDemoPreview").then((m) => m.NovaDemoPreview),
  { ssr: false }
);

// ── Typewriter ────────────────────────────────────────────────────────────────

const ROTATING_WORDS = [
  "private AI for banking",
  "private AI for retail",
  "private AI for care",
  "compliance-first agents",
  "self-learning agents",
];

function TypewriterWord() {
  const [index, setIndex]  = useState(0);
  const [display, setDisplay] = useState(ROTATING_WORDS[0]);
  const [deleting, setDeleting] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const word = ROTATING_WORDS[index];
    if (!deleting && display.length < word.length) {
      timerRef.current = setTimeout(() => setDisplay(word.slice(0, display.length + 1)), 60);
    } else if (!deleting && display.length === word.length) {
      timerRef.current = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && display.length > 0) {
      timerRef.current = setTimeout(() => setDisplay(display.slice(0, -1)), 35);
    } else if (deleting && display.length === 0) {
      setDeleting(false);
      setIndex((i) => (i + 1) % ROTATING_WORDS.length);
    }
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [display, deleting, index]);

  return (
    <span className="gradient-text-nova">
      {display}
      <motion.span
        className="inline-block w-0.5 h-[0.85em] bg-[#00F5FF] ml-0.5 align-middle"
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.7, repeat: Infinity }}
      />
    </span>
  );
}

// ── Service cards ──────────────────────────────────────────────────────────────

const SERVICES = [
  {
    icon: "🏦",
    title: "Banking AI Agents",
    desc: "Autonomous agents for customer queries, fraud triage, and back-office workflows — integrated into core banking systems.",
    href: "/solutions/banking",
    variant: "cyan" as const,
    tags: ["Built for FCA Expectations", "Audit Trail", "Explainable AI"],
  },
  {
    icon: "🛒",
    title: "Retail Intelligence",
    desc: "Inventory automation, personalised experiences, and support deflection at enterprise scale — no rip-and-replace.",
    href: "/solutions/retail",
    variant: "purple" as const,
    tags: ["ERP Integration", "Real-time", "Multi-channel"],
  },
  {
    icon: "🔬",
    title: "Enterprise IT Consultation",
    desc: "4–12 week engagements producing a concrete technical blueprint your team can execute — or we execute it.",
    href: "/services/consultation",
    variant: "default" as const,
    tags: ["Regulated Industries", "Architecture", "Team Training"],
  },
  {
    icon: "👥",
    title: "Engineer-Screened Staffing",
    desc: "Pre-vetted AI engineers, data architects, and DevOps specialists placed directly into your team.",
    href: "/services/staffing",
    variant: "cyan" as const,
    tags: ["No Recruiters", "Technical Assessment", "UK-Based"],
  },
  {
    icon: "🎓",
    title: "Talent Programme",
    desc: "Industry-aligned AI engineering pathways — Foundation, Application Engine, Full Accelerator — taught in live cohorts.",
    href: "/talent/programs",
    variant: "purple" as const,
    tags: ["Live Cohorts", "Real Projects", "Mentored"],
  },
  {
    icon: "🤝",
    title: "University Partnerships",
    desc: "Structured placement years that give students real AI delivery experience and universities a talent pipeline.",
    href: "/talent/partnerships",
    variant: "default" as const,
    tags: ["Placement Years", "Graduate Pipeline", "Structured Learning"],
  },
];

// ── Process steps ──────────────────────────────────────────────────────────────

const PROCESS = [
  { step: "01", title: "Discovery Call",  desc: "30 minutes, engineer-led. We scope your data, infrastructure, and required outcomes." },
  { step: "02", title: "Architecture",    desc: "We design the agent architecture, RAG pipeline, and integration plan specific to your stack." },
  { step: "03", title: "Build & Deploy",  desc: "Target: 4–6 weeks to production for a single contained agent, deployed on your cloud tenant." },
  { step: "04", title: "Self-Learning",   desc: "Agents are designed to improve from real interactions through feedback loops." },
];


// ── Main page ─────────────────────────────────────────────────────────────────

export default function HomePage() {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 600], [0, -80]);

  return (
    <div className="relative min-h-screen bg-[#050510] text-white overflow-x-hidden">
      {/* Conversion layer — always present */}
      <StickyScrollCTA />
      <ExitIntentModal />

      {/* Fixed neural particle background */}
      <NeuralBackground />

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-24 pb-12">
        <motion.div
          style={{ y: heroY }}
          className="relative z-10 flex flex-col items-center text-center max-w-5xl mx-auto"
        >
          {/* NovaSphere */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <NovaSphere state="idle" />
          </motion.div>

          {/* Featured product */}
          <motion.div
            className="mb-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Link
              href="/solutions/care"
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold text-white hover:text-[#00F5FF] transition-colors"
              style={{ background: "rgba(139,92,246,0.14)", border: "1px solid rgba(139,92,246,0.45)" }}
            >
              <span className="px-1.5 py-0.5 rounded-full bg-[#8B5CF6] text-[10px] text-white">Featured</span>
              IRA CARE: private AI for older people →
            </Link>
          </motion.div>

          {/* Status badge */}
          <motion.div
            className="flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-xs font-semibold text-[#00F5FF]"
            style={{ background: "rgba(0,245,255,0.08)", border: "1px solid rgba(0,245,255,0.2)" }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#00F5FF] animate-pulse" />
            UK-Based · Engineer-led · Newly launched
          </motion.div>

          {/* Primary headline */}
          <motion.h1
            className="text-4xl sm:text-5xl md:text-7xl font-black leading-[1.05] tracking-tight mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.65 }}
          >
            <span className="text-white">AI Agents That Work</span>
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #00F5FF 0%, #8B5CF6 60%, #0070FF 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                filter: "drop-shadow(0 0 24px rgba(0,245,255,0.3))",
              }}
            >
              Inside Your Bank.
            </span>
          </motion.h1>

          {/* Typewriter secondary line */}
          <motion.div
            className="text-xl sm:text-2xl md:text-3xl font-bold text-white/60 mb-6"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6 }}
          >
            Powering <TypewriterWord />
          </motion.div>

          {/* Sub */}
          <motion.p
            className="text-base md:text-lg text-white/50 max-w-2xl leading-relaxed mb-10"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6 }}
          >
            Secure, self-improving autonomous agents deployed in your own cloud tenant,
            with a full audit trail. Designed with UK GDPR and FCA expectations in mind.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-wrap justify-center gap-4 mb-12"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <GlowButton variant="cyan" size="lg" href="/book">
              Book a Discovery Call
            </GlowButton>
            <GlowButton
              variant="purple"
              size="lg"
              onClick={() => { document.dispatchEvent(new CustomEvent("nova:open")); }}
            >
              Talk to Nova Live
            </GlowButton>
            <GlowButton variant="outline" size="lg" href="/solutions/banking">
              See Banking Demo
            </GlowButton>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            <TrustBadgeRow animate={false} />
          </motion.div>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-white/20 text-xs">scroll</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeLinecap="round">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </motion.div>
      </section>

      {/* ── OUR PRODUCTS ── */}
      <section id="products" className="relative py-24 px-4 scroll-mt-20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Our Products
            </h2>
            <p className="text-white/40 text-lg max-w-xl mx-auto">
              Private AI products built by SupraCloud.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PRODUCTS.map((p, i) => (
              <motion.div
                key={p.id}
                className={i === 0 ? "md:col-span-2" : ""}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <HolographicCard variant={i === 0 ? "cyan" : i === 1 ? "purple" : "default"} className="h-full p-6 md:p-8" tilt={false}>
                  <div className="flex flex-col h-full">
                    {p.status && (
                      <span
                        className="self-start text-[10px] font-bold tracking-wider px-2.5 py-1 rounded-full uppercase mb-4"
                        style={{ background: "rgba(0,245,255,0.07)", color: "rgba(0,245,255,0.8)", border: "1px solid rgba(0,245,255,0.18)" }}
                      >
                        <span className="sr-only">Status: </span>{p.status}
                      </span>
                    )}
                    <h3 className="text-2xl font-bold text-white mb-2">{p.name}</h3>
                    <p className="text-white/70 text-base leading-relaxed mb-4">{p.summary}</p>
                    <ul className={`space-y-2 flex-1 mb-5 ${i === 0 ? "md:columns-2 md:gap-10 md:space-y-0 [&>li]:mb-3 [&>li]:break-inside-avoid" : ""}`}>
                      {p.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2 text-sm text-white/50 leading-relaxed">
                          <span className="mt-0.5 shrink-0 text-[#00F5FF]">▸</span>
                          {pt}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                      {p.id === "ira-care" && (
                        <Link href="/solutions/care" className="inline-flex items-center px-4 py-2 rounded-lg text-sm font-bold text-black bg-[#00F5FF] hover:opacity-90">
                          Explore IRA CARE →
                        </Link>
                      )}
                      {p.link && (
                        <a href={p.link.href} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-[#00F5FF] hover:underline">
                          {p.link.label} →
                        </a>
                      )}
                    </div>
                  </div>
                </HolographicCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="relative py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              What We Offer
            </h2>
            <p className="text-white/40 text-lg max-w-xl mx-auto">
              Services designed to integrate with your existing infrastructure.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Link href={s.href} className="block h-full">
                  <HolographicCard variant={s.variant} className="h-full p-6 group">
                    <div className="flex flex-col h-full">
                      <span className="text-3xl mb-4 block">{s.icon}</span>
                      <h3 className="text-lg font-bold text-white mb-3 group-hover:text-[#00F5FF] transition-colors">
                        {s.title}
                      </h3>
                      <p className="text-white/50 text-sm leading-relaxed flex-1 mb-4">
                        {s.desc}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {s.tags.map((t) => (
                          <span
                            key={t}
                            className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                            style={{
                              background: "rgba(0,245,255,0.07)",
                              color: "rgba(0,245,255,0.65)",
                              border: "1px solid rgba(0,245,255,0.15)",
                            }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </HolographicCard>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="relative py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              From Discovery to Production
            </h2>
            <p className="text-white/40 text-lg">Target: 4–6 weeks to production for a single contained agent; 3–6 months for multi-agent platforms. Entirely within your cloud tenant.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS.map((p, i) => (
              <motion.div
                key={p.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
              >
                <HolographicCard className="p-6 h-full">
                  <div
                    className="text-3xl font-black mb-3 gradient-text-nova"
                  >
                    {p.step}
                  </div>
                  <h3 className="text-white font-semibold mb-2">{p.title}</h3>
                  <p className="text-white/45 text-sm leading-relaxed">{p.desc}</p>
                </HolographicCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY SUPRACLOUD FOR BANKING ── */}
      <section className="relative py-24 px-4">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full bg-[rgba(0,245,255,0.025)] blur-3xl" />
        </div>
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Why SupraCloud for Banking
            </h2>
            <p className="text-white/40 text-lg max-w-xl mx-auto">
              Not another AI vendor. An engineering partner built for regulated environments.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: "🔒",
                title: "Data Never Leaves Your Perimeter",
                desc: "Every agent is designed to run inside your own AWS or Azure tenant, so we never need to touch your customer data. An NDA before the discovery call is a hard requirement.",
                tag: "Data Stays With You",
                variant: "cyan" as const,
              },
              {
                icon: "🏛",
                title: "Designed with FCA Expectations in Mind",
                desc: "Explainable AI decisions, full audit trails and regulatory documentation are designed into every agent, not bolted on afterwards.",
                tag: "Compliance by Design",
                variant: "default" as const,
              },
              {
                icon: "⚡",
                title: "Target: 4–6 Weeks",
                desc: "Our target for a contained agent is 4–6 weeks from discovery to production, and 3–6 months for multi-agent platforms. No 18-month transformation programmes.",
                tag: "Fast Deployment",
                variant: "cyan" as const,
              },
              {
                icon: "🧠",
                title: "Self-Improving Agents",
                desc: "Agents are designed to learn from real interactions through feedback loops, so they can improve without manual retraining.",
                tag: "Continuous Learning",
                variant: "default" as const,
              },
              {
                icon: "🔗",
                title: "No Rip-and-Replace",
                desc: "We design for integration with your existing core banking systems, ERPs and CRMs via API. No infrastructure migration required.",
                tag: "Legacy Compatible",
                variant: "cyan" as const,
              },
              {
                icon: "👷",
                title: "Engineer-Led, Not Sales-Led",
                desc: "Every engagement starts with an engineer on the call — not an account manager. You get a realistic technical estimate on the first call.",
                tag: "Engineer First",
                variant: "default" as const,
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
              >
                <HolographicCard variant={item.variant} className="p-6 h-full group" tilt={false}>
                  <div className="flex flex-col h-full">
                    <div className="flex items-start justify-between mb-4">
                      <span className="text-3xl">{item.icon}</span>
                      <span className="text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-full"
                        style={{ background: "rgba(0,245,255,0.07)", color: "rgba(0,245,255,0.6)", border: "1px solid rgba(0,245,255,0.15)" }}>
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="text-white font-bold text-base mb-2 group-hover:text-[#00F5FF] transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-white/45 text-sm leading-relaxed flex-1">{item.desc}</p>
                  </div>
                </HolographicCard>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="flex justify-center mt-10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <GlowButton variant="cyan" size="lg" href="/solutions/banking">
              See Banking Agent in Action
            </GlowButton>
          </motion.div>
        </div>
      </section>

      {/* ── NOVA DEMO PREVIEW ── */}
      <section className="relative py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
              Nova in Action
            </h2>
            <p className="text-white/40 text-base max-w-md mx-auto">
              Demo with sample data: how Nova could take a customer query through to an action.
            </p>
          </motion.div>
          <Suspense fallback={<div className="h-64 rounded-2xl bg-[rgba(255,255,255,0.02)] animate-pulse" />}>
            <NovaDemoPreview />
          </Suspense>
          <motion.div
            className="flex justify-center mt-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <GlowButton
              variant="purple"
              size="md"
              onClick={() => { document.dispatchEvent(new CustomEvent("nova:open")); }}
            >
              Talk to Nova Live
            </GlowButton>
          </motion.div>
        </div>
      </section>

      {/* ── ROI CALCULATOR ── */}
      <ROICalculator />

      {/* ── COMPARISON TABLE ── */}
      <ComparisonTable />

      {/* ── REGULATED ENVIRONMENTS ── */}
      <RegulatedEnvironments />

      {/* ── HOW IT WORKS ── */}
      <HowItWorks />

      {/* ── TEAM CREDIBILITY ── */}
      <TeamCredibility />

      {/* ── ENTERPRISE PLANS ── */}
      <EnterprisePlans />

      {/* ── FAQ ── */}
      <FAQSection />

      {/* ── FINAL CTA ── */}
      <FinalCTA />
    </div>
  );
}
