"use client";

import { motion } from "framer-motion";
import { HolographicCard } from "@/app/components/ui/HolographicCard";
import { ExternalLink } from "lucide-react";
import { TEAM } from "@/lib/products";

function GitHubIcon({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/>
    </svg>
  );
}

export function TeamCredibility() {
  return (
    <section id="team" className="relative py-28 px-4 overflow-hidden">
      <div className="relative max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-5 text-[10px] font-bold tracking-wider uppercase"
            style={{ background: "rgba(139,92,246,0.08)", color: "#8B5CF6", border: "1px solid rgba(139,92,246,0.2)" }}
          >
            The Team
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Three people, three products.</h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            We are a small team. Each of us owns part of the work, and you can see that work on GitHub.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-lg font-black mb-5"
                    style={{ background: `${member.color}14`, border: `1px solid ${member.color}4D`, color: member.color }}
                  >
                    {member.initials}
                  </div>
                  <div className="mb-4">
                    <h3 className="text-white font-bold text-base">{member.name}</h3>
                    <p className="text-white/50 text-xs">{member.role}</p>
                  </div>
                  <ul className="space-y-2 flex-1 mb-5">
                    {member.focus.map((c) => (
                      <li key={c} className="flex items-start gap-2 text-xs text-white/60">
                        <span className="mt-0.5 shrink-0" style={{ color: member.color }}>▸</span>
                        {c}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={member.profile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs font-semibold hover:opacity-100 opacity-70 transition-opacity"
                    style={{ color: member.color }}
                  >
                    <GitHubIcon size={12} />
                    View on GitHub
                    <ExternalLink size={10} />
                  </a>
                </div>
              </HolographicCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TeamCredibility;
