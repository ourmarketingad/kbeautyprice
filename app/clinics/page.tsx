import type { Metadata } from "next";
import Link from "next/link";
import QuoteBar from "@/components/QuoteBar";
import { PARTNERS } from "@/data/partners";
import { treatments } from "@/data/treatments";
import { SITE } from "@/lib/site";
import { partnerAlternates } from "@/lib/partner-i18n";

export const metadata: Metadata = {
  title: "Partner clinics in Seoul and Busan",
  description:
    "Clinics you can ask for a written quote through COMEDI: skin, eye, Korean medicine, women's health, orthopaedics and hair transplant. Doctors, hours, location.",
  alternates: { canonical: "/clinics", languages: partnerAlternates() },
};

const AREA: Record<string, string> = {
  gangnam: "Gangnam",
  cheongdam: "Cheongdam",
  seocho: "Seocho",
  sinsa: "Sinsa",
  gwanak: "Gwanak",
  busan: "Busan",
};

export default function ClinicsPage() {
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
      <h1 className="detail-title">Partner clinics</h1>
      <p>
        {PARTNERS.length} clinics in Seoul and Busan that you can ask for a written,
        itemised quote through COMEDI, run by the same company as KBeautyPrice. We do
        not publish their prices or rank them; each page lists the doctors, what the
        clinic does, hours and how to get there.
      </p>
      <ul className="partner-list">
        {PARTNERS.map((p) => (
          <li key={p.slug}>
            <Link href={`/clinics/${p.slug}`}>
              {p.hero ? (
                <img src={p.hero.src} alt="" width={640} height={420} loading="lazy" />
              ) : (
                <span className="partner-noimg" aria-hidden="true">{p.name.slice(0, 1)}</span>
              )}
              <span className="partner-meta">
                <span className="note">{AREA[p.area] ?? p.area}</span>
                <strong>{p.name}</strong>
                <span>{p.tagline}</span>
                <span className="note">
                  {p.treatmentSlugs
                    .slice(0, 4)
                    .map((s) => treatments.find((t) => t.slug === s)?.en)
                    .filter(Boolean)
                    .join(" · ")}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="note">
        Clinics may pay COMEDI a referral fee, explained in writing before you book.
        Whether a treatment suits you is for a doctor to decide at consultation.
      </p>
      <QuoteBar />
    </div>
  );
}
