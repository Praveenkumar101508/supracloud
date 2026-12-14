import { COMPANY, FOUNDERS, LEGAL_LINE, PRODUCTS, TITLE } from "@/lib/site";

describe("company", () => {
  it("uses the details from the Certificate of Incorporation", () => {
    expect(COMPANY.legalName).toBe("SupraCloud Limited");
    expect(COMPANY.number).toBe("17614068");
    expect(COMPANY.incorporated).toBe("2026-12-02");
  });

  it("shows the legal line UK company law requires", () => {
    expect(LEGAL_LINE).toBe(
      "SupraCloud Limited. Registered in England and Wales, company number 17614068. Registered office: 68 Creighton Avenue, Upton Park, London E6 3DS",
    );
  });

  it("uses the agreed contact details", () => {
    expect(COMPANY.email).toBe("rk@supracloud.co.uk");
    expect(COMPANY.whatsapp.link).toBe("https://wa.me/447776456694");
  });

  it("uses the agreed page title", () => {
    expect(TITLE).toBe("SupraCloud | Private, safety-first AI for care");
  });
});

describe("products", () => {
  it("lists IRA CARE, IRA and Matchr, in that order, with honest statuses", () => {
    expect(PRODUCTS.map((p) => `${p.name}: ${p.status}`)).toEqual([
      "IRA CARE: Prototype, lab-tested",
      "IRA: In development",
      "Matchr: Live",
    ]);
  });

  it("says IRA CARE is not a medical device and has not been trialled", () => {
    const text = PRODUCTS[0].points.join(" ");
    expect(text).toMatch(/not a medical device and is not clinically validated/);
    expect(text).toMatch(/No real-world trial has run yet/);
  });

  it("states the fall result with the agreed framing", () => {
    expect(PRODUCTS[0].points).toContain(
      "In lab testing on a public dataset it was never trained on (UMAFall), our fall-detection model caught 200 of 208 simulated falls. Reducing false alarms is our next step.",
    );
  });
});

describe("founders", () => {
  it("names the three co-founders with their agreed titles", () => {
    expect(FOUNDERS.map((f) => `${f.name}: ${f.title}`)).toEqual([
      "Venkata Sravani Perni: Co-Founder & CEO",
      "Praveen Kumar Kamineti: Co-Founder & CTO",
      "Uday Kumar Dandaveni: Co-Founder & Head of AI Safety",
    ]);
  });
});
