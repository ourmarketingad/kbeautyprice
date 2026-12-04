"use client";
import Link from "next/link";
import { chromeHref, type ChromeLang } from "@/data/chrome";

// 메뉴·바닥글 링크. 그 언어 판이 없는 쪽은 영어로 가고 「EN」을 붙인다.
export default function ChromeLink({
  lang,
  href,
  className,
  current,
  children,
}: {
  lang: ChromeLang;
  href: string;
  className?: string;
  current?: boolean;
  children: React.ReactNode;
}) {
  const to = chromeHref(lang, href);
  return (
    <Link
      href={to.href}
      className={className}
      hrefLang={to.en ? "en" : undefined}
      aria-current={current ? "page" : undefined}
    >
      {children}
      {to.en ? <small className="to-en"> EN</small> : null}
    </Link>
  );
}
