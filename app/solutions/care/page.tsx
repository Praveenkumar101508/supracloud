import type { Metadata } from "next";
import CareClient from "./CareClient";

export const metadata: Metadata = {
  title: "IRA CARE: Private AI for Older People | SupraCloud",
  description:
    "IRA CARE is a proactive AI companion watch for older people living alone or in care homes. A working prototype, tested in the lab. Not a medical device.",
  openGraph: {
    title: "IRA CARE: Private AI for Older People | SupraCloud",
    description:
      "A proactive AI companion watch that checks in, detects possible falls and asks before alerting family and carers. Prototype, lab-tested.",
    url: "https://supracloud.co.uk/solutions/care",
    siteName: "SupraCloud",
    locale: "en_GB",
  },
  alternates: { canonical: "https://supracloud.co.uk/solutions/care" },
};

export default function CarePage() {
  return <CareClient />;
}
