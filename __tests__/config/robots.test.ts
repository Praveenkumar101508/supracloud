import robots from "@/app/robots";

it("allows the whole site and points to the sitemap", () => {
  const r = robots();
  expect(r.sitemap).toBe("https://supracloud.co.uk/sitemap.xml");
  expect(r.rules).toEqual([{ userAgent: "*", allow: "/" }]);
});
