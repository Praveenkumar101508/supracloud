import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Security",
  description:
    "How SupraCloud's products protect people's data: local-first IRA, consent-first IRA CARE, and how to report a vulnerability.",
};

const SECTIONS = [
  {
    title: "IRA: your data stays on your machine",
    body: "IRA runs local models by default and keeps its memory in your own database. Web search and outside services are switched off until the owner turns them on, and a master switch stops any request leaving the machine without approval. Actions that matter wait for the owner, and each one is recorded in a ledger. In our own tests IRA refused 100 of 100 security test prompts.",
  },
  {
    title: "IRA CARE: consent first",
    body: "Nobody is monitored until they have agreed to it. Conversations stay private unless the person chooses to share them. Family members, carers and care organisations each see only what they have been given access to, and every access is written to a tamper-evident log.",
  },
  {
    title: "IRA CARE: access enforced by the database",
    body: "Who can see what is enforced by row-level security in PostgreSQL itself, and around 3,200 automated database tests check those rules on every change. Sign-in uses two steps.",
  },
  {
    title: "A safety audit carried into the code",
    body: "We audited IRA CARE against 47 safety and privacy risks and tracked each one into the code. Our latest count is 33 handled, 11 partly handled and none missing; the rest need a real watch or are not a code issue. We publish what is still open.",
  },
  {
    title: "This website",
    body: "Messages sent through our contact form are checked and rate-limited before they reach us, and we use them only to reply to you. Our privacy policy explains what we keep and for how long.",
  },
  {
    title: "Reporting a vulnerability",
    body: "If you find a security problem in this website or in any of our products, please email security@supracloud.co.uk. We will not take legal action against anyone who reports a problem to us in good faith.",
  },
];

export default function SecurityPage() {
  return (
    <main className="min-h-screen bg-[#050510] text-white">
      {/* Header */}
      <section className="relative py-28 px-4 text-center border-b border-white/[0.06]">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(0,245,255,0.07) 0%, transparent 70%)",
          }}
        />
        <div className="relative max-w-3xl mx-auto">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-6 text-[10px] font-bold tracking-wider uppercase"
            style={{
              background: "rgba(0,245,255,0.08)",
              color: "#00F5FF",
              border: "1px solid rgba(0,245,255,0.2)",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#00F5FF]" />
            Security &amp; Trust
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-5">
            Privacy and safety,{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #00F5FF 0%, #8B5CF6 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              in the code.
            </span>
          </h1>
          <p className="text-white/45 text-lg max-w-2xl mx-auto leading-relaxed">
            What our products actually do to protect the people who use them.
            Everything here is built and tested; anything still unproven is
            listed on each product&apos;s page.
          </p>
        </div>
      </section>

      {/* Sections */}
      <section className="py-24 px-4">
        <div className="max-w-3xl mx-auto space-y-12">
          {SECTIONS.map((s, i) => (
            <div
              key={s.title}
              className="flex gap-6 pb-12"
              style={{
                borderBottom:
                  i < SECTIONS.length - 1
                    ? "1px solid rgba(255,255,255,0.05)"
                    : "none",
              }}
            >
              <div
                className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black mt-0.5"
                style={{
                  background: "rgba(0,245,255,0.08)",
                  color: "#00F5FF",
                  border: "1px solid rgba(0,245,255,0.18)",
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </div>
              <div>
                <h2 className="text-lg font-bold text-white mb-3">{s.title}</h2>
                <p className="text-white/50 leading-relaxed text-sm">{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section
        className="py-16 px-4 text-center border-t"
        style={{ borderColor: "rgba(255,255,255,0.06)" }}
      >
        <div className="max-w-xl mx-auto">
          <p className="text-white/35 text-sm mb-2">Security enquiries</p>
          <a
            href="mailto:security@supracloud.co.uk"
            className="text-[#00F5FF] font-semibold hover:opacity-80 transition-opacity"
          >
            security@supracloud.co.uk
          </a>
        </div>
      </section>
    </main>
  );
}
