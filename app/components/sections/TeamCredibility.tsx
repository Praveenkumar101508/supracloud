"use client";

import { motion } from "framer-motion";
import { HolographicCard } from "@/app/components/ui/HolographicCard";
import { GlowButton } from "@/app/components/ui/GlowButton";
import { ExternalLink } from "lucide-react";
import { FOUNDERS, TEAM_INTRO } from "@/lib/site";

function LinkedInIcon({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  );
}

const STYLES = [
  { bg: "linear-gradient(135deg, #00F5FF22, #8B5CF622)", border: "rgba(0,245,255,0.3)",  color: "#00F5FF", badge: "CEO" },
  { bg: "linear-gradient(135deg, #8B5CF622, #0070FF22)", border: "rgba(139,92,246,0.3)", color: "#8B5CF6", badge: "CTO" },
  { bg: "linear-gradient(135deg, #10B98122, #00F5FF22)", border: "rgba(16,185,129,0.3)", color: "#10B981", badge: "CFO & Head of AI" },
];

const TEAM = FOUNDERS.map((f, i) => ({
  initials: f.initials,
  name: f.name,
  role: f.title,
  credentials: [f.bio],
  linkedin: f.linkedin,
  ...STYLES[i % STYLES.length],
}));

export function TeamCredibility() {
  return (
    <section className="relative py-28 px-4 overflow-hidden">
      {/* Ambient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full blur-[140px]"
          style={{ background: "rgba(139,92,246,0.025)" }} />
      </div>

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-5 text-[10px] font-bold tracking-wider uppercase"
            style={{
              background: "rgba(139,92,246,0.08)",
              color: "#8B5CF6",
              border: "1px solid rgba(139,92,246,0.2)",
            }}
          >
            The Team
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Our team
          </h2>
          <p className="text-white/70 text-lg max-w-xl mx-auto">
            {TEAM_INTRO}
          </p>
          <p className="text-white/40 text-sm max-w-xl mx-auto mt-2">
            Our three founding members are equal co-founders.
          </p>
        </motion.div>

        {/* Team cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {TEAM.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
            >
              <HolographicCard className="p-6 h-full group">
                <div className="flex flex-col h-full">
                  {/* Avatar */}
                  <div className="flex items-start justify-between mb-5">
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center text-lg font-black"
                      style={{
                        background: member.bg,
                        border: `1px solid ${member.border}`,
                        color: member.color,
                        boxShadow: `0 0 20px ${member.color}15`,
                      }}
                    >
                      {member.initials}
                    </div>
                    <span
                      className="text-[9px] font-bold tracking-wider px-2.5 py-1 rounded-full uppercase"
                      style={{
                        background: `${member.color}10`,
                        color: member.color,
                        border: `1px solid ${member.color}25`,
                      }}
                    >
                      {member.badge}
                    </span>
                  </div>

                  {/* Name + role */}
                  <div className="mb-4">
                    <h3 className="text-white font-bold text-base group-hover:text-[#00F5FF] transition-colors">
                      {member.name}
                    </h3>
                    <p className="text-white/40 text-xs">{member.role}</p>
                  </div>

                  {/* Credentials */}
                  <ul className="space-y-2 flex-1 mb-5">
                    {member.credentials.map((c) => (
                      <li key={c} className="flex items-start gap-2 text-xs text-white/50">
                        <span className="mt-0.5 shrink-0" style={{ color: member.color }}>▸</span>
                        {c}
                      </li>
                    ))}
                  </ul>

                  {/* LinkedIn link */}
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs font-semibold transition-colors"
                    style={{ color: `${member.color}60` }}
                    onMouseOver={(e) => (e.currentTarget.style.color = member.color)}
                    onMouseOut={(e) => (e.currentTarget.style.color = `${member.color}60`)}
                  >
                    <LinkedInIcon size={12} />
                    Connect on LinkedIn
                    <ExternalLink size={10} />
                  </a>
                </div>
              </HolographicCard>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="flex justify-center mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <GlowButton variant="purple" size="lg" href="/about">
            About SupraCloud
          </GlowButton>
        </motion.div>
      </div>
    </section>
  );
}

export default TeamCredibility;
