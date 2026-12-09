// 비교 글 일본어·번체·간체판. 글은 data/guides-i18n.ts, 표 숫자는 영어판과 같은 COMPARE·prices.json.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { COMPARE } from "@/components/GuideData";
import { LINE_JA, LINE_TW, WHATSAPP } from "@/components/QuoteBar";
import { getGuide } from "@/data/guides";
import { GUIDE_I18N, GUIDE_LANGS, GUIDE_UI, SPEC_I18N, type GuideLang } from "@/data/guides-i18n";
import { DICTS } from "@/data/i18n";
import { fitDesc, fitTitle } from "@/lib/meta";
import { COLLECTED, EVIDENCE, PRICES, range, usd, won, type PriceRow } from "@/lib/prices";

type Props = { params: Promise<{ lang: string; slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () =>
  GUIDE_LANGS.flatMap((lang) => Object.keys(GUIDE_I18N).map((slug) => ({ lang, slug })));

const isLang = (l: string): l is GuideLang => (GUIDE_LANGS as readonly string[]).includes(l);
const ASK: Record<GuideLang, { href: string; label: string }> = {
  ja: { href: LINE_JA, label: "LINE で相談（日本語）" },
  "zh-Hant": { href: LINE_TW, label: "LINE 諮詢（中文）" },
  "zh-Hans": { href: WHATSAPP, label: "WhatsApp 咨询" },
};
const dateIn = (d: string, lang: GuideLang) =>
  new Date(d + "T00:00:00Z").toLocaleDateString(lang, { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const x = isLang(lang) ? GUIDE_I18N[slug]?.[lang] : undefined;
  if (!x) return {};
  return {
    title: fitTitle([x.seoTitle]),
    description: fitDesc(x.answer, 110),
    alternates: {
      canonical: `/${lang}/guides/${slug}`,
      languages: {
        en: `/guides/${slug}`,
        ...Object.fromEntries(GUIDE_LANGS.map((l) => [l, `/${l}/guides/${slug}`])),
        "x-default": `/guides/${slug}`,
      },
    },
  };
}

export default async function LocalGuide({ params }: Props) {
  const { lang, slug } = await params;
  if (!isLang(lang)) notFound();
  const x = GUIDE_I18N[slug]?.[lang];
  const g = getGuide(slug);
  if (!x || !g) notFound();
  const ui = GUIDE_UI[lang];
  const d = DICTS[lang];
  const vat: Record<string, string> = { included: d.vatIncluded, excluded: d.vatExcluded, mixed: d.vatMixed, unknown: d.vatUnknown };
  const rows = COMPARE[slug].specs.map((s) => PRICES.find((p) => p.kind === "list" && p.spec === s)!) as PriceRow[];
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        inLanguage: lang,
        headline: x.title,
        datePublished: g.date,
        dateModified: COLLECTED,
        author: { "@type": "Organization", name: "KBeautyPrice" },
      },
      {
        "@type": "FAQPage",
        inLanguage: lang,
        mainEntity: x.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
  return (
    <div className="narrow article" lang={lang}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <p className="note">
        <Link href={`/${lang}`}>{ui.home}</Link> · {ui.guides} · {ui.updated} {dateIn(COLLECTED, lang)}
      </p>
      <h1>{x.title}</h1>
      <p className="article-answer">{x.answer}</p>
      <section>
        <h2>{ui.data}</h2>
        <p>{ui.lead}</p>
        <div className="table-scroll">
          <table className="term-spec">
            <thead>
              <tr>
                {ui.head.map((h) => (
                  <th key={h} scope="col">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((p) => (
                <tr key={p.spec}>
                  <th scope="row">
                    <Link href={`/${lang}/treatments/${p.slug}`}>{SPEC_I18N[lang][p.spec] ?? p.spec}</Link>
                  </th>
                  <td>{range(p.low, p.high, won)}</td>
                  <td>{range(p.low, p.high, usd)}</td>
                  <td>{p.clinics}</td>
                  <td>{vat[p.vat] ?? d.vatUnknown}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>{ui.other}</p>
        <p className="note">{ui.source(EVIDENCE.prices, EVIDENCE.clinics, dateIn(COLLECTED, lang))}</p>
      </section>
      {x.blocks.map((b) => (
        <section key={b.h}>
          <h2>{b.h}</h2>
          {b.p?.map((t) => (
            <p key={t}>{t}</p>
          ))}
          {b.items && (
            <ul className="check-list">
              {b.items.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
      <section>
        <h2>{ui.faq}</h2>
        {x.faq.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </section>
      <p className="note">{ui.disclaimer}</p>
      <div className="chips">
        {Object.keys(GUIDE_I18N)
          .filter((s) => s !== slug)
          .map((s) => (
            <Link key={s} href={`/${lang}/guides/${s}`}>
              {GUIDE_I18N[s][lang].seoTitle}
            </Link>
          ))}
        <a className="btn" href={ASK[lang].href}>
          {ASK[lang].label}
        </a>
      </div>
    </div>
  );
}
