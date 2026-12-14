/**
 * Guards against fabricated claims creeping back onto the site. SupraCloud has
 * shipped Matchr and is building IRA and IRA CARE; it has no enterprise
 * clients, case studies, certifications, staffing service or training
 * programme. If one of these phrases is ever true, remove it from this list in
 * the same change that adds the evidence.
 */
import fs from "fs";
import path from "path";

const ROOTS = ["app", "lib"];
const EXTENSIONS = new Set([".ts", ".tsx", ".js"]);

const FORBIDDEN = [
  /Ravindra/i,
  /FCA[- ](aligned|ready|compliant)/i,
  /ISO 27001/i,
  /SOC ?2/i,
  /99\.9%/,
  /query deflection/i,
  /Tier-1 UK banks/i,
  /£2B\+/,
  /enterprise AI deployments/i,
  /passed regulator audits/i,
  /Banking AI Agents?/i,
  /IT Staffing/i,
  /Graduate Internship/i,
  /Talent Programme/i,
  /SupraCloud Ltd/,
  /Registered in England/i,
  /registered with the Information Commissioner/i,
  /ex-IBM/i,
  /security@supracloud/i,
];

function files(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name);
    if (d.isDirectory()) return files(p);
    return EXTENSIONS.has(path.extname(d.name)) ? [p] : [];
  });
}

describe("site content", () => {
  const all = ROOTS.flatMap((r) => files(path.join(process.cwd(), r)));

  it.each(FORBIDDEN.map((re) => [re.source, re] as const))("never says %s", (_label, re) => {
    const hits = all
      .filter((f) => re.test(fs.readFileSync(f, "utf8")))
      .map((f) => path.relative(process.cwd(), f));
    expect(hits).toEqual([]);
  });
});
