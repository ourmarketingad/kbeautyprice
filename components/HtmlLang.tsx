"use client";
// 쪽 전체의 언어 표시(<html lang>). 첫 주소 칸이 언어면 그 언어로 둔다.
import { usePathname } from "next/navigation";
import { chromeLang } from "@/data/chrome";

export default function HtmlLang({ children }: { children: React.ReactNode }) {
  return <html lang={chromeLang(usePathname())}>{children}</html>;
}
