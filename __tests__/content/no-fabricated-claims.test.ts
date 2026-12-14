/**
 * Guards against untrue content creeping back onto the site. SupraCloud has no
 * clients, case studies, testimonials, statistics or certifications to show, and
 * the old placeholder site (banking agents, "Nova", a made-up founder) is gone.
 * If one of these ever becomes true, remove it from this list in the same change
 * that adds the evidence.
 */
import fs from "fs";
import path from "path";

const ROOTS = ["app", "lib", "public"].filter((d) => fs.existsSync(d));
const EXTENSIONS = new Set([".ts", ".tsx", ".js", ".css", ".html", ".json", ".txt", ".svg"]);

const FORBIDDEN = [
  /Ravindra/i, /\bNova\b/, /HSBC/i, /Barclays/i, /Lloyds/i, /Monzo/i, /Tesco/i, /Sainsbury/i,
  /Starling/i, /Revolut/i, /\bFCA\b/, /ISO ?27001/i, /SOC ?2/i, /\bPCI\b/, /deflection/i,
  /\bCSAT\b/, /testimonial/i, /case stud/i, /Trusted by/i, /Banking (&|and) Retail/i,
  /GDPR Ready/i, /OWASP/i, /uptime/i, /£2B/, /regulator audit/i, /Tier-1/i, /FTSE/i,
  /ROI calculator/i, /staffing/i, /talent programme/i, /\bex-IBM\b/i,
  /revolutionary/i, /world-leading/i, /guaranteed/i,
];

function files(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name);
    if (d.isDirectory()) return files(p);
    return EXTENSIONS.has(path.extname(d.name)) ? [p] : [];
  });
}

describe("site content", () => {
  const all = ROOTS.flatMap(files);

  it("scans the site's source files", () => {
    expect(all.length).toBeGreaterThan(5);
  });

  it.each(FORBIDDEN.map((re) => [re.source, re]))("never says %s", (_src, re) => {
    const hits = all.filter((f) => (re as RegExp).test(fs.readFileSync(f, "utf8")));
    expect(hits).toEqual([]);
  });
});
