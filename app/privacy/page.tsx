import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy notice",
  description:
    "How SupraCloud Limited uses the personal data you share with us, and your rights under UK GDPR.",
  alternates: { canonical: "/privacy" },
};

const EMAIL = "rk@supracloud.co.uk";

function Mail() {
  return (
    <a href={`mailto:${EMAIL}`} className="text-emerald-700 font-semibold hover:underline">
      {EMAIL}
    </a>
  );
}

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="text-base font-semibold text-gray-900 mb-3">{children}</h2>;
}

export default function PrivacyPage() {
  return (
    <div className="bg-slate-50 py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Privacy notice</h1>
          <p className="text-sm text-slate-500">Last updated: 14 December 2026</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-8 space-y-10 text-sm text-gray-700 leading-relaxed">
          <section>
            <H2>1. Who we are</H2>
            <p>
              SupraCloud Limited (&ldquo;SupraCloud&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) is the
              controller of the personal data described in this notice. We are registered in England and
              Wales, company number 17614068. Our registered office is 68 Creighton Avenue, Upton Park,
              London E6 3DS. You can contact us at <Mail />.
            </p>
          </section>

          <section>
            <H2>2. What we collect</H2>
            <ul className="space-y-3 list-disc pl-5 marker:text-emerald-500">
              <li>
                <strong className="text-gray-900">Forms you fill in.</strong> When you use our contact,
                booking or application forms, we receive what you enter, such as your name, email
                address, company, phone number and message.
              </li>
              <li>
                <strong className="text-gray-900">Bookings.</strong> If you book a call, we receive the
                time you choose and your contact details so we can send a calendar invitation.
              </li>
              <li>
                <strong className="text-gray-900">Conversations with Nova.</strong> Nova is our website
                assistant. If you chat with it, by text or by voice, we receive what you type or say and
                Nova&rsquo;s replies, and any contact details you choose to give. Voice is turned into
                text by your own browser.
              </li>
              <li>
                <strong className="text-gray-900">Messages you send us.</strong> If you email us or
                message us on WhatsApp, we receive your contact details and whatever you write.
              </li>
              <li>
                <strong className="text-gray-900">Payments.</strong> If you pay for a programme, our
                payment provider (Stripe) handles your card details. We do not see or store your full
                card number.
              </li>
              <li>
                <strong className="text-gray-900">Analytics, only if you accept.</strong> If you accept
                analytics cookies in our cookie banner, we use PostHog to record which pages are visited
                and how the site is used. If you decline, no analytics cookies are set.
              </li>
              <li>
                <strong className="text-gray-900">Basic technical data.</strong> Like any website, our
                hosting provider (Vercel) receives technical details of each visit, such as your IP
                address and browser type, to deliver the site and protect it from abuse.
              </li>
            </ul>
          </section>

          <section>
            <H2>3. Why we use it</H2>
            <p>
              We use your information to reply to you, arrange and hold calls, assess applications,
              provide the services you ask for and take payment for them, and run and secure the
              website. Our lawful bases are: taking steps at your request before a contract, and
              performing a contract (bookings, applications, programmes, payments); legitimate
              interests (answering enquiries, running and securing the site); and your consent
              (analytics cookies, which you can withdraw at any time by clearing this site&rsquo;s
              data in your browser). We do not sell your data.
            </p>
          </section>

          <section>
            <H2>4. Who else handles it</H2>
            <ul className="space-y-3 list-disc pl-5 marker:text-emerald-500">
              <li>Vercel hosts this website.</li>
              <li>Resend delivers the emails our forms send.</li>
              <li>Google Calendar holds call bookings.</li>
              <li>Supabase stores Nova conversations and enquiries.</li>
              <li>Anthropic and Google (Gemini) process Nova chat messages to write its replies.</li>
              <li>Stripe processes payments.</li>
              <li>PostHog provides analytics, only if you accept analytics cookies.</li>
              <li>
                Our email provider stores emails you send us, and Meta handles WhatsApp messages under
                WhatsApp&rsquo;s own terms.
              </li>
            </ul>
            <p className="mt-3">
              Some of these providers may process data outside the UK, including in the United States,
              under their own data protection terms and safeguards.
            </p>
          </section>

          <section>
            <H2>5. How long we keep it</H2>
            <p>
              We keep enquiries, bookings, applications and Nova conversations for up to 2 years after
              our last contact with you, then delete them, unless we need to keep them longer to meet a
              legal obligation (for example, payment records for accounting). You can ask us to delete
              them sooner.
            </p>
          </section>

          <section>
            <H2>6. Your rights</H2>
            <p>Under UK data protection law you have the right to:</p>
            <ul className="mt-3 space-y-2 list-disc pl-5 marker:text-emerald-500">
              <li>ask for a copy of the personal data we hold about you;</li>
              <li>ask us to correct it if it is wrong;</li>
              <li>ask us to delete it;</li>
              <li>ask us to restrict how we use it;</li>
              <li>object to how we use it;</li>
              <li>withdraw your consent at any time, where we rely on consent.</li>
            </ul>
            <p className="mt-3">
              To use any of these rights, email <Mail />. We will reply within one month.
            </p>
          </section>

          <section>
            <H2>7. Complaints</H2>
            <p>
              If you are unhappy with how we have handled your data, please tell us first at <Mail />.
              You also have the right to complain to the Information Commissioner&rsquo;s Office (ICO),
              the UK&rsquo;s data protection regulator:{" "}
              <a
                href="https://ico.org.uk/make-a-complaint/"
                className="text-emerald-700 font-semibold hover:underline"
              >
                ico.org.uk/make-a-complaint
              </a>{" "}
              or 0303 123 1113.
            </p>
          </section>

          <section>
            <H2>8. Contact us</H2>
            <address className="not-italic">
              SupraCloud Limited
              <br />
              68 Creighton Avenue, Upton Park, London E6 3DS
              <br />
              <Mail />
            </address>
          </section>
        </div>
      </div>
    </div>
  );
}
