import type { Metadata } from "next";
import CareClient from "./CareClient";

export const metadata: Metadata = {
  title: "IRA CARE: Private AI for Older People",
  description:
    "IRA CARE is a check-in companion watch for older people living alone or in care homes. It detects possible falls and escalates to family, then carers, then the care organisation. Not a medical device.",
  openGraph: {
    title: "IRA CARE: Private AI for Older People | SupraCloud",
    description:
      "A check-in companion watch that detects possible falls and asks before alerting family and carers. Not a medical device.",
    url: "https://supracloud.co.uk/solutions/care",
    siteName: "SupraCloud",
    locale: "en_GB",
  },
  alternates: { canonical: "https://supracloud.co.uk/solutions/care" },
};

export default function CarePage() {
  return <CareClient />;
}
