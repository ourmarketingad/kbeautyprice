// 매거진 글 한 편(영어·일본어·번체·간체 공용). 금액은 data/prices.json, 병원은 data/partners.ts 에서 그린다.
import Link from "next/link";
import QuoteBar, { LINE_JA, LINE_TW, WHATSAPP } from "@/components/QuoteBar";
import { DICTS, LOCALE_META } from "@/data/i18n";
import { MAG_LOCALES, type Article, type MagLocale } from "@/data/magazine";
import { partnerBySlug, type Partner } from "@/data/partners";
import { treatments } from "@/data/treatments";
import { fieldCount } from "@/lib/clinics";
import { KIND_LABEL, VAT_LABEL, pricesFor, range, usd, won } from "@/lib/prices";
import { SITE } from "@/lib/site";

const UI: Record<MagLocale, { mag: string; prices: string; none: string; clinics: string; clinicsNote: string; registry: (n: number) => string; ask: string; askBody: string; btn: string; other: string; faq: string; msg: (t: string) => string; ad: string }> = {
  en: { mag: "Magazine", prices: "Published price ranges", none: "No published range: fewer than 3 clinics publish the same item.", clinics: "Clinics you can ask", clinicsNote: "Partner clinics of COMEDI (same company as KBeautyPrice). Advertising information, not ranked. Prices come as a written quote after consultation.", registry: (n) => `${n} clinics in this field are on Korea’s official registry for foreign patients.`, ask: "Ask for a written quote", askBody: "COMEDI asks the clinic for an itemised quote: product, amount, sessions and VAT. Clinics may pay COMEDI a referral fee, explained in writing before you book.", btn: "Ask on WhatsApp", other: "Other languages", faq: "Questions", msg: (t) => `Hello, I read "${t}" on KBeautyPrice and would like a written quote.`, ad: "Advertising information" },
  ja: { mag: "マガジン", prices: "公開料金の範囲", none: "同じ項目を公開しているクリニックが3院未満のため範囲はありません。", clinics: "相談できるクリニック", clinicsNote: "同じ会社が運営するCOMEDIの提携クリニック（広告）。順位は付けていません。料金はカウンセリング後に書面で見積もりが出ます。", registry: (n) => `この分野で外国人患者誘致の公式登録にあるクリニックは${n}院です。`, ask: "書面の見積もりをもらう", askBody: "COMEDIがクリニックに製品・量・回数・VATを書いた見積もりを依頼します。クリニックがCOMEDIに紹介料を払う場合があり、予約前に書面で説明します。", btn: "LINEで相談（日本語）", other: "ほかの言語", faq: "よくある質問", msg: () => "", ad: "広告" },
  "zh-Hant": { mag: "專欄", prices: "公開價格範圍", none: "公開同一項目的診所不到3家，因此沒有範圍。", clinics: "可諮詢的診所", clinicsNote: "同公司經營的COMEDI合作診所（廣告），不排名。價格於諮詢後以書面報價提供。", registry: (n) => `此領域列於韓國外國患者官方登錄的診所共${n}家。`, ask: "索取書面報價", askBody: "COMEDI向診所索取寫明產品、劑量、次數與增值稅的報價。診所可能付給COMEDI介紹費，預約前會以書面說明。", btn: "LINE 諮詢（繁體中文）", other: "其他語言", faq: "常見問題", msg: () => "", ad: "廣告" },
  "zh-Hans": { mag: "专栏", prices: "公开价格范围", none: "公开同一项目的诊所不到3家，因此没有范围。", clinics: "可咨询的诊所", clinicsNote: "同一公司运营的COMEDI合作诊所（广告），不做排名。价格在咨询后以书面报价提供。", registry: (n) => `该领域列入韩国外国患者官方登记的诊所共${n}家。`, ask: "获取书面报价", askBody: "COMEDI向诊所索取写明产品、剂量、次数和增值税的报价。诊所可能向COMEDI支付介绍费，预约前会以书面说明。", btn: "WhatsApp 咨询", other: "其他语言", faq: "常见问题", msg: (t) => `您好，我在KBeautyPrice看到《${t}》，想获取书面报价。`, ad: "广告" },
};

const SOURCES_H: Record<MagLocale, string> = { en: "Sources", ja: "出典", "zh-Hant": "資料來源", "zh-Hans": "资料来源" };

export const magPath = (lang: MagLocale, slug: string) =>
  lang === "en" ? `/magazine/${slug}` : `/${lang}/magazine/${slug}`;

export default function MagazineArticle({ a, lang }: { a: Article; lang: MagLocale }) {
  const x = a.text[lang];
  const u = UI[lang];
  const d = lang === "en" ? null : DICTS[lang];
  const nameKey = lang === "en" ? "en" : LOCALE_META[lang].nameKey;
  const tx = a.treatments
    .map((s) => treatments.find((t) => t.slug === s))
    .filter((t): t is (typeof treatments)[number] => Boolean(t));
  const priced = tx.map((t) => ({ t, rows: pricesFor(t.slug) })).filter((r) => r.rows.length);
  const ps = a.partners.map(partnerBySlug).filter((p): p is Partner => Boolean(p));
  const askHref =
    lang === "ja" ? LINE_JA : lang === "zh-Hant" ? LINE_TW : `${WHATSAPP}?text=${encodeURIComponent(u.msg(x.title))}`;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: x.title,
        description: x.answer,
        inLanguage: lang,
        datePublished: a.date,
        dateModified: a.date,
        url: `${SITE}${magPath(lang, a.slug)}`,
        author: { "@type": "Organization", name: "KBeautyPrice" },
        publisher: { "@type": "Organization", name: "OUR Marketing" },
        ...(a.sources ? { citation: a.sources.map((s) => s.url) } : {}),
        ...(ps.length ? { mentions: ps.map((p) => ({ "@type": "MedicalClinic", name: p.name, url: `${SITE}/clinics/${p.slug}` })) } : {}),
      },
      {
        "@type": "FAQPage",
        mainEntity: x.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
  return (
    <div className="narrow article has-quote-bar" lang={lang === "en" ? undefined : lang}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <p className="note">
        <Link href={lang === "en" ? "/magazine" : `/${lang}/magazine`}>{u.mag}</Link> · {a.date}
      </p>
      <h1>{x.title}</h1>
      <p className="article-answer">{x.answer}</p>

      {priced.length > 0 ? (
        <section aria-labelledby="mag-prices">
          <h2 id="mag-prices">{u.prices}</h2>
          <ul className="price-panels">
            {priced.flatMap(({ t, rows }) =>
              rows.map((p) => (
                <li key={p.spec + p.kind}>
                  <Link className="price-row" href={lang === "en" ? `/treatments/${t.slug}` : `/${lang}/treatments/${t.slug}`}>
                    <span className="price-name">
                      {p.spec}
                      <span className="price-spec">
                        {d ? (p.kind === "event" ? d.eventPrice : d.listedPrice) : KIND_LABEL[p.kind]} ·{" "}
                        {d ? ({ included: d.vatIncluded, excluded: d.vatExcluded, mixed: d.vatMixed }[p.vat] ?? d.vatUnknown) : (VAT_LABEL[p.vat] ?? VAT_LABEL.unknown)}
                      </span>
                    </span>
                    <span className="price-val">
                      {range(p.low, p.high, won)}
                      <span className="price-meta">
                        ≈ {range(p.low, p.high, usd)} · {d ? `${d.clinicsCount} ${p.clinics}` : `${p.clinics} clinics`} · {p.seenOn}
                      </span>
                    </span>
                  </Link>
                </li>
              )),
            )}
          </ul>
        </section>
      ) : tx.length > 0 ? (
        <p className="note">{u.none}</p>
      ) : null}

      {x.blocks.map((b) => (
        <section key={b.h}>
          <h2>{b.h}</h2>
          {b.p.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </section>
      ))}

      {ps.length > 0 && (
        <section aria-labelledby="mag-clinics">
          <h2 id="mag-clinics">{u.clinics}</h2>
          <p className="note">{u.clinicsNote}</p>
          {a.field && <p className="note">{u.registry(fieldCount(a.field))}</p>}
          <ul className="partner-list compact">
            {ps.map((p) => (
              <li key={p.slug}>
                <Link href={`/clinics/${p.slug}`} hrefLang="en">
                  {p.hero && <img src={p.hero.src} alt="" width={640} height={420} loading="lazy" />}
                  <span className="partner-meta">
                    <strong>{p.name}</strong>
                    <span lang="ko">{p.koName}</span>
                    <span className="note">{p.areaLine}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="cta-band">
        <p>
          <strong>{u.ask}</strong>
          {u.askBody}
        </p>
        <a className="btn" href={askHref}>
          {u.btn}
        </a>
      </div>

      <section aria-labelledby="mag-faq">
        <h2 id="mag-faq">{u.faq}</h2>
        <div className="faq">
          {x.faq.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {a.sources && (
        <section aria-labelledby="mag-sources">
          <h2 id="mag-sources">{SOURCES_H[lang]}</h2>
          <ul>
            {a.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} rel="noopener">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {tx.length > 0 && (
        <div className="chips">
          {tx.map((t) => (
            <Link key={t.slug} href={lang === "en" ? `/treatments/${t.slug}` : `/${lang}/treatments/${t.slug}`}>
              {(t as unknown as Record<string, string>)[nameKey] || t.en}
            </Link>
          ))}
        </div>
      )}

      <p className="note">
        {u.other}:{" "}
        {(["en", ...MAG_LOCALES] as MagLocale[])
          .filter((l) => l !== lang)
          .map((l, i) => (
            <span key={l}>
              {i > 0 && " · "}
              <Link href={magPath(l, a.slug)} hrefLang={l}>
                {l === "en" ? "English" : LOCALE_META[l].label}
              </Link>
            </span>
          ))}
      </p>
      {lang === "en" && <QuoteBar />}
    </div>
  );
}
