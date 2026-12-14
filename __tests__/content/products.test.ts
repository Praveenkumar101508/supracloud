import { PRODUCTS, TEAM, productFactsForAssistant } from "@/lib/products";

describe("products", () => {
  it("lists Matchr as the only live product", () => {
    expect(PRODUCTS.filter((p) => p.status === "live").map((p) => p.name)).toEqual(["Matchr"]);
  });

  it("lists IRA and IRA CARE as in development", () => {
    const dev = PRODUCTS.filter((p) => p.status === "in-development").map((p) => p.name);
    expect(dev).toEqual(["IRA", "IRA CARE"]);
  });

  it("says IRA CARE is not a medical device", () => {
    const care = PRODUCTS.find((p) => p.slug === "ira-care")!;
    expect(care.notYet.join(" ")).toMatch(/not a medical device/);
  });

  it("names the team", () => {
    expect(TEAM.map((m) => `${m.name}: ${m.role}`)).toEqual([
      "Sravani Perni: Founder & CEO",
      "Praveen Kumar Kamineti: Technical Lead",
      "Uday Kumar Dandaveni: Technical Lead",
    ]);
  });

  it("gives the assistant every product and team member", () => {
    const facts = productFactsForAssistant();
    for (const p of PRODUCTS) expect(facts).toContain(p.name);
    for (const m of TEAM) expect(facts).toContain(m.name);
  });
});

describe("company", () => {
  it("uses the details from the Certificate of Incorporation", () => {
    const { COMPANY, COMPANY_LINE } = jest.requireActual("@/lib/products");
    expect(COMPANY.legalName).toBe("SupraCloud Limited");
    expect(COMPANY.number).toBe("17614068");
    expect(COMPANY_LINE).toBe("SupraCloud Limited, registered in England and Wales, company number 17614068");
  });
});
