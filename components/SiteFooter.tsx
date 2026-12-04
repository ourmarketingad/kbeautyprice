"use client";
import { usePathname } from "next/navigation";
import ChromeLink from "@/components/ChromeLink";
import { CHROME, chromeLang } from "@/data/chrome";

export function SkipLink() {
  return (
    <a className="skip" href="#main">
      {CHROME[chromeLang(usePathname())].skip}
    </a>
  );
}

export default function SiteFooter() {
  const lang = chromeLang(usePathname());
  const t = CHROME[lang];
  const links = [
    ["/about", t.about],
    ["/how-prices-work", t.how],
    ["/data", t.data],
    ["/submit", t.report],
    ["/for-clinics", t.forClinics],
    ["/privacy", t.privacy],
    ["/terms", t.terms],
  ];
  return (
    <footer className="site-foot">
      <div className="wrap">
        <div className="foot-links">
          {links.map(([href, label]) => (
            <ChromeLink key={href} lang={lang} href={href}>
              {label}
            </ChromeLink>
          ))}
        </div>
        <p>{t.note}</p>
        <p>{t.operator}</p>
        <p>
          12F Daeryung Seocho Tower, 327 Gangnam-daero, Seocho-gu, Seoul ·
          ourmarketingad@gmail.com
        </p>
      </div>
    </footer>
  );
}
