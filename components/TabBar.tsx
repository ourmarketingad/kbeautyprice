"use client";
// 휴대폰 하단 탭. 시술·칼럼 상세에서는 상담 버튼(QuoteBar)이 그 자리를 쓴다. PC에서는 숨긴다.
import { usePathname } from "next/navigation";
import ChromeLink from "@/components/ChromeLink";
import { Icon } from "@/components/Icons";
import { CHROME, chromeHref, chromeLang } from "@/data/chrome";

const TABS = [
  ["/", "home", "home"],
  ["/treatments", "prices", "price"],
  ["/guides", "guides", "guide"],
  ["/hospitals", "clinics", "clinic"],
] as const;

export default function TabBar() {
  const path = usePathname();
  const lang = chromeLang(path);
  if (/^\/(treatments|guides)\/./.test(path)) return null;
  return (
    <nav className="tab-bar" aria-label="Main tabs">
      {TABS.map(([href, label, icon]) => {
        const on = href === "/" ? path === "/" : path.startsWith(chromeHref(lang, href).href);
        return (
          <ChromeLink key={href} lang={lang} href={href} current={on}>
            <Icon name={icon} />
            {CHROME[lang][label]}
          </ChromeLink>
        );
      })}
    </nav>
  );
}
