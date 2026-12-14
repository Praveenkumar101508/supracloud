import sitemap from "@/app/sitemap";

describe("Sitemap", () => {
  const paths = sitemap().map((e) => new URL(e.url).pathname);

  it.each(["/", "/solutions/care", "/about", "/pricing", "/solutions/banking", "/solutions/retail", "/book", "/privacy", "/terms", "/security"])(
    "includes %s",
    (p) => expect(paths).toContain(p),
  );

  it.each(["/case-studies", "/success-stories", "/projects", "/programs"])("does not include %s", (p) =>
    expect(paths).not.toContain(p),
  );
});
