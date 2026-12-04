"use client";
// 주소의 언어(/ja, /zh-Hant …)를 문서 언어로 적는다. 전에는 모든 언어판이 영어 문서로 표시됐다(2026-12-05).
import { usePathname } from "next/navigation";
import { htmlLangOf, langOfPath } from "@/lib/nav-i18n";

export default function LangHtml({ children }: { children: React.ReactNode }) {
  return <html lang={htmlLangOf(langOfPath(usePathname() || "/"))}>{children}</html>;
}
