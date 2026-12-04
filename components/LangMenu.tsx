"use client";
// 언어 고르기. 여섯 언어 모두 시술별 가격 목록이 있어 거기로 보낸다.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { LANG_CHOICES } from "@/lib/nav-i18n";

export default function LangMenu() {
  const path = usePathname() || "/";
  const now = LANG_CHOICES.find((c) => c.l === path.split("/")[1]) ?? LANG_CHOICES[0];
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (ref.current) ref.current.open = false;
  }, [path]);
  useEffect(() => {
    const close = (e: Event) => {
      const d = ref.current;
      if (!d?.open) return;
      if (e instanceof KeyboardEvent) {
        if (e.key !== "Escape") return;
        d.open = false;
        d.querySelector("summary")?.focus();
      } else if (!d.contains(e.target as Node)) d.open = false;
    };
    document.addEventListener("click", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", close);
    };
  }, []);

  return (
    <details className="lang-menu" ref={ref}>
      <summary aria-label={`${now.word}: ${now.label}`}>
        {now.label}
      </summary>
      <ul>
        {LANG_CHOICES.map(({ l, label, href }) => (
          <li key={l}>
            <Link href={href} lang={l} hrefLang={l} aria-current={l === now.l ? "true" : undefined}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
