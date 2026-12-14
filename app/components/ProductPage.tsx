import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, Clock } from "lucide-react";
import type { Product } from "@/lib/products";

export function StatusPill({ product }: { product: Product }) {
  const live = product.status === "live";
  return (
    <span
      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase"
      style={{
        background: live ? "rgba(16,185,129,0.1)" : "rgba(245,158,11,0.1)",
        color: live ? "#10B981" : "#F59E0B",
        border: `1px solid ${live ? "rgba(16,185,129,0.3)" : "rgba(245,158,11,0.3)"}`,
      }}
    >
      {live ? <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" /> : <Clock size={11} />}
      {product.statusLabel}
    </span>
  );
}

export function ProductPage({ product }: { product: Product }) {
  return (
    <main className="min-h-screen bg-[#050510] text-white">
      <section className="relative pt-32 pb-16 px-4 border-b border-white/[0.06]">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: `radial-gradient(ellipse 70% 50% at 50% 0%, ${product.color}14, transparent)` }}
        />
        <div className="relative max-w-3xl mx-auto">
          <Link href="/#products" className="inline-flex items-center gap-1.5 text-xs text-white/50 hover:text-white mb-8">
            <ArrowLeft size={12} /> All products
          </Link>
          <div className="mb-5"><StatusPill product={product} /></div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-4" style={{ color: product.color }}>
            {product.name}
          </h1>
          <p className="text-xl md:text-2xl font-semibold text-white mb-6">{product.tagline}</p>
          <p className="text-white/60 text-lg leading-relaxed">{product.summary}</p>
          {product.link && (
            <a
              href={product.link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-xl text-sm font-bold text-black"
              style={{ background: product.color }}
            >
              {product.link.label} <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold mb-8">What it does</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {product.features.map((f) => (
              <div key={f.title} className="rounded-2xl p-6 bg-white/[0.02] border border-white/[0.07]">
                <h3 className="font-bold mb-2" style={{ color: product.color }}>{f.title}</h3>
                <p className="text-sm text-white/60 leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 px-4">
        <div className="max-w-3xl mx-auto grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl font-bold mb-6">Where it stands</h2>
            <ul className="space-y-3">
              {product.stage.map((s) => (
                <li key={s} className="flex gap-3 text-sm text-white/70 leading-relaxed">
                  <Check size={16} className="shrink-0 mt-0.5" style={{ color: product.color }} />
                  {s}
                </li>
              ))}
            </ul>
          </div>
          {product.notYet.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Not yet, or not at all</h2>
              <ul className="space-y-3">
                {product.notYet.map((s) => (
                  <li key={s} className="flex gap-3 text-sm text-white/70 leading-relaxed">
                    <span className="shrink-0 text-white/40">–</span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <section className="pb-24 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-4">Built with</h2>
          <div className="flex flex-wrap gap-2">
            {product.stack.map((t) => (
              <span key={t} className="px-3 py-1 rounded-full text-xs text-white/70 bg-white/[0.04] border border-white/[0.08]">{t}</span>
            ))}
          </div>
          <div className="mt-16 rounded-2xl p-8 bg-white/[0.02] border border-white/[0.07] text-center">
            <p className="text-white/70 mb-4">Questions about {product.name}, or interested in trying it?</p>
            <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-black bg-[#00F5FF]">
              Get in touch
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
