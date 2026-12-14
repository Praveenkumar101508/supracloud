import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import AboutPage from "@/app/about/page";
import PrivacyPage from "@/app/privacy/page";
import TermsPage from "@/app/terms/page";
import NotFound from "@/app/not-found";

jest.mock("next/link", () => {
  return function MockLink({ href, children, ...props }: { href: string; children: React.ReactNode }) {
    return <a href={href} {...props}>{children}</a>;
  };
});

describe("About page", () => {
  it.each(["Venkata Sravani Perni", "Praveen Kumar Kamineti", "Uday Kumar Dandaveni"])("shows %s", (name) => {
    render(<AboutPage />);
    expect(screen.getByText(name)).toBeInTheDocument();
  });

  it.each(["IRA CARE", "IRA", "Matchr"])("shows product %s", (name) => {
    render(<AboutPage />);
    expect(screen.getByRole("heading", { name })).toBeInTheDocument();
  });

  it("shows the company number", () => {
    render(<AboutPage />);
    expect(screen.getByText(/17614068/)).toBeInTheDocument();
  });
});

describe("Legal pages", () => {
  it("privacy page names the contact address and ICO", () => {
    const { container } = render(<PrivacyPage />);
    expect(container.textContent).toMatch(/rk@supracloud\.co\.uk/);
    expect(container.textContent).toMatch(/ico\.org\.uk/);
  });

  it("terms page names the company", () => {
    const { container } = render(<TermsPage />);
    expect(container.textContent).toMatch(/SupraCloud Limited/);
    expect(container.textContent).toMatch(/17614068/);
  });

  it("404 page links home", () => {
    render(<NotFound />);
    expect(screen.getByRole("link", { name: /home page/i })).toHaveAttribute("href", "/");
  });
});
