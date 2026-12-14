import type { Metadata } from "next";
import { ADDRESS_LINE, COMPANY } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy notice",
  description: "How SupraCloud Limited uses the personal data you send us, and your rights under UK GDPR.",
  alternates: { canonical: "/privacy" },
};

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-12 mb-4 text-2xl font-bold text-ink">{children}</h2>;
}

const link = "font-semibold text-teal underline";

export default function PrivacyPage() {
  const mail = <a href={`mailto:${COMPANY.email}`} className={link}>{COMPANY.email}</a>;
  return (
    <article className="mx-auto max-w-3xl px-5 py-16 text-lg text-ink">
      <h1 className="text-4xl font-bold tracking-tight">Privacy notice</h1>
      <p className="mt-3 text-muted">Last updated: 14 December 2026</p>

      <H2>Who we are</H2>
      <p>
        {COMPANY.legalName} (&ldquo;SupraCloud&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) is the
        controller of the personal data described in this notice. We are registered in{" "}
        {COMPANY.jurisdiction}, company number {COMPANY.number}. Our registered office is{" "}
        {ADDRESS_LINE}. You can contact us at {mail}.
      </p>

      <H2>What we collect</H2>
      <p>This website has no forms, no accounts, no analytics and no tracking cookies. We collect:</p>
      <ul className="mt-4 list-disc space-y-3 pl-6">
        <li>
          <strong>Messages you send us.</strong> If you email us or message us on WhatsApp, we receive
          your name, your email address or phone number, and whatever you choose to write.
        </li>
        <li>
          <strong>Basic technical data.</strong> Like any website, our hosting provider (Vercel)
          receives technical details of each visit, such as your IP address and browser type, to
          deliver the site and protect it from abuse.
        </li>
      </ul>

      <H2>Why we use it</H2>
      <p>
        We use your messages only to read them and reply to you. Our lawful basis is legitimate
        interests (UK GDPR Article 6(1)(f)): answering people who contact us. Technical data is used
        only to run and secure the website, on the same basis. We do not sell your data or use it
        for marketing.
      </p>

      <H2>Who else handles it</H2>
      <ul className="list-disc space-y-3 pl-6">
        <li>Our email provider stores the emails you send us.</li>
        <li>
          If you use WhatsApp, Meta handles your messages under WhatsApp&rsquo;s own terms and
          privacy policy.
        </li>
        <li>
          Vercel hosts this website and may process technical data outside the UK, including in the
          United States, under its own data protection terms.
        </li>
      </ul>

      <H2>How long we keep it</H2>
      <p>
        We keep messages for up to 2 years after our last contact with you, then delete them, unless
        we need to keep them longer to meet a legal obligation. You can ask us to delete them sooner.
        Technical data is kept by Vercel for the limited period its service sets.
      </p>

      <H2>Your rights</H2>
      <p>Under UK data protection law you have the right to:</p>
      <ul className="mt-4 list-disc space-y-2 pl-6">
        <li>ask for a copy of the personal data we hold about you;</li>
        <li>ask us to correct it if it is wrong;</li>
        <li>ask us to delete it;</li>
        <li>ask us to restrict how we use it;</li>
        <li>object to how we use it.</li>
      </ul>
      <p className="mt-4">
        To use any of these rights, email {mail}. We will reply within one month.
      </p>

      <H2>Complaints</H2>
      <p>
        If you are unhappy with how we have handled your data, please tell us first at {mail}. You
        also have the right to complain to the Information Commissioner&rsquo;s Office (ICO), the
        UK&rsquo;s data protection regulator:{" "}
        <a href="https://ico.org.uk/make-a-complaint/" className={link}>ico.org.uk/make-a-complaint</a>{" "}
        or 0303 123 1113.
      </p>

      <H2>Contact us</H2>
      <address className="not-italic">
        {COMPANY.legalName}
        <br />
        {ADDRESS_LINE}
        <br />
        {mail}
      </address>
    </article>
  );
}
