// 언어 고르기 메뉴. 여섯 언어 모두 시술별 가격 목록이 있어 거기로 보낸다.
// 브라우저로 내려가는 파일이라 data/i18n.ts(큰 사전)를 불러오지 않는다. 언어 목록은 data/chrome.ts 와 같아야 한다.
import type { ChromeLang } from "@/data/chrome";

export const LANG_CHOICES: { l: ChromeLang; label: string; word: string; href: string }[] = [
  { l: "en", label: "English", word: "Language", href: "/treatments" },
  { l: "ja", label: "日本語", word: "言語", href: "/ja/treatments" },
  { l: "zh-Hant", label: "繁體中文", word: "語言", href: "/zh-Hant/treatments" },
  { l: "zh-Hans", label: "简体中文", word: "语言", href: "/zh-Hans/treatments" },
  { l: "es", label: "Español", word: "Idioma", href: "/es/treatments" },
  { l: "id", label: "Bahasa Indonesia", word: "Bahasa", href: "/id/treatments" },
  { l: "ko", label: "한국어", word: "언어", href: "/ko/treatments" },
];
