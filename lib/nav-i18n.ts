// 머리 메뉴·아래 탭·언어 고르기 문구. 그 언어판이 없는 화면은 영어 쪽으로 보낸다.
import { LOCALES, LOCALE_META, type Locale } from "@/data/i18n";

export type NavLang = Locale | "en";

export const langOfPath = (path: string): NavLang => {
  const s = path.split("/")[1];
  return (LOCALES as readonly string[]).includes(s) ? (s as Locale) : "en";
};

export const htmlLangOf = (l: NavLang) => (l === "en" ? "en" : LOCALE_META[l].htmlLang);

/** 언어별 글 목록·제휴 병원 목록이 있는 언어 */
const HAS: Record<"magazine" | "clinics", readonly NavLang[]> = {
  magazine: ["ja", "zh-Hant", "zh-Hans"],
  clinics: ["ja", "zh-Hant"],
};

export const hrefIn = (l: NavLang, section: "treatments" | "magazine" | "clinics") =>
  l === "en" || (section !== "treatments" && !HAS[section].includes(l)) ? `/${section}` : `/${l}/${section}`;

export const NAV: Record<NavLang, { home: string; prices: string; magazine: string; partners: string; language: string; note: string }> = {
  en: {
    home: "Home",
    prices: "Prices",
    magazine: "Magazine",
    partners: "Partner clinics",
    language: "Language",
    note: "",
  },
  ja: {
    home: "ホーム",
    prices: "料金",
    magazine: "マガジン",
    partners: "提携クリニック",
    language: "言語",
    note: "参考情報であり、見積もりや医療上の助言ではありません。KBeautyPriceは診断や施術の推薦をしません。画像は、クリニック提供と書かれたものを除き、素材写真またはイラストです。",
  },
  "zh-Hant": {
    home: "首頁",
    prices: "價格",
    magazine: "專欄",
    partners: "合作診所",
    language: "語言",
    note: "本站為參考資訊，不是報價，也不是醫療建議。KBeautyPrice 不做診斷，也不推薦療程。除標明由診所提供者外，圖片為素材照片或插圖。",
  },
  "zh-Hans": {
    home: "首页",
    prices: "价格",
    magazine: "专栏",
    partners: "合作诊所",
    language: "语言",
    note: "本站为参考信息，不是报价，也不是医疗建议。KBeautyPrice 不做诊断，也不推荐项目。除标明由诊所提供的以外，图片为素材照片或插图。",
  },
  es: {
    home: "Inicio",
    prices: "Precios",
    magazine: "Revista",
    partners: "Clínicas",
    language: "Idioma",
    note: "Información de referencia. No es un presupuesto ni un consejo médico. KBeautyPrice no diagnostica ni recomienda tratamientos. Salvo que se indique que las aporta la clínica, las imágenes son fotos de archivo o ilustraciones.",
  },
  id: {
    home: "Beranda",
    prices: "Harga",
    magazine: "Artikel",
    partners: "Klinik",
    language: "Bahasa",
    note: "Informasi referensi, bukan penawaran harga atau saran medis. KBeautyPrice tidak mendiagnosis atau merekomendasikan perawatan. Kecuali ditandai dari klinik, gambar adalah foto stok atau ilustrasi.",
  },
  ko: {
    home: "홈",
    prices: "가격",
    magazine: "매거진",
    partners: "제휴 병원",
    language: "언어",
    note: "참고 정보이며 견적이나 의학적 조언이 아닙니다. KBeautyPrice는 진단하거나 시술을 권하지 않습니다. 병원이 제공했다고 적힌 것 말고는 자료 사진이나 그림입니다.",
  },
};

export const LANG_CHOICES: { l: NavLang; label: string }[] = [
  { l: "en", label: "English" },
  ...LOCALES.map((l) => ({ l, label: LOCALE_META[l].label })),
];
