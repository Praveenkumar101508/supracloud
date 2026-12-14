import type { Metadata } from "next";
import BankingClient from "./BankingClient";

export const metadata: Metadata = {
  title: "Banking AI Agents | SupraCloud",
  description:
    "AI agents for financial services, designed with UK GDPR and FCA expectations in mind. Autonomous L1/L2 support, fraud detection, and KYC/AML automation, engineered for sub-200ms latency targets.",
  openGraph: {
    title: "Banking AI Agents — Secure, Compliance-Aware, Built for Low Latency | SupraCloud",
    description:
      "Autonomous AI agents for UK banking: L1/L2 support, real-time fraud flagging and KYC/AML automation, designed with FCA expectations in mind. Book a discovery call.",
    url: "https://supracloud.co.uk/solutions/banking",
    siteName: "SupraCloud",
    locale: "en_GB",
  },
  alternates: { canonical: "https://supracloud.co.uk/solutions/banking" },
};

export default function BankingPage() {
  return <BankingClient />;
}
