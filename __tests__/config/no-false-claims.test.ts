/**
 * Guard: the site must not show customers, results, certifications or
 * endorsements that SupraCloud does not have.
 */
import { readdirSync, readFileSync, statSync } from "fs";
import { join } from "path";

const ROOTS = ["app", "lib", "public"];
const SKIP = new Set(["node_modules", ".next"]);
// Files that mention these words only to forbid or deny them.
const ALLOW = [
  "app/api/agent/respond/route.ts",
  "app/components/VoiceAgent/agentPersonality.js",
  "app/components/VoiceAgent/useVoiceAgent.js",
];

const BANNED: RegExp[] = [
  /\b(HSBC|Barclays|Lloyds|Monzo|Tesco|Sainsbury'?s|Starling|Revolut|NatWest|Santander|Ocado|Waitrose)\b/,
  /Trusted by/i,
  /Proven in Production/i,
  /under NDA/i,
  /Live since/i,
  /£2B\+/,
  /12\+ enterprise/i,
  /regulator audits/i,
  /Numbers are audited/i,
  /ISO ?27001/,
  /\bSOC ?2\b/,
  /PCI[- ]DSS/,
  /\bOWASP\b/,
  /CPD Certified/i,
  /FCA[- ]Aligned/i,
  /FCA[- ]compliant/i,
  /Systems operational/i,
  /Done It Before/i,
  /99\.9\d*%/,
  /Tier-1 UK/i,
  /FTSE 250/i,
  /\bex-IBM\b/i,
];

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.(tsx?|jsx?|mjs|html|md|json|txt)$/.test(name)) out.push(p);
  }
  return out;
}

describe("no false claims", () => {
  const files = ROOTS.flatMap((r) => walk(r)).filter((f) => !ALLOW.includes(f));

  it.each(BANNED.map((r) => [r.source, r]))("%s does not appear", (_src, re) => {
    const hits = files.filter((f) => (re as RegExp).test(readFileSync(f, "utf8")));
    expect(hits).toEqual([]);
  });
});
