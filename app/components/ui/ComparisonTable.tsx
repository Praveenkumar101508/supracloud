"use client";

import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

interface Principle {
  title: string;
  note: string;
}

const PRINCIPLES: Principle[] = [
  {
    title: "Data stays in your AWS or Azure tenant",
    note: "Every agent runs inside your own cloud tenant. Your data never leaves your perimeter and we never need to touch it.",
  },
  {
    title: "Client-held KMS keys",
    note: "Encryption keys stay under your control, in your key management service, not ours.",
  },
  {
    title: "Full audit trails",
    note: "Every agent decision is logged so it can be traced, reviewed and reported on.",
  },
  {
    title: "Explainability, designed with FCA expectations in mind",
    note: "Explainable decisions and audit logging are designed in from the start, not retrofitted.",
  },
  {
    title: "No rip-and-replace",
    note: "API-first integration with your existing core banking systems, ERPs and CRMs. No infrastructure migration required.",
  },
  {
    title: "Engineer-led engagement",
    note: "An engineer, not an account manager, joins the first call and gives you a realistic technical estimate.",
  },
  {
    title: "Target: 4–6 weeks from discovery to production",
    note: "For a single contained agent; 3–6 months for multi-agent platforms.",
  },
  {
    title: "Ongoing optimisation included",
    note: "Post-launch monitoring, feedback loops and updates are part of every engagement.",
  },
];

export function ComparisonTable() {
  return (
    <section className="relative py-24 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-4 text-[10px] font-bold tracking-wider uppercase"
            style={{
              background: "rgba(0,245,255,0.08)",
              color: "#00F5FF",
              border: "1px solid rgba(0,245,255,0.18)",
            }}
          >
            Design Principles
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            How SupraCloud Is Built
          </h2>
          <p className="text-white/40 text-lg max-w-xl mx-auto">
            The principles behind every agent we design for regulated organisations.
          </p>
        </motion.div>

        {/* List card */}
        <motion.div
          className="rounded-2xl overflow-hidden"
          style={{
            background: "rgba(8,8,20,0.7)",
            border: "1px solid rgba(0,245,255,0.12)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
          }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <ul className="grid grid-cols-1 md:grid-cols-2">
            {PRINCIPLES.map((row, i) => (
              <motion.li
                key={row.title}
                className="flex items-start gap-3.5 px-5 py-5 group"
                style={{
                  borderBottom: i < PRINCIPLES.length - 2 ? "1px solid rgba(255,255,255,0.04)" : "none",
                  borderLeft: i % 2 === 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
                }}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <CheckCircle size={18} className="shrink-0 mt-0.5" style={{ color: "#10B981" }} aria-hidden />
                <div>
                  <p className="text-sm font-semibold text-white/85 group-hover:text-white transition-colors">
                    {row.title}
                  </p>
                  <p className="text-[12px] text-white/35 mt-1 leading-relaxed">{row.note}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

export default ComparisonTable;
