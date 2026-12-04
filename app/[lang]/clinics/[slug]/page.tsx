// 협력 병원 쪽 일본어판(/ja/clinics/<slug>). 영어판과 같은 화면, 글자만 data/partners-i18n.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PartnerClinic from "@/components/PartnerClinic";
import { fitDesc, fitTitle } from "@/lib/meta";
import { PARTNER_LOCALES, isPartnerLocale, localizedPartner, localizedPartnerSlugs } from "@/lib/partner-i18n";

type Props = { params: Promise<{ lang: string; slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return PARTNER_LOCALES.flatMap((lang) => localizedPartnerSlugs(lang).map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const p = isPartnerLocale(lang) ? localizedPartner(slug, lang) : undefined;
  if (!p) return {};
  return {
    title: fitTitle([p.name, p.area === "busan" ? "釜山" : "ソウル", "書面見積もり"]),
    description: fitDesc(`${p.tagline} ${p.areaLine}。カウンセリング後に書面の見積もりをもらえます。`),
    alternates: {
      canonical: `/${lang}/clinics/${slug}`,
      languages: { en: `/clinics/${slug}`, ja: `/ja/clinics/${slug}`, "x-default": `/clinics/${slug}` },
    },
  };
}

export default async function LocalizedClinicPage({ params }: Props) {
  const { lang, slug } = await params;
  const p = isPartnerLocale(lang) ? localizedPartner(slug, lang) : undefined;
  if (!p) notFound();
  return <PartnerClinic p={p} lang="ja" />;
}
