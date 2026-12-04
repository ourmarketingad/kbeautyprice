// 협력 병원 쪽 번역(지금은 일본어만). 번역은 data/partners-i18n/<lang>.json, 사진·주소·이름·날짜는 영어 원본 그대로.
import ja from "@/data/partners-i18n/ja.json";
import { PARTNERS, partnerBySlug, type Partner } from "@/data/partners";

type Tr = Partial<Pick<Partner, "areaLine" | "field" | "tagline" | "lead" | "specialties" | "nearestStation" | "hours" | "facts" | "treatments" | "steps" | "faq">> & {
  hero?: { alt: string; caption: string } | null;
  gallery?: { alt: string }[];
  doctors?: { board: string | null; boardNote?: string }[];
};
export const PARTNER_LOCALES = ["ja"] as const;
export type PartnerLocale = (typeof PARTNER_LOCALES)[number];
const TR: Record<PartnerLocale, Record<string, Tr>> = { ja: ja as Record<string, Tr> };

export const isPartnerLocale = (l: string): l is PartnerLocale => (PARTNER_LOCALES as readonly string[]).includes(l);
export const localizedPartnerSlugs = (l: PartnerLocale) => PARTNERS.filter((p) => TR[l][p.slug]).map((p) => p.slug);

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
