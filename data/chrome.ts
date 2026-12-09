// 모든 쪽에 나오는 메뉴·바닥글 문구. 영어가 아닌 쪽(/ja, /id …)에서 메뉴가 영어로 나오던 것을 고친다(2026-12-05).
// 브라우저로 내려가는 파일이라 data/i18n.ts(큰 사전)를 불러오지 않는다. 언어 목록은 i18n.ts 의 LOCALES 와 같아야 한다.

export type ChromeLang = "en" | "ja" | "zh-Hant" | "zh-Hans" | "es" | "id" | "ko";

const LANGS = ["ja", "zh-Hant", "zh-Hans", "es", "id", "ko"];

export function chromeLang(path: string | null): ChromeLang {
  const first = (path ?? "").split("/")[1] ?? "";
  return (LANGS.includes(first) ? first : "en") as ChromeLang;
}

// 그 언어 판이 있는 목록만 그 언어 주소로 보낸다. 나머지는 영어 쪽으로 가고 「EN」 표시가 붙는다.
const HAS: Record<string, string[]> = {
  "/treatments": LANGS,
  "/magazine": ["ja", "zh-Hant", "zh-Hans"],
  "/clinics": ["ja", "zh-Hant"],
};

export function chromeHref(lang: ChromeLang, href: string): { href: string; en: boolean } {
  if (lang === "en") return { href, en: false };
  if (HAS[href]?.includes(lang)) return { href: `/${lang}${href}`, en: false };
  return { href, en: true };
}

type Text = {
  skip: string;
  home: string;
  prices: string;
  guides: string;
  glossary: string;
  magazine: string;
  partners: string;
  registered: string;
  clinics: string;
  report: string;
  about: string;
  how: string;
  data: string;
  forClinics: string;
  privacy: string;
  terms: string;
  note: string;
  operator: string;
};

export const CHROME: Record<ChromeLang, Text> = {
  en: {
    skip: "Skip to content",
    home: "Home",
    prices: "Prices",
    guides: "Guides",
    glossary: "Glossary",
    magazine: "Magazine",
    partners: "Partner clinics",
    registered: "Registered clinics",
    clinics: "Clinics",
    report: "Report a price",
    about: "About",
    how: "How prices work",
    data: "Open data",
    forClinics: "For clinics",
    privacy: "Privacy",
    terms: "Terms",
    note: "Reference information, not a quote or medical advice. KBeautyPrice does not diagnose or recommend treatment. Photos are real: Seoul street photos, manufacturers' product photos, and clinic photos where marked. They do not show patients, treatment results or a specific clinic, unless marked as provided by the clinic.",
    operator:
      "Operated by OUR Marketing (아워마케팅) · CEO Seungyeon Park · Business registration 472-21-02120 · Foreign patient attraction registration A-2026-01-02-07119",
  },
  ja: {
    skip: "本文へ移動",
    home: "ホーム",
    prices: "料金",
    guides: "ガイド",
    glossary: "用語集",
    magazine: "マガジン",
    partners: "提携クリニック",
    registered: "登録クリニック",
    clinics: "クリニック",
    report: "料金を知らせる",
    about: "このサイトについて",
    how: "料金の集め方",
    data: "公開データ",
    forClinics: "クリニックの方へ",
    privacy: "プライバシー",
    terms: "利用規約",
    note: "参考情報であり、見積りや医学的な助言ではありません。KBeautyPrice は診断や施術の推薦を行いません。写真はソウルの街の写真、メーカーの製品写真、クリニック提供と記した写真で、クリニック提供と記した場合を除き、患者・施術結果・特定のクリニックを示すものではありません。",
    operator:
      "運営：OUR Marketing（아워마케팅）· 代表 Seungyeon Park · 事業者登録番号 472-21-02120 · 外国人患者誘致業登録番号 A-2026-01-02-07119",
  },
  "zh-Hant": {
    skip: "跳到內容",
    home: "首頁",
    prices: "價格",
    guides: "指南",
    glossary: "用語集",
    magazine: "專欄",
    partners: "合作診所",
    registered: "登錄診所",
    clinics: "診所",
    report: "回報價格",
    about: "關於本站",
    how: "價格如何整理",
    data: "公開資料",
    forClinics: "診所專區",
    privacy: "隱私權",
    terms: "使用條款",
    note: "僅供參考，並非報價或醫療建議。KBeautyPrice 不做診斷，也不推薦療程。照片為首爾街景、製造商產品照片及標明由診所提供的照片，除標明由診所提供者外，不代表患者、療程結果或特定診所。",
    operator:
      "營運：OUR Marketing（아워마케팅）· 代表 Seungyeon Park · 營業登記 472-21-02120 · 外國人患者招攬業登錄 A-2026-01-02-07119",
  },
  "zh-Hans": {
    skip: "跳到内容",
    home: "首页",
    prices: "价格",
    guides: "指南",
    glossary: "术语表",
    magazine: "专栏",
    partners: "合作诊所",
    registered: "登记诊所",
    clinics: "诊所",
    report: "提交价格",
    about: "关于本站",
    how: "价格如何整理",
    data: "公开数据",
    forClinics: "诊所专区",
    privacy: "隐私",
    terms: "使用条款",
    note: "仅供参考，并非报价或医疗建议。KBeautyPrice 不做诊断，也不推荐治疗项目。照片为首尔街景、制造商产品照片及标明由诊所提供的照片，除标明由诊所提供外，不代表患者、治疗结果或特定诊所。",
    operator:
      "运营：OUR Marketing（아워마케팅）· 代表 Seungyeon Park · 营业登记 472-21-02120 · 外国患者招揽业登记 A-2026-01-02-07119",
  },
  es: {
    skip: "Ir al contenido",
    home: "Inicio",
    prices: "Precios",
    guides: "Guías",
    glossary: "Glosario",
    magazine: "Revista",
    partners: "Clínicas asociadas",
    registered: "Clínicas registradas",
    clinics: "Clínicas",
    report: "Informar un precio",
    about: "Acerca de",
    how: "Cómo se recogen los precios",
    data: "Datos abiertos",
    forClinics: "Para clínicas",
    privacy: "Privacidad",
    terms: "Condiciones",
    note: "Información de referencia; no es un presupuesto ni un consejo médico. KBeautyPrice no diagnostica ni recomienda tratamientos. Las fotos son reales: calles de Seúl, fotos de producto del fabricante y fotos de la clínica cuando se indica. No muestran pacientes, resultados ni una clínica concreta, salvo que se indique que las facilitó la clínica.",
    operator:
      "Gestionado por OUR Marketing (아워마케팅) · CEO: Seungyeon Park · N.º de registro de empresa 472-21-02120 · Registro de captación de pacientes extranjeros A-2026-01-02-07119",
  },
  id: {
    skip: "Langsung ke isi",
    home: "Beranda",
    prices: "Harga",
    guides: "Panduan",
    glossary: "Glosarium",
    magazine: "Majalah",
    partners: "Klinik mitra",
    registered: "Klinik terdaftar",
    clinics: "Klinik",
    report: "Laporkan harga",
    about: "Tentang situs ini",
    how: "Cara harga dikumpulkan",
    data: "Data terbuka",
    forClinics: "Untuk klinik",
    privacy: "Privasi",
    terms: "Ketentuan",
    note: "Informasi acuan, bukan penawaran harga atau saran medis. KBeautyPrice tidak mendiagnosis atau merekomendasikan perawatan. Foto yang dipakai adalah foto asli: jalanan Seoul, foto produk dari produsen, dan foto klinik bila ditandai. Foto tidak menampilkan pasien, hasil perawatan, atau klinik tertentu, kecuali ditandai sebagai kiriman klinik.",
    operator:
      "Dikelola oleh OUR Marketing (아워마케팅) · CEO Seungyeon Park · Nomor registrasi usaha 472-21-02120 · Registrasi usaha pendatangan pasien asing A-2026-01-02-07119",
  },
  ko: {
    skip: "본문으로 가기",
    home: "홈",
    prices: "가격",
    guides: "가이드",
    glossary: "용어집",
    magazine: "매거진",
    partners: "협력 병원",
    registered: "등록 병원",
    clinics: "병원",
    report: "가격 알려주기",
    about: "사이트 소개",
    how: "가격 수집 방법",
    data: "공개 자료",
    forClinics: "병원 관계자",
    privacy: "개인정보처리방침",
    terms: "이용약관",
    note: "참고 정보이며 견적이나 의학적 조언이 아닙니다. KBeautyPrice는 진단하거나 시술을 추천하지 않습니다. 사진은 자료 사진이나 그림입니다. 병원 제공이라고 표시한 경우가 아니면 환자, 시술 결과, 특정 병원을 나타내지 않습니다.",
    operator:
      "운영 아워마케팅(OUR Marketing) · 대표 박승연 · 사업자등록번호 472-21-02120 · 외국인환자 유치업 등록번호 A-2026-01-02-07119",
  },
};
