import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRODUCTS, TEAM } from "@/lib/products";
import { StatusPill } from "@/app/components/ProductPage";

export const metadata: Metadata = {
  title: "About",
  description:
    "SupraCloud is a small UK team. We have shipped Matchr, an AI career assistant, and are building IRA, a private AI assistant, and IRA CARE, a companion watch for older people.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#050510] text-white">
      <section className="pt-32 pb-16 px-4 border-b border-white/[0.06]">
        <div className="max-w-3xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-widest text-[#00F5FF] mb-4">About SupraCloud</p>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight mb-6">We build AI products, and we say plainly where each one stands.</h1>
          <p className="text-white/60 text-lg leading-relaxed">
            SupraCloud is a team of three. We incorporated as SupraCloud Limited in December 2026
            (company number 17614068). Our first product, Matchr, is live. Since then we have been building IRA
            and IRA CARE. We have no enterprise clients and no case studies yet, and we would rather tell you that
            than invent them.
          </p>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto space-y-10">
          <h2 className="text-2xl font-bold">Our story so far</h2>
          {PRODUCTS.map((p) => (
            <div key={p.slug} className="flex flex-col sm:flex-row gap-4 sm:gap-8 border-t border-white/[0.07] pt-8">
              <div className="sm:w-40 shrink-0">
                <h3 className="text-xl font-black mb-2" style={{ color: p.color }}>{p.name}</h3>
                <StatusPill product={p} />
              </div>
              <div>
                <p className="text-white/70 leading-relaxed mb-3">{p.summary}</p>
                <Link href={`/${p.slug}`} className="inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: p.color }}>
                  Where {p.name} stands <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="pb-20 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold mb-8">Who we are</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {TEAM.map((m) => (
              <a
                key={m.name}
                href={m.profile}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl p-5 bg-white/[0.02] border border-white/[0.07] hover:border-white/20 transition-colors"
              >
                <p className="font-bold" style={{ color: m.color }}>{m.name}</p>
                <p className="text-xs text-white/50 mt-1">{m.role}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24 px-4">
        <div className="max-w-3xl mx-auto rounded-2xl p-8 bg-white/[0.02] border border-white/[0.07] text-center">
          <p className="text-white/70 mb-4">Want to try what we are building, or work with us?</p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-black bg-[#00F5FF]">
            Get in touch
          </Link>
        </div>
      </section>
    </main>
  );
}
