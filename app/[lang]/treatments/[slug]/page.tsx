import { GUIDE_I18N, GUIDE_LANGS, type GuideLang } from "@/data/guides-i18n";
import { SITE } from "@/lib/site";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { fitDesc, fitTitle } from "@/lib/meta";
import { DICTS, LOCALES, LOCALE_META, isLocale, type Locale } from "@/data/i18n";
import { categories } from "@/data/categories";
import { treatments } from "@/data/treatments";
import { LINE_JA, LINE_TW, WHATSAPP } from "@/components/QuoteBar";
import { partnersFor } from "@/data/partners";
import { isPartnerLocale, localizedPartnerSlugs } from "@/lib/partner-i18n";
import { EXTRA, LAW_ART45 } from "@/data/treatment-extra-i18n";
import { PRICELIST_TEXT } from "@/data/pricelist-text";

// 언어별 상담 버튼: 일본어·대만은 LINE, 나머지는 WhatsApp(메시지에 시술 이름을 담는다).
const ASK: Record<string, { title: string; body: string; btn: string; clinics: string; msg: (n: string) => string }> = {
  ja: { title: "書面の見積もりをもらう", body: "同じ会社が運営する COMEDI が、クリニックから製品・量・回数・VATの有無を書いた見積もりを取り寄せます。", btn: "LINEで相談（日本語）", clinics: "この施術を掲載している提携クリニック（広告）", msg: (n) => `${n}の見積もりをお願いします。` },
  "zh-Hant": { title: "索取書面報價", body: "同公司經營的 COMEDI 會向診所索取寫明產品、劑量、次數與是否含稅的書面報價。", btn: "LINE 諮詢（繁體中文）", clinics: "列出此療程的合作診所（廣告）", msg: (n) => `我想索取${n}的報價。` },
  "zh-Hans": { title: "获取书面报价", body: "同一公司运营的 COMEDI 会向诊所索取写明产品、剂量、次数及是否含税的书面报价。", btn: "WhatsApp 咨询", clinics: "列出此项目的合作诊所（广告）", msg: (n) => `您好，我想获取${n}的书面报价。` },
  ko: { title: "서면 견적 받기", body: "같은 회사가 운영하는 코메디가 병원에서 제품·용량·회차·부가세 포함 여부를 적은 견적을 받아 드립니다.", btn: "WhatsApp 상담", clinics: "이 시술을 안내하는 협력 병원(광고)", msg: (n) => `${n} 서면 견적 부탁드립니다.` },
  es: { title: "Pide un presupuesto por escrito", body: "COMEDI, de la misma empresa, pide a la clínica un presupuesto detallado: producto, dosis, sesiones e IVA.", btn: "Consultar por WhatsApp", clinics: "Clínicas asociadas que ofrecen este tratamiento (publicidad)", msg: (n) => `Hola, quisiera un presupuesto por escrito para ${n}.` },
  id: { title: "Minta penawaran harga tertulis", body: "COMEDI, dari perusahaan yang sama, meminta klinik menuliskan produk, dosis, jumlah sesi, dan apakah PPN sudah termasuk.", btn: "Tanya lewat WhatsApp", clinics: "Klinik mitra yang menampilkan perawatan ini (iklan)", msg: (n) => `Halo, saya ingin meminta penawaran harga tertulis untuk ${n}.` },
};
import {
  COLLECTED,
  KRW_PER_USD,
  MIN_CLINICS,
  priceFormat,
  range,
  type PriceRow,
} from "@/lib/prices";

// 영어가 아닌 언어의 시술 가격 쪽. 영어 쪽(/treatments/<slug>)과 같은 자료를 쓰고 문구만 사전에서 가져온다.
// 숫자·날짜·병원 수는 번역하지 않는다. 효과·적합성 주장은 쓰지 않는다.

type Props = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return LOCALES.flatMap((lang) =>
    treatments.map((t) => ({ lang, slug: t.slug })),
  );
}

const nameIn = (t: (typeof treatments)[number], lang: Locale) =>
  t[LOCALE_META[lang].nameKey] || t.en;

const dateIn = (d: string, lang: Locale) =>
  new Date(d + "T00:00:00Z").toLocaleDateString(LOCALE_META[lang].htmlLang, {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const t = treatments.find((x) => x.slug === slug);
  if (!t) return {};
  const d = DICTS[lang];
  const name = nameIn(t, lang);
  const has = priceFormat(lang).pricesFor(slug).length > 0;
  return {
    title: fitTitle([d.priceInSeoul(name)]),
    description: fitDesc(has ? d.metaWithRange(name) : d.metaNoRange(name)),
    alternates: {
      canonical: `/${lang}/treatments/${slug}`,
      languages: {
        en: `/treatments/${slug}`,
        ...Object.fromEntries(
          LOCALES.map((l) => [
            LOCALE_META[l].htmlLang,
            `/${l}/treatments/${slug}`,
          ]),
        ),
        "x-default": `/treatments/${slug}`,
      },
    },
  };
}

function faqFor(lang: Locale, name: string, rows: PriceRow[]) {
  const d = DICTS[lang];
  const { won, usd } = priceFormat(lang);
  const list = rows.find((r) => r.kind === "list");
  const event = rows.find((r) => r.kind === "event");
  const out: { q: string; a: string }[] = [];
  out.push({
    q: d.faqCost(name),
    a: list
      ? d.faqCostA(
          list.clinics,
          list.spec,
          range(list.low, list.high, won),
          range(list.low, list.high, usd),
          dateIn(list.seenOn, lang),
        )
      : d.faqCostNoneA(MIN_CLINICS),
  });
  const vatRow = list ?? event;
  if (vatRow) {
    const key = (vatRow.vat in d.faqVatA ? vatRow.vat : "unknown") as
      | "included"
      | "excluded"
      | "mixed"
      | "unknown";
    out.push({ q: d.faqVat, a: d.faqVatA[key] });
  }
  if (event) {
    out.push({
      q: d.faqEvent,
      a: d.faqEventA(event.clinics, range(event.low, event.high, won)),
    });
  }
  out.push({ q: EXTRA[lang].art45Q, a: EXTRA[lang].art45A });
  out.push({ q: d.faqWhyDiffer, a: d.faqWhyDifferA });
  return out;
}

export default async function LocalisedTreatment({ params }: Props) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const t = treatments.find((x) => x.slug === slug);
  if (!t) notFound();

  const d = DICTS[lang];
  const name = nameIn(t, lang);
  const { won, usd, num, pricesFor } = priceFormat(lang);
  const rows = pricesFor(slug);
  const cat = categories.find((c) => c.slug === t.category);
  const catName = cat ? cat[LOCALE_META[lang].nameKey] || cat.en : "";
  const related = treatments
    .filter((x) => x.category === t.category && x.slug !== slug)
    .slice(0, 6);
  const faq = faqFor(lang, name, rows);
  const kindLabel = (k: string) => (k === "event" ? d.eventPrice : d.listedPrice);
  const vatLabel = (v: string) =>
    v === "included"
      ? d.vatIncluded
      : v === "excluded"
        ? d.vatExcluded
        : v === "mixed"
          ? d.vatMixed
          : d.vatUnknown;

  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: d.prices,
            item: `${SITE}/${lang}/treatments`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name,
            item: `${SITE}/${lang}/treatments/${slug}`,
          },
        ],
      },
    ],
  };

  return (
    <div className="wrap page-top has-quote-bar" lang={LOCALE_META[lang].htmlLang}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
      />
      <p className="note">
        <Link href={`/${lang}/treatments`}>{d.prices}</Link>
        {catName && ` · ${catName}`}
      </p>
      <h1 className="page-title">{d.priceInSeoul(name)}</h1>
      <p className="sub">
        <span lang="en">{t.en}</span>
        {t.ko && lang !== "ko" && <span lang="ko"> · {t.ko}</span>}
      </p>

      {rows.length === 0 ? (
        <>
          <h2>{d.noRangeTitle}</h2>
          <p className="term-p">{d.noRangeBody(MIN_CLINICS)}</p>
        </>
      ) : (
        <>
          <h2>{d.publishedRanges}</h2>
          <table className="term-spec">
            <tbody>
              {rows.map((p) => (
                <tr key={p.spec + p.kind}>
                  <th scope="row">
                    {p.spec}
                    <br />
                    <small>
                      {kindLabel(p.kind)} · {vatLabel(p.vat)}
                    </small>
                  </th>
                  <td>
                    <strong>{range(p.low, p.high, won)}</strong>
                    <br />
                    <small>
                      {d.aboutUsd} {range(p.low, p.high, usd)} ·{" "}
                      {d.clinicsCount} {p.clinics} · {d.checkedOn}{" "}
                      {dateIn(p.seenOn, lang)}
                    </small>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="note" style={{ marginTop: 12 }}>
            {d.notNamed(
              num(KRW_PER_USD),
              dateIn(COLLECTED, lang),
            )}
          </p>
          <p className="note">
            <Link href={`/${lang}/treatments`}>{PRICELIST_TEXT[lang].title}</Link>
          </p>
        </>
      )}

      {(() => {
        const a = ASK[lang] ?? ASK.es;
        const href = lang === "ja" ? LINE_JA : lang === "zh-Hant" ? LINE_TW : `${WHATSAPP}?text=${encodeURIComponent(a.msg(name))}`;
        const ps = partnersFor(slug);
        // 번역이 아직 없는 협력 병원은 영어 쪽으로 보낸다(바이탈 번체 쪽이 없어 6쪽에서 404 로 갔다).
        const hasLocal = (s: string) => isPartnerLocale(lang) && localizedPartnerSlugs(lang).includes(s);
        return (
          <>
            <div className="cta-band" style={{ marginTop: 24 }}>
              <p>
                <strong>{a.title}</strong>
                {a.body}
              </p>
              <a className="btn" href={href}>
                {a.btn}
              </a>
            </div>
            {/* 휴대폰 하단 고정 상담 버튼(영어 쪽 QuoteBar 와 같은 자리·같은 링크). PC 에서는 CSS 로 숨긴다 */}
            <div className="quote-bar one" role="region" aria-label={a.title}>
              <p>{a.title}</p>
              <div>
                <a className="btn" href={href}>
                  {a.btn}
                </a>
              </div>
            </div>
            {ps.length > 0 && (
              <>
                <h2>{a.clinics}</h2>
                <ul className="term-list">
                  {ps.map((c) => (
                    <li key={c.slug}>
                      <Link href={hasLocal(c.slug) ? `/${lang}/clinics/${c.slug}` : `/clinics/${c.slug}`} hrefLang={hasLocal(c.slug) ? lang : "en"}>
                        {c.name}
                      </Link>{" "}
                      <span lang="ko">{c.koName}</span> · {c.areaLine}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </>
        );
      })()}

      <h2>{EXTRA[lang].changeTitle}</h2>
      <ul className="check-list">
        {EXTRA[lang].changeItems.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
      <h2>{EXTRA[lang].quoteTitle}</h2>
      <ul className="check-list">
        {EXTRA[lang].quoteItems.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
      <p className="note" style={{ marginTop: 12 }}>
        {EXTRA[lang].doctorNote} (
        <a href={LAW_ART45} rel="noopener" hrefLang="ko">
          {EXTRA[lang].lawLink}
        </a>
        )
      </p>
      <h2>{d.faqTitle}</h2>
      <dl className="term-list">
        {faq.map((f) => (
          <div key={f.q}>
            <dt>
              <strong>{f.q}</strong>
            </dt>
            <dd style={{ margin: "6px 0 0" }}>{f.a}</dd>
          </div>
        ))}
      </dl>

      {/* 이 시술이 들어간 비교 글(일·번체·간체판만 있음) */}
      {(GUIDE_LANGS as readonly string[]).includes(lang) &&
        Object.keys(GUIDE_I18N).some((g) => g.split("-").includes(slug.split("-")[0])) && (
          <ul className="term-list">
            {Object.keys(GUIDE_I18N)
              .filter((g) => g.split("-").includes(slug.split("-")[0]))
              .map((g) => (
                <li key={g}>
                  <Link href={`/${lang}/guides/${g}`}>{GUIDE_I18N[g][lang as GuideLang].seoTitle}</Link>
                </li>
              ))}
          </ul>
        )}

      {related.length > 0 && (
        <>
          <h2>{d.related}</h2>
          <ul className="term-list">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/${lang}/treatments/${r.slug}`}>
                  {nameIn(r, lang)}
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}

      <h2>{d.otherLanguages}</h2>
      <p className="note">
        <Link href={`/treatments/${slug}`} hrefLang="en">
          {d.seeEnglish}
        </Link>
        {LOCALES.filter((l) => l !== lang).map((l) => (
          <span key={l}>
            {" · "}
            <Link
              href={`/${l}/treatments/${slug}`}
              hrefLang={LOCALE_META[l].htmlLang}
            >
              {LOCALE_META[l].label}
            </Link>
          </span>
        ))}
        {" · "}
        <Link href="/glossary" hrefLang="en">
          {d.glossaryNote}
        </Link>
      </p>

      <p className="note" style={{ marginTop: 18 }}>
        {d.disclaimer}
      </p>
    </div>
  );
}
