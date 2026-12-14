import Link from "next/link";
import { COMPANY, LEGAL_LINE } from "@/lib/site";

const NAV = [
  { href: "/#products", label: "Products" },
  { href: "/#how-we-build", label: "How we build" },
  { href: "/#team", label: "Team" },
  { href: "/#contact", label: "Contact" },
];

export function Wordmark() {
  return (
    <span className="inline-flex items-center gap-3 text-2xl font-bold tracking-tight text-ink">
      <span
        aria-hidden="true"
        className="grid h-10 w-10 place-items-center rounded-xl bg-teal text-lg font-bold text-white"
      >
        S
      </span>
      SupraCloud
    </span>
  );
}

export function SiteHeader() {
  return (
    <header className="border-b border-line bg-paper">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-5">
        <Link href="/" aria-label="SupraCloud, home" className="rounded-xl">
          <Wordmark />
        </Link>
        <nav aria-label="Main">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-lg">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="font-medium text-ink underline-offset-4 hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-line bg-card">
      <div className="mx-auto max-w-5xl space-y-6 px-5 py-10 text-base text-muted">
        <ul className="flex flex-wrap gap-x-6 gap-y-2 font-medium">
          <li><Link href="/privacy" className="text-teal underline">Privacy notice</Link></li>
          <li><a href="https://myiracare.co.uk" className="text-teal underline">IRA CARE</a></li>
          <li><a href={`mailto:${COMPANY.email}`} className="text-teal underline">{COMPANY.email}</a></li>
          <li><a href={COMPANY.whatsapp.link} className="text-teal underline">WhatsApp {COMPANY.whatsapp.display}</a></li>
          <li><a href={COMPANY.linkedin} className="text-teal underline">LinkedIn</a></li>
        </ul>
        <p>{LEGAL_LINE}</p>
        <p>&copy; 2026 {COMPANY.legalName}</p>
      </div>
    </footer>
  );
}
