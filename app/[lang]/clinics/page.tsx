// 협력 병원 목록 일본어·번체판(/ja/clinics, /zh-Hant/clinics).
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LINE_JA, LINE_TW } from "@/components/QuoteBar";
import { treatments } from "@/data/treatments";
import { PARTNER_LOCALES, isPartnerLocale, localizedPartner, localizedPartnerSlugs, partnerAlternates } from "@/lib/partner-i18n";
import { SITE } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return PARTNER_LOCALES.map((lang) => ({ lang }));
}

const C = {
  ja: {
    title: "ソウル・釜山・仁川の提携クリニック",
    desc: "COMEDI を通して書面の見積もりを頼めるクリニック。肌、目、韓方、婦人科、整形外科、植毛。医師・診療時間・場所を掲載しています。",
    note: "COMEDI の提携クリニック · 広告", h1: "提携クリニック",
    intro: (n: number) => `KBeautyPrice と同じ会社が運営する COMEDI を通して、項目ごとの書面見積もりを頼めるソウル・釜山・仁川の${n}院です。順位付けはしていません。料金は、自ら料金を示したクリニックだけ載せています。各ページに医師、診療内容、診療時間、アクセスを載せています。`,
    fee: "クリニックから COMEDI に紹介料が支払われることがあり、予約前に書面でお知らせします。施術が合うかどうかは、カウンセリングで医師が判断します。",
    btn: "LINEで相談（日本語）", line: LINE_JA, nameKey: "ja" as const,
    area: { gangnam: "江南", cheongdam: "清潭", apgujeong: "狎鴎亭", seocho: "瑞草", sinsa: "新沙", myeongdong: "明洞", gwanak: "冠岳", busan: "釜山", ansan: "安山", incheon: "仁川" } as Record<string, string>,
    arranged: "COMEDI が手配（契約前）",
  },
  "zh-Hant": {
    title: "首爾、釜山、仁川的合作診所",
    desc: "可透過 COMEDI 索取書面報價的診所：皮膚、眼科、韓醫、婦科、骨科與植髮。列出醫師、看診時間與地點。",
    note: "COMEDI 合作診所 · 廣告", h1: "合作診所",
    intro: (n: number) => `首爾、釜山與仁川共${n}家診所，可透過與 KBeautyPrice 同公司經營的 COMEDI 索取逐項書面報價。本站不排名，只刊登診所自行提供的價格；每頁列出醫師、診療內容、看診時間與交通方式。`,
    fee: "診所可能支付 COMEDI 介紹費，預約前會以書面說明。療程是否適合你，由醫師在諮詢時判斷。",
    btn: "LINE 諮詢（繁體中文）", line: LINE_TW, nameKey: "zh-TW" as const,
    area: { gangnam: "江南", cheongdam: "清潭", apgujeong: "狎鷗亭", seocho: "瑞草", sinsa: "新沙", myeongdong: "明洞", gwanak: "冠岳", busan: "釜山", ansan: "安山", incheon: "仁川" } as Record<string, string>,
    arranged: "由 COMEDI 安排（尚未簽約）",
  },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isPartnerLocale(lang)) return {};
  return {
    title: C[lang].title,
    description: C[lang].desc,
    alternates: { canonical: `/${lang}/clinics`, languages: partnerAlternates() },
  };
}

export default async function LocalizedClinicsPage({ params }: Props) {
  const { lang } = await params;
  if (!isPartnerLocale(lang)) notFound();
  const c = C[lang];
  const ps = localizedPartnerSlugs(lang).map((s) => localizedPartner(s, lang)!);
  const ld = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: c.h1,
    inLanguage: lang,
    itemListElement: ps.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}/${lang}/clinics/${p.slug}`, name: p.name })),
  };
  return (
    <div className="wrap detail" lang={lang}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <p className="note">{c.note}</p>
      <h1 className="detail-title">{c.h1}</h1>
      <p>{c.intro(ps.length)}</p>
      <ul className="partner-list">
        {ps.map((p) => (
          <li key={p.slug}>
            <Link href={`/${lang}/clinics/${p.slug}`}>
              {p.hero ? (
                <img src={p.hero.src} alt="" width={640} height={420} loading="lazy" />
              ) : (
                <span className="partner-noimg" aria-hidden="true">{p.name.slice(0, 1)}</span>
              )}
              <span className="partner-meta">
                <span className="note">{c.area[p.area] ?? p.area}{p.arranged ? ` · ${c.arranged}` : ""}</span>
                <strong>{p.name}</strong>
                <span>{p.tagline}</span>
                <span className="note">
                  {p.treatmentSlugs.slice(0, 4).map((s) => { const t = treatments.find((x) => x.slug === s); return t ? t[c.nameKey] || t.en : null; }).filter(Boolean).join(" · ")}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="note">{c.fee}</p>
      <p className="btn-pair">
        <a className="btn" href={c.line}>{c.btn}</a>
      </p>
    </div>
  );
}
