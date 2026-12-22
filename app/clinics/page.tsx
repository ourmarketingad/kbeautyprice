import type { Metadata } from "next";
import Link from "next/link";
import QuoteBar from "@/components/QuoteBar";
import { PARTNERS, comediConsult } from "@/data/partners";
import providers from "@/data/registered-providers.json";
import ClinicFinder, { type FinderPartner, type FinderRegistered } from "@/components/ClinicFinder";
import { treatments } from "@/data/treatments";
import { SITE } from "@/lib/site";
import { partnerAlternates } from "@/lib/partner-i18n";

export const metadata: Metadata = {
  title: "Find a clinic in Korea and request a visit",
  description:
    "Search Korean clinics registered for international patients by treatment, area and language. Request a visit at a partner clinic and COMEDI replies within 24 hours.",
  alternates: { canonical: "/clinics", languages: partnerAlternates() },
};

const AREA: Record<string, string> = {
  gangnam: "Gangnam",
  cheongdam: "Cheongdam",
  apgujeong: "Apgujeong",
  seocho: "Seocho",
  sinsa: "Sinsa",
  myeongdong: "Myeongdong",
  gwanak: "Gwanak",
  busan: "Busan",
  incheon: "Incheon",
  ansan: "Ansan",
};
// 걸러 보기 묶음 — 등록 명부(registered-providers.json)의 지역 이름에 맞춘다
const GROUP: Record<string, string> = {
  gangnam: "Gangnam Station",
  seocho: "Gangnam Station",
  cheongdam: "Cheongdam",
  apgujeong: "Apgujeong",
  sinsa: "Apgujeong",
  myeongdong: "Myeongdong",
  gwanak: "Gwanak",
  busan: "Busan",
  incheon: "Incheon",
  ansan: "Ansan",
};
const ASK = "https://koreabeautyconsultant.com/connect?lang=en&utm_source=kbeautyprice&provider=";

export default function ClinicsPage() {
  const partners: FinderPartner[] = PARTNERS.map((p) => ({
    slug: p.slug,
    name: p.name,
    koName: p.koName,
    category: p.category,
    area: GROUP[p.area] ?? p.area,
    areaLabel: AREA[p.area] ?? p.area,
    photo: p.hero?.src,
    position: p.hero?.position,
    languages: p.languages ?? [],
    tags: p.treatmentSlugs
      .slice(0, 3)
      .map((s) => treatments.find((t) => t.slug === s)?.en)
      .filter((x): x is string => !!x),
    book: comediConsult(p.slug),
    arranged: p.arranged,
  })).sort((a, b) => Number(!!a.arranged) - Number(!!b.arranged) || Number(!a.photo) - Number(!b.photo));
  const taken = new Set(PARTNERS.map((p) => p.koName.replace(/\s/g, "")));
  const registered: FinderRegistered[] = (providers.items as { slug: string; en: string; ko: string; field: string; area: string }[])
    .filter((x) => !taken.has(x.ko.replace(/\s/g, "")))
    .map((x) => ({ slug: x.slug, en: x.en, ko: x.ko, category: x.field, area: x.area }));
  const ld = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Partner clinics",
    itemListElement: PARTNERS.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE}/clinics/${p.slug}`,
      name: p.name,
    })),
  };
  return (
    <div className="wrap detail has-quote-bar">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <p className="note">Partner clinics of COMEDI · Advertising information</p>
      <h1 className="detail-title">Find a clinic in Korea</h1>
      <p>
        Pick a clinic and request a visit. COMEDI, run by the same company as KBeautyPrice,
        replies within 24 hours with the times the clinic can offer.
      </p>
      <ClinicFinder partners={partners} registered={registered} askHref={ASK} />
      <p className="note">
        Clinics may pay COMEDI a referral fee, explained in writing before you book.
        Whether a treatment suits you is for a doctor to decide at consultation.
      </p>
      <QuoteBar />
    </div>
  );
}
