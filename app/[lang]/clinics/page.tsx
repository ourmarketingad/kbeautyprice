// 협력 병원 목록 일본어판(/ja/clinics).
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LINE_JA } from "@/components/QuoteBar";
import { treatments } from "@/data/treatments";
import { PARTNER_LOCALES, isPartnerLocale, localizedPartner, localizedPartnerSlugs } from "@/lib/partner-i18n";
import { SITE } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return PARTNER_LOCALES.map((lang) => ({ lang }));
}

export const metadata: Metadata = {
  title: "ソウル・釜山の提携クリニック",
  description: "COMEDI を通して書面の見積もりを頼めるクリニック。肌、目、韓方、婦人科、整形外科、植毛。医師・診療時間・場所を掲載しています。",
  alternates: { canonical: "/ja/clinics", languages: { en: "/clinics", ja: "/ja/clinics", "x-default": "/clinics" } },
};

const AREA: Record<string, string> = { gangnam: "江南", cheongdam: "清潭", seocho: "瑞草", sinsa: "新沙", gwanak: "冠岳", busan: "釜山" };

export default async function LocalizedClinicsPage({ params }: Props) {
  const { lang } = await params;
  if (!isPartnerLocale(lang)) notFound();
  const ps = localizedPartnerSlugs(lang).map((s) => localizedPartner(s, lang)!);
  const ld = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "提携クリニック",
    inLanguage: "ja",
    itemListElement: ps.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}/ja/clinics/${p.slug}`, name: p.name })),
  };
  return (
    <div className="wrap detail" lang="ja">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <p className="note">COMEDI の提携クリニック · 広告</p>
      <h1 className="detail-title">提携クリニック</h1>
      <p>
        KBeautyPrice と同じ会社が運営する COMEDI を通して、項目ごとの書面見積もりを頼めるソウル・釜山の{ps.length}院です。料金の掲載や順位付けはしていません。各ページに医師、診療内容、診療時間、アクセスを載せています。
      </p>
      <ul className="partner-list">
        {ps.map((p) => (
          <li key={p.slug}>
            <Link href={`/ja/clinics/${p.slug}`}>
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
                  {p.treatmentSlugs.slice(0, 4).map((s) => { const t = treatments.find((x) => x.slug === s); return t ? t.ja || t.en : null; }).filter(Boolean).join(" · ")}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="note">
        クリニックから COMEDI に紹介料が支払われることがあり、予約前に書面でお知らせします。施術が合うかどうかは、カウンセリングで医師が判断します。
      </p>
      <p className="btn-pair">
        <a className="btn" href={LINE_JA}>LINEで相談（日本語）</a>
      </p>
    </div>
  );
}
