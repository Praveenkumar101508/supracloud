import type { Metadata } from "next";
import ContactForm from "@/app/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with SupraCloud about Matchr, IRA, IRA CARE or working with us.",
  openGraph: {
    title: "Contact",
    description: "Get in touch with SupraCloud about Matchr, IRA, IRA CARE or working with us.",
    url: "https://supracloud.co.uk/contact",
    siteName: "SupraCloud",
    locale: "en_GB",
  },
  alternates: { canonical: "https://supracloud.co.uk/contact" },
};

export default function ContactPage() {
  return <ContactForm />;
}
