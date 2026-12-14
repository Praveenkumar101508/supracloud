import sitemap from "@/app/sitemap";

describe("Sitemap", () => {
  const paths = sitemap().map((entry) => new URL(entry.url).pathname);

  it.each(["/", "/matchr", "/ira", "/ira-care", "/about", "/contact", "/security", "/privacy", "/terms"])(
    "includes %s",
    (path) => {
      expect(paths).toContain(path);
    }
  );

  it.each(["/pricing", "/solutions/banking", "/services/staffing", "/talent/programs", "/case-studies", "/portal"])(
    "no longer lists the removed page %s",
    (path) => {
      expect(paths).not.toContain(path);
    }
  );
});
