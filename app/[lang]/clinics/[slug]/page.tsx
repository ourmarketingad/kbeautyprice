// 협력 병원 쪽 일본어·번체판(/ja|/zh-Hant/clinics/<slug>). 영어판과 같은 화면, 글자만 data/partners-i18n.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PartnerClinic from "@/components/PartnerClinic";
import { fitDesc, fitTitle } from "@/lib/meta";
import { PARTNER_LOCALES, isPartnerLocale, localizedPartner, localizedPartnerSlugs, partnerAlternates } from "@/lib/partner-i18n";

const M = {
  ja: { incheon: "仁川", price: "料金", busan: "釜山", seoul: "ソウル", quote: "書面見積もり", desc: "カウンセリング後に書面の見積もりをもらえます。", sep: "。" },
  "zh-Hant": { incheon: "仁川", price: "價格", busan: "釜山", seoul: "首爾", quote: "書面報價", desc: "諮詢後可索取書面報價。", sep: "。" },
};

type Props = { params: Promise<{ lang: string; slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return PARTNER_LOCALES.flatMap((lang) => localizedPartnerSlugs(lang).map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const p = isPartnerLocale(lang) ? localizedPartner(slug, lang) : undefined;
  if (!p || !isPartnerLocale(lang)) return {};
  const m = M[lang];
  return {
    title: fitTitle([p.name, p.area === "busan" ? m.busan : p.area === "incheon" ? m.incheon : m.seoul, p.prices ? m.price : m.quote]),
    description: fitDesc(`${p.tagline} ${p.areaLine}${m.sep}${m.desc}`),
    alternates: { canonical: `/${lang}/clinics/${slug}`, languages: partnerAlternates(slug) },
  };
}

export default async function LocalizedClinicPage({ params }: Props) {
  const { lang, slug } = await params;
  const p = isPartnerLocale(lang) ? localizedPartner(slug, lang) : undefined;
  if (!p || !isPartnerLocale(lang)) notFound();
  return <PartnerClinic p={p} lang={lang} />;
}
