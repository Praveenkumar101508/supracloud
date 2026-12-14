import sitemap from "@/app/sitemap";

it("lists only the home page and the privacy notice", () => {
  expect(sitemap().map((e) => e.url)).toEqual([
    "https://supracloud.co.uk/",
    "https://supracloud.co.uk/privacy",
  ]);
});
