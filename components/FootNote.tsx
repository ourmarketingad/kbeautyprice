"use client";
// 바닥글 안내 문장만 그 언어로 먼저 보여 준다. 사업자 정보와 약관 링크는 영어 그대로 둔다.
import { usePathname } from "next/navigation";
import { htmlLangOf, langOfPath, NAV } from "@/lib/nav-i18n";

export default function FootNote() {
  const l = langOfPath(usePathname() || "/");
  return NAV[l].note ? <p lang={htmlLangOf(l)}>{NAV[l].note}</p> : null;
}
