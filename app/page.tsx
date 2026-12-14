"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HolographicCard } from "./components/ui/HolographicCard";
import { GlowButton } from "./components/ui/GlowButton";
import { TeamCredibility } from "./components/sections/TeamCredibility";
import { StatusPill } from "./components/ProductPage";
import { PRODUCTS } from "@/lib/products";

const NeuralBackground = dynamic(
  () => import("./components/3d/NeuralBackground").then((m) => m.NeuralBackground),
  { ssr: false }
);
const NovaSphere = dynamic(
  () => import("./components/3d/NovaSphere").then((m) => m.NovaSphere),
  { ssr: false }
);

// What we hold ourselves to. Each one is visible in the products' own code.
const PRINCIPLES = [
  {
    title: "Private by default",
    body: "IRA runs on your own machine and asks before anything leaves it. IRA CARE keeps conversations private unless the person agrees to share them.",
  },
  {
    title: "Tested, not promised",
    body: "Every part of IRA CARE has automated tests that run on every change, and we publish what is still unproven alongside what works.",
  },
  {
    title: "Honest about limits",
    body: "IRA CARE is not a medical device, and IRA is not released yet. We say so plainly, on this site and in the products.",
  },
];

export default function HomePage() {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 600], [0, -80]);

  return (
    <main className="relative min-h-screen bg-[#050510] text-white overflow-x-hidden">
      <NeuralBackground />

      {/* ── HERO ── */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center px-4 pt-24 pb-12">
        <motion.div style={{ y: heroY }} className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto">
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <NovaSphere state="idle" />
          </motion.div>

          <motion.div
            className="flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-xs font-semibold text-[#00F5FF]"
            style={{ background: "rgba(0,245,255,0.08)", border: "1px solid rgba(0,245,255,0.2)" }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            A small UK team building AI products
          </motion.div>

          <motion.h1
            className="text-4xl sm:text-5xl md:text-7xl font-black leading-[1.05] tracking-tight mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.65 }}
          >
            <span className="text-white">AI that people</span>
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #00F5FF 0%, #8B5CF6 60%, #0070FF 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              can trust.
            </span>
          </motion.h1>

          <motion.p
            className="text-base md:text-lg text-white/60 max-w-2xl leading-relaxed mb-10"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6 }}
          >
            We have shipped one product, Matchr, an AI career assistant. Now we are building IRA, a private
            assistant that runs on your own machine, and IRA CARE, a companion watch for older people who live
            on their own.
          </motion.p>

          <motion.div
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <GlowButton variant="cyan" size="lg" href="#products">See our products</GlowButton>
            <GlowButton variant="outline" size="lg" href="/contact">Get in touch</GlowButton>
          </motion.div>
        </motion.div>
      </section>

      {/* ── PRODUCTS ── */}
      <section id="products" className="relative py-24 px-4 scroll-mt-20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">What we build</h2>
            <p className="text-white/50 text-lg max-w-xl mx-auto">One product live, two in development. Each page says exactly where it stands.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRODUCTS.map((p, i) => (
              <motion.div
                key={p.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <HolographicCard className="p-7 h-full">
                  <div className="flex flex-col h-full">
                    <div className="mb-5"><StatusPill product={p} /></div>
                    <h3 className="text-2xl font-black mb-2" style={{ color: p.color }}>{p.name}</h3>
                    <p className="text-white font-semibold mb-3">{p.tagline}</p>
                    <p className="text-sm text-white/55 leading-relaxed flex-1 mb-6">{p.stage[0]}</p>
                    <div className="flex flex-wrap items-center gap-4">
                      <Link href={`/${p.slug}`} className="inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: p.color }}>
                        Learn more <ArrowRight size={14} />
                      </Link>
                      {p.link && (
                        <a href={p.link.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-white/50 hover:text-white">
                          matchr.info <ArrowUpRight size={12} />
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

      {/* ── PRINCIPLES ── */}
      <section className="relative py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">How we work</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {PRINCIPLES.map((p) => (
              <div key={p.title} className="border-t border-white/10 pt-6">
                <h3 className="text-lg font-bold text-[#00F5FF] mb-3">{p.title}</h3>
                <p className="text-sm text-white/60 leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM ── */}
      <TeamCredibility />

      {/* ── CONTACT ── */}
      <section className="relative py-24 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Talk to us</h2>
          <p className="text-white/55 text-lg mb-8">
            Want to try IRA or IRA CARE early, work with us, or ask about Matchr? We read every message.
          </p>
          <GlowButton variant="cyan" size="lg" href="/contact">Get in touch</GlowButton>
        </div>
      </section>
    </main>
  );
}
