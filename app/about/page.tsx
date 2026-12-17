import Link from "next/link";
import { FOUNDERS, PRODUCTS, LEGAL_LINE } from "@/lib/site";
import { Target, ShieldCheck, Layers, Bot, Briefcase, GraduationCap, ArrowRight } from "lucide-react";

const values = [
  {
    icon: <Layers size={28} className="text-emerald-500" />,
    title: "Built for Real Operations",
    description:
      "We design agents to run in real operations, with audit trails, monitoring and continuous optimisation designed in from day one.",
  },
  {
    icon: <ShieldCheck size={28} className="text-emerald-500" />,
    title: "Regulatory-Aware by Default",
    description:
      "We specialise in regulated industries. FCA expectations, UK GDPR data perimeters, role-based access and explainability layers are not afterthoughts. They are part of our delivery blueprint.",
  },
  {
    icon: <Target size={28} className="text-emerald-500" />,
    title: "Engineer-Led, Not Sales-Led",
    description:
      "Every engagement starts with an engineer, not a sales deck. We ask the right technical questions first, then scope the work honestly — no overselling, no surprise bills.",
  },
];

const pillars = [
  {
    icon: <Bot size={24} className="text-emerald-500" />,
    title: "AI Agent Development",
    desc: "Autonomous agents for banking and retail, built on LangGraph, RAG and large language models. Designed to be monitored and continuously optimised.",
    href: "/solutions/banking",
  },
  {
    icon: <Briefcase size={24} className="text-emerald-500" />,
    title: "Enterprise IT Services",
    desc: "Engineer-screened IT staffing and strategic technology advisory for organisations scaling securely in regulated environments.",
    href: "/services/staffing",
  },
  {
    icon: <GraduationCap size={24} className="text-emerald-500" />,
    title: "Talent Pipeline",
    desc: "Training programmes, placement year partnerships and graduate internships for future AI engineers.",
    href: "/talent/programs",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-slate-50">
      {/* Header */}
      <section style={{ backgroundColor: "#0A192F" }} className="py-20 text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="inline-block mb-4 text-xs font-semibold tracking-widest uppercase text-emerald-400 border border-emerald-700 rounded-full px-3 py-1">
            About SupraCloud
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
            Built by Engineers, for Enterprise
          </h1>
          <p className="mt-4 text-slate-300 text-lg max-w-2xl mx-auto">
            A newly launched UK company building AI agents for banking and retail, and private AI for care.
          </p>
        </div>
      </section>

      {/* Founder Story */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Terminal block */}
            <div className="rounded-xl bg-slate-900 p-8 font-mono text-xs text-emerald-400 leading-relaxed shadow-lg">
              <p className="text-slate-500 mb-2"># illustrative sketch, not a released product</p>
              <p>agent = BankingAgent(</p>
              <p className="pl-4">model=&quot;claude-sonnet-4-6&quot;,</p>
              <p className="pl-4">orchestrator=&quot;langgraph&quot;,</p>
              <p className="pl-4">compliance=&quot;FCA&quot;</p>
              <p>)</p>
              <br />
              <p>result = agent.handle(query)</p>
              <br />
              <p className="text-white">assert result.escalated_when_unsure == True</p>
              <p className="text-white">assert result.latency_ms &lt;= 500</p>
              <p className="text-white">assert result.audit_logged == True</p>
            </div>

            {/* Text */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Why We Exist</h2>
              <div className="space-y-4 text-gray-600 text-sm leading-relaxed">
                <p>
                  Most enterprise AI projects fail not because of the technology — but because the people building them don&apos;t understand the operational reality of banking and retail at scale.
                </p>
                <p>
                  SupraCloud was founded to fix that. We design AI agents for the realities of regulated work: compliance reviews, security audits, integration constraints and real query volumes.
                </p>
                <p>
                  Every engagement is scoped by an engineer, built by engineers, and delivered with the same rigour we&apos;d apply to our own systems. No overselling.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Pillars */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-600 mb-3">What We Do</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Three Capabilities, One Partner</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((p) => (
              <div key={p.title} className="bg-white rounded-xl p-7 border border-slate-100 shadow-sm flex flex-col">
                <div className="w-11 h-11 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center mb-4">
                  {p.icon}
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-2">{p.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed flex-1">{p.desc}</p>
                <Link href={p.href} className="inline-flex items-center gap-1 mt-5 text-xs font-semibold text-emerald-600 hover:text-emerald-700 transition-colors">
                  Learn more <ArrowRight size={12} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-600 mb-3">How We Work</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v) => (
              <div key={v.title} className="bg-slate-50 rounded-xl p-8 border border-slate-100">
                <div className="mb-4">{v.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{v.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-16 bg-white" id="products">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-600 mb-3">What We Are Building</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Our Products</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRODUCTS.map((p) => (
              <div key={p.name} className="bg-slate-50 rounded-xl p-7 border border-slate-100 flex flex-col">
                {p.status && <p className="text-xs font-semibold text-emerald-700 mb-2"><span className="sr-only">Status: </span>{p.status}</p>}
                <h3 className="text-base font-bold text-gray-900 mb-2">{p.name}</h3>
                <p className="text-sm text-gray-500 leading-relaxed flex-1">{p.summary}</p>
                {p.id === "ira-care" && (
                  <Link href="/solutions/care" className="inline-flex items-center gap-1 mt-5 text-xs font-semibold text-emerald-600 hover:text-emerald-700 transition-colors">
                    Explore IRA CARE <ArrowRight size={12} />
                  </Link>
                )}
                {p.link && (
                  <a href={p.link.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 mt-5 text-xs font-semibold text-emerald-600 hover:text-emerald-700 transition-colors">
                    {p.link.label} <ArrowRight size={12} />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-slate-50" id="team">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-600 mb-3">Who We Are</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Our Team</h2>
            <p className="mt-3 text-sm text-gray-500">Our three founding members are equal co-founders.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FOUNDERS.map((f) => (
              <div key={f.name} className="bg-white rounded-xl p-7 border border-slate-100 shadow-sm flex flex-col">
                <h3 className="text-base font-bold text-gray-900">{f.name}</h3>
                <p className="text-xs font-semibold text-emerald-700 mt-1 mb-3">{f.title}</p>
                <p className="text-sm text-gray-500 leading-relaxed flex-1">{f.bio}</p>
                <a href={f.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 mt-5 text-xs font-semibold text-emerald-600 hover:text-emerald-700 transition-colors">
                  LinkedIn profile <ArrowRight size={12} />
                </a>
              </div>
            ))}
          </div>
          <p className="mt-10 text-center text-xs text-gray-500">{LEGAL_LINE}</p>
        </div>
      </section>

      {/* CTA */}
      <section style={{ backgroundColor: "#0A192F" }} className="py-16 text-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">Ready to Talk?</h2>
          <p className="text-slate-300 mb-8">Book a 30-minute discovery call. Engineer-led, no sales pressure — just an honest conversation about what you need and whether we can deliver it.</p>
          <Link
            href="/book"
            className="inline-block px-8 py-3.5 rounded-md text-base font-semibold text-white bg-emerald-500 hover:bg-emerald-600 transition-colors"
          >
            Book a Discovery Call
          </Link>
        </div>
      </section>
    </div>
  );
}
