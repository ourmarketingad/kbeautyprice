// 협력 병원 쪽 번역(일본어·번체). 번역은 data/partners-i18n/<lang>.json, 사진·주소·이름·날짜는 영어 원본 그대로.
import ja from "@/data/partners-i18n/ja.json";
import zh from "@/data/partners-i18n/zh-Hant.json";
import { PARTNERS, partnerBySlug, type Partner } from "@/data/partners";

type Tr = Partial<Pick<Partner, "areaLine" | "field" | "tagline" | "lead" | "specialties" | "nearestStation" | "hours" | "facts" | "treatments" | "steps" | "faq" | "prices" | "priceNote">> & {
  hero?: { alt: string; caption: string } | null;
  gallery?: { alt: string }[];
  doctors?: { name?: string; board: string | null; boardNote?: string }[];
};
export const PARTNER_LOCALES = ["ja", "zh-Hant"] as const;
export type PartnerLocale = (typeof PARTNER_LOCALES)[number];
const TR: Record<PartnerLocale, Record<string, Tr>> = { ja: ja as Record<string, Tr>, "zh-Hant": zh as Record<string, Tr> };

export const isPartnerLocale = (l: string): l is PartnerLocale => (PARTNER_LOCALES as readonly string[]).includes(l);
export const localizedPartnerSlugs = (l: PartnerLocale) => PARTNERS.filter((p) => TR[l][p.slug]).map((p) => p.slug);

// en·ja·zh-Hant 짝 주소(hreflang). 번역이 없는 언어는 뺀다.
export function partnerAlternates(slug?: string) {
  const path = slug ? `/clinics/${slug}` : "/clinics";
  const langs = PARTNER_LOCALES.filter((l) => !slug || TR[l][slug]);
  return { en: path, ...Object.fromEntries(langs.map((l) => [l, `/${l}${path}`])), "x-default": path };
}

export function localizedPartner(slug: string, l: PartnerLocale): Partner | undefined {
  const p = partnerBySlug(slug);
  const t = TR[l][slug];
  if (!p || !t) return undefined;
  const { hero, gallery, doctors, ...text } = t;
  return {
    ...p,
    ...text,
    hero: p.hero && hero ? { ...p.hero, ...hero } : p.hero,
    gallery: p.gallery.map((g, i) => ({ ...g, ...(gallery?.[i] ?? {}) })),
    doctors: p.doctors.map((d, i) => ({ ...d, ...(doctors?.[i] ?? {}) })),
  };
}
