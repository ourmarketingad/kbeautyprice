"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ChromeLink from "@/components/ChromeLink";
import HeaderAuth from "@/components/HeaderAuth";
import { Logo } from "@/components/Icons";
import LangMenu from "@/components/LangMenu";
import { CHROME, chromeLang } from "@/data/chrome";

export default function SiteHeader() {
  // 첫 화면·가격 목록·시술 상세·칼럼 목록은 색 머리 띠(2026-11-06 시안 B 코랄 → 2026-12-04 먹색)
  const path = usePathname();
  const home =
    path === "/" || path === "/guides" || path.startsWith("/treatments");
  const lang = chromeLang(path);
  const t = CHROME[lang];
  return (
    <header className={home ? "site-head on-brand" : "site-head"}>
      <div className="site-head-in">
        <Link href="/" className="brand" aria-label="KBeautyPrice home">
          <Logo light={home} />
        </Link>
        <nav className="site-nav" aria-label="Main">
          <ChromeLink lang={lang} className="desk" href="/treatments">
            {t.prices}
          </ChromeLink>
          <ChromeLink lang={lang} className="desk" href="/guides">
            {t.guides}
          </ChromeLink>
          <ChromeLink lang={lang} className="desk" href="/glossary">
            {t.glossary}
          </ChromeLink>
          <ChromeLink lang={lang} className="desk" href="/magazine">
            {t.magazine}
          </ChromeLink>
          <ChromeLink lang={lang} className="desk" href="/clinics">
            {t.partners}
          </ChromeLink>
          <ChromeLink lang={lang} className="desk" href="/hospitals">
            {t.registered}
          </ChromeLink>
          <ChromeLink lang={lang} className="desk" href="/submit">
            {t.report}
          </ChromeLink>
          <HeaderAuth />
          <LangMenu />
        </nav>
      </div>
    </header>
  );
}
