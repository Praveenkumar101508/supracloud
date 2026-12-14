import { COMPANY, FOUNDERS, PRINCIPLES, PRODUCTS } from "@/lib/site";

function SectionHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="mb-8 scroll-mt-6 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
      {children}
    </h2>
  );
}

const button =
  "inline-flex min-h-12 items-center justify-center rounded-xl px-6 py-3 text-lg font-semibold transition-colors";

export default function Home() {
  return (
    <>
      <section aria-labelledby="hero-title" className="bg-teal-soft">
        <div className="mx-auto max-w-5xl px-5 py-20 sm:py-28">
          <h1 id="hero-title" className="text-5xl font-bold tracking-tight text-ink sm:text-6xl">
            SupraCloud
          </h1>
          <p className="mt-6 max-w-3xl text-2xl leading-relaxed text-ink">
            We build private, safety-first AI for people and organisations whose data must not
            leave their control, starting with care for older people.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="https://myiracare.co.uk" className={`${button} bg-teal text-white hover:bg-ink`}>
              Discover IRA CARE
            </a>
            <a href="#contact" className={`${button} border-2 border-teal bg-card text-teal hover:bg-paper`}>
              Contact us
            </a>
          </div>
        </div>
      </section>

      <section aria-labelledby="products" className="mx-auto max-w-5xl px-5 pt-20">
        <SectionHeading id="products">Our products</SectionHeading>
        <ul className="grid gap-6 md:grid-cols-2">
          {PRODUCTS.map((p, i) => (
            <li
              key={p.id}
              className={`flex flex-col rounded-2xl border border-line bg-card p-7 ${i === 0 ? "md:col-span-2 md:p-10" : ""}`}
            >
              <p className="mb-4 self-start rounded-full bg-teal-soft px-3 py-1 text-base font-semibold text-teal">
                <span className="sr-only">Status: </span>
                {p.status}
              </p>
              <h3 className="text-2xl font-bold text-ink">{p.name}</h3>
              <p className="mt-3 text-lg text-ink">{p.summary}</p>
              <ul
                className={`mt-4 list-disc space-y-2 pl-5 text-lg text-muted ${i === 0 ? "md:columns-2 md:gap-10 md:space-y-0 [&>li]:mb-3 [&>li]:break-inside-avoid" : ""}`}
              >
                {p.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              {p.link && (
                <a href={p.link.href} className="mt-auto pt-6 text-lg font-semibold text-teal underline">
                  {p.link.label}
                </a>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="how-we-build" className="mx-auto max-w-5xl px-5 pt-20">
        <SectionHeading id="how-we-build">How we build</SectionHeading>
        <ul className="grid gap-6 md:grid-cols-3">
          {PRINCIPLES.map((p) => (
            <li key={p.title} className="rounded-2xl border border-line bg-card p-7">
              <h3 className="text-xl font-bold text-ink">{p.title}</h3>
              <p className="mt-3 text-lg text-muted">{p.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="team" className="mx-auto max-w-5xl px-5 pt-20">
        <SectionHeading id="team">Team</SectionHeading>
        <p className="-mt-4 mb-8 text-lg text-muted">
          Our three founding members are equal co-founders.
        </p>
        <ul className="grid gap-6 md:grid-cols-3">
          {FOUNDERS.map((f) => (
            <li key={f.name} className="rounded-2xl border border-line bg-card p-7">
              <div
                aria-hidden="true"
                className="mb-5 grid h-16 w-16 place-items-center rounded-full bg-teal text-xl font-bold text-white"
              >
                {f.initials}
              </div>
              <h3 className="text-xl font-bold text-ink">{f.name}</h3>
              <p className="mt-1 text-lg font-semibold text-teal">{f.title}</p>
              <p className="mt-3 text-lg text-muted">{f.bio}</p>
              <a href={f.linkedin} className="mt-4 inline-block text-lg font-semibold text-teal underline">
                LinkedIn<span className="sr-only"> profile of {f.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="contact" className="mx-auto max-w-5xl px-5 pt-20">
        <SectionHeading id="contact">Contact</SectionHeading>
        <div className="rounded-2xl border border-line bg-card p-7 sm:p-10">
          <p className="text-lg text-ink">Email us, or send us a message on WhatsApp.</p>
          <div className="mt-6 flex flex-wrap gap-4">
            <a href={`mailto:${COMPANY.email}`} className={`${button} bg-teal text-white hover:bg-ink`}>
              {COMPANY.email}
            </a>
            <a
              href={COMPANY.whatsapp.link}
              className={`${button} border-2 border-teal bg-card text-teal hover:bg-paper`}
            >
              WhatsApp {COMPANY.whatsapp.display}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
