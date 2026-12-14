"use client";

import { motion } from "framer-motion";
import {
  HeartPulse, Watch, Smartphone, LayoutDashboard, Building2, ShieldCheck,
  Lock, MessageCircleQuestion, BellRing, Users, FlaskConical, AlertTriangle, ArrowRight,
} from "lucide-react";
import { NeuralBackground } from "../../components/3d/NeuralBackground";
import { HolographicCard } from "../../components/ui/HolographicCard";
import { GlowButton } from "../../components/ui/GlowButton";
import { FOUNDERS, PRODUCTS } from "@/lib/site";

const IRA_CARE = PRODUCTS.find((p) => p.id === "ira-care")!;

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-bold tracking-widest uppercase mb-3 text-[var(--cyan)]">{children}</p>;
}

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const FACTS = [
  { value: "15–20 min", label: "Check-in interval" },
  { value: "200 / 208", label: "Simulated falls caught in lab testing*" },
  { value: "Self-hosted", label: "Open AI models, no outside AI service" },
  { value: "3 levels", label: "Family, then carers, then care organisation" },
];

const STEPS = [
  { icon: <Watch size={20} />, title: "Checks in", desc: "Every 15 to 20 minutes the watch checks in and asks “Are you OK?”." },
  { icon: <HeartPulse size={20} />, title: "Detects possible falls", desc: "A fall-detection model on the watch looks for possible falls." },
  { icon: <MessageCircleQuestion size={20} />, title: "Asks before alerting", desc: "Before raising any alert, IRA CARE asks the person if they are OK." },
  { icon: <BellRing size={20} />, title: "Escalates in order", desc: "If help is needed, it escalates to family first, then carers, then the care organisation." },
];

const AUDIENCES = [
  { icon: <Watch size={22} />, title: "Older people", desc: "Wear the watch at home or in a care home. It checks in and asks before alerting anyone.", variant: "cyan" as const },
  { icon: <Smartphone size={22} />, title: "Family", desc: "Use a phone app to stay informed and receive alerts first.", variant: "purple" as const },
  { icon: <LayoutDashboard size={22} />, title: "Carers", desc: "Use a dashboard to see check-ins and respond to escalations.", variant: "default" as const },
  { icon: <Building2 size={22} />, title: "Care organisations", desc: "Receive escalations when family and carers cannot respond.", variant: "cyan" as const },
];

const PRINCIPLES = [
  { icon: <Lock size={18} />, title: "Private by design", desc: "Its AI runs on self-hosted open models, with no outside AI service." },
  { icon: <ShieldCheck size={18} />, title: "Consent first", desc: "Conversation words are kept only with consent." },
  { icon: <Users size={18} />, title: "People stay in charge", desc: "IRA CARE asks before alerting, and people oversee the decisions that matter." },
];

const STATUS = [
  "A working prototype tested in the lab: watch app, phone app, carer dashboard and server.",
  "In lab testing on a public dataset it was never trained on (UMAFall), our fall-detection model caught 200 of 208 simulated falls.",
  "Reducing false alarms is our next step.",
  "No real-world trial has run yet. We are in discussion with a UK home-care agency about a planned pilot.",
  "IRA CARE is not a medical device and is not clinically validated.",
];

export default function CareClient() {
  return (
    <div className="bg-void min-h-screen">
      <NeuralBackground />

      {/* ── HERO ── */}
      <section className="relative py-28 overflow-hidden border-b border-cyan-subtle">
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 80% 55% at 50% -5%, rgba(139,92,246,0.14) 0%, transparent 65%)" }} />
        <div className="absolute inset-0 pointer-events-none opacity-20"
          style={{ backgroundImage: "radial-gradient(rgba(0,245,255,0.2) 1px, transparent 1px)", backgroundSize: "28px 28px" }} />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span className="label-cyan mb-8 inline-flex" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <HeartPulse size={11} /> Our featured product · IRA CARE · {IRA_CARE.status}
          </motion.span>

          <motion.h1
            className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.06] tracking-tight text-white mb-7"
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
          >
            Private AI That<br />
            <span className="gradient-text-nova">Looks Out for Older People.</span>
          </motion.h1>

          <motion.p
            className="text-xl text-gray-400 leading-relaxed max-w-3xl mx-auto mb-12"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
          >
            {IRA_CARE.summary} It checks in, detects possible falls and asks before alerting family and carers.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10"
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
          >
            <a
              href="https://myiracare.co.uk"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 font-bold px-8 py-4 text-sm rounded-xl min-h-[52px] bg-[var(--cyan)] text-black shadow-[0_0_20px_var(--cyan-glow)]"
            >
              Visit myiracare.co.uk <ArrowRight size={15} />
            </a>
            <GlowButton href="/contact" variant="outline" size="lg">
              Talk to Us About the Pilot
            </GlowButton>
          </motion.div>

          <p className="text-xs text-gray-500">Prototype, lab-tested · Not a medical device · Not clinically validated</p>
        </div>
      </section>

      {/* ── FACTS STRIP ── */}
      <section className="bg-[rgba(0,245,255,0.02)] border-b border-void">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {FACTS.map((s) => (
              <div key={s.label}>
                <p className="text-3xl font-extrabold gradient-text-nova">{s.value}</p>
                <p className="text-xs text-gray-500 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-[11px] text-gray-500">
            *Lab testing on the public UMAFall dataset, which the model was never trained on. Not a real-world result.
          </p>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-16" {...fadeUp}>
            <SectionLabel>How It Works</SectionLabel>
            <h2 className="text-4xl font-extrabold text-white">Ask First. Then Escalate.</h2>
            <p className="mt-3 text-gray-500 max-w-xl mx-auto">
              IRA CARE is proactive: it checks in on its own and only raises an alert after asking.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STEPS.map((s, i) => (
              <motion.div key={s.title} {...fadeUp} transition={{ delay: i * 0.08 }}>
                <HolographicCard variant={i % 2 ? "purple" : "cyan"} className="p-6 h-full">
                  <p className="text-3xl font-extrabold gradient-text-nova mb-3">{String(i + 1).padStart(2, "0")}</p>
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-[var(--cyan-dim)] text-[var(--cyan)] mb-4">{s.icon}</div>
                  <h3 className="text-white font-bold mb-2">{s.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{s.desc}</p>
                </HolographicCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHO IT'S FOR ── */}
      <section className="py-24 border-t border-void">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-16" {...fadeUp}>
            <SectionLabel>Who It&apos;s For</SectionLabel>
            <h2 className="text-4xl font-extrabold text-white">One Watch. Everyone Who Cares.</h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {AUDIENCES.map((a, i) => (
              <motion.div key={a.title} {...fadeUp} transition={{ delay: i * 0.08 }}>
                <HolographicCard variant={a.variant} className="p-6 h-full">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-[var(--cyan-dim)] text-[var(--cyan)] mb-4">{a.icon}</div>
                  <h3 className="text-white font-bold mb-2">{a.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{a.desc}</p>
                </HolographicCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRIVACY & SAFETY ── */}
      <section className="py-24 border-t border-void">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-14" {...fadeUp}>
            <SectionLabel>Privacy &amp; Safety</SectionLabel>
            <h2 className="text-4xl font-extrabold text-white">Private and Safe by Design.</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PRINCIPLES.map((p, i) => (
              <motion.div key={p.title} {...fadeUp} transition={{ delay: i * 0.08 }}
                className="rounded-xl border border-[rgba(0,245,255,0.15)] bg-[rgba(0,245,255,0.03)] p-6">
                <div className="flex items-center gap-2 text-[var(--cyan)] mb-3">{p.icon}<h3 className="font-bold text-white">{p.title}</h3></div>
                <p className="text-sm text-gray-400 leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHERE IT STANDS ── */}
      <section className="py-24 border-t border-void">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp}>
            <HolographicCard variant="purple" className="p-8">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-[rgba(139,92,246,0.15)] text-[var(--purple)]"><FlaskConical size={20} /></div>
                <div>
                  <SectionLabel>Honest Status</SectionLabel>
                  <h2 className="text-2xl font-extrabold text-white -mt-2">Where IRA CARE Stands Today</h2>
                </div>
              </div>
              <ul className="space-y-3">
                {STATUS.map((s, i) => (
                  <li key={s} className="flex gap-3 text-sm text-gray-300 leading-relaxed">
                    {i === STATUS.length - 1
                      ? <AlertTriangle size={16} className="text-amber-400 shrink-0 mt-0.5" />
                      : <span className="w-1.5 h-1.5 rounded-full bg-[var(--cyan)] shrink-0 mt-2" />}
                    {s}
                  </li>
                ))}
              </ul>
            </HolographicCard>
          </motion.div>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section className="py-24 border-t border-void">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-14" {...fadeUp}>
            <SectionLabel>The Team Behind It</SectionLabel>
            <h2 className="text-4xl font-extrabold text-white">Built by Our Three Co-Founders.</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {FOUNDERS.map((f) => (
              <div key={f.name} className="rounded-xl border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.02)] p-6">
                <h3 className="text-white font-bold">{f.name}</h3>
                <p className="text-xs font-semibold text-[var(--cyan)] mt-1 mb-3">{f.title}</p>
                <p className="text-sm text-gray-400 leading-relaxed">{f.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 border-t border-void text-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionLabel>Get Involved</SectionLabel>
          <h2 className="text-4xl font-extrabold text-white mb-4">
            Interested in the <span className="gradient-text-nova">IRA CARE Pilot?</span>
          </h2>
          <p className="text-gray-400 mb-10">
            If you run a care service or care for someone who lives alone, we&apos;d like to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <GlowButton href="/contact" variant="cyan" size="lg">Contact Us</GlowButton>
            <a href="https://myiracare.co.uk" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--cyan)] hover:underline">
              Visit myiracare.co.uk <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
