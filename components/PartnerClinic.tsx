// 코메디 협력 병원 쪽(/clinics/[slug]). 자료는 data/partners.ts. 금액은 싣지 않는다(2026-11-11 대표 결정).
import Link from "next/link";
import QuoteBar, { LINE_JA, WHATSAPP } from "@/components/QuoteBar";
import { treatments } from "@/data/treatments";
import { comediConsult, type Partner } from "@/data/partners";
import { SITE } from "@/lib/site";

// 화면 글자. 일본어 쪽(/ja/clinics/<slug>)은 LINE 상담, 시술 칩은 /ja/treatments 로.
const UI = {
  en: {
    list: "Clinics", crumb: "Partner clinic of COMEDI · Advertising information",
    askTitle: "Price: written quote after consultation",
    askBody: "We do not publish this clinic\u2019s prices. Send your plan and the clinic replies with an itemised written quote: product, amount, sessions, and whether 10% VAT is included.",
    askBtn: "Ask on WhatsApp", form: "Consultation form",
    txTitle: "Treatments the clinic lists", txNote: "Each link opens the Seoul price page for that treatment (ranges from many clinics, not this clinic\u2019s price).",
    what: "What the clinic does", doctors: "Doctors", dr: (n: string) => `Dr ${n}`, noBoard: "Board not stated", photos: "Clinic photos",
    steps: "How a visit works", visit: "Location and hours", address: "Address", station: "Nearest station", hours: "Hours", faq: "Questions",
    tail: "COMEDI, run by the same company as KBeautyPrice, arranges consultations; clinics may pay COMEDI a referral fee, explained in writing before you book. Whether a treatment suits you is for a doctor to decide at consultation.",
  },
  ja: {
    list: "提携クリニック", crumb: "COMEDI の提携クリニック · 広告",
    askTitle: "料金：カウンセリング後の書面見積もり",
    askBody: "このクリニックの料金は掲載していません。ご希望の内容を送ると、クリニックが製剤・量・回数・10%の付加価値税の有無を書いた見積もりを書面で返します。",
    askBtn: "LINEで相談（日本語）", form: "相談フォーム",
    txTitle: "クリニックが案内している施術", txNote: "各リンクはその施術のソウルの料金ページです（多くのクリニックの料金の範囲で、このクリニックの料金ではありません）。",
    what: "診療内容", doctors: "医師", dr: (n: string) => `${n} 医師`, noBoard: "専門医資格の記載なし", photos: "院内の写真",
    steps: "受診の流れ", visit: "所在地・診療時間", address: "住所", station: "最寄り駅", hours: "診療時間", faq: "よくある質問",
    tail: "相談の手配は KBeautyPrice と同じ会社が運営する COMEDI が行います。クリニックから COMEDI に紹介料が支払われることがあり、予約前に書面でお知らせします。施術が合うかどうかは、カウンセリングで医師が判断します。",
  },
} as const;

export default function PartnerClinic({ p, lang = "en" }: { p: Partner; lang?: "en" | "ja" }) {
  const u = UI[lang];
  const ja = lang === "ja";
  const base = ja ? "/ja" : "";
  const tx = p.treatmentSlugs
    .map((s) => treatments.find((t) => t.slug === s))
    .filter((t): t is (typeof treatments)[number] => Boolean(t));
  const wa = ja ? LINE_JA : `${WHATSAPP}?text=${encodeURIComponent(`Hello, I would like a written quote from ${p.name}.`)}`;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalClinic",
        name: p.name,
        alternateName: p.koName,
        url: `${SITE}${base}/clinics/${p.slug}`,
        ...(ja ? { inLanguage: "ja" } : {}),
        ...(p.hero ? { image: `${SITE}${p.hero.src}` } : {}),
        address: { "@type": "PostalAddress", streetAddress: p.address, addressCountry: "KR" },
        description: p.lead,
        ...(p.specialties.length ? { knowsAbout: p.specialties } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: u.list, item: `${SITE}${base}/clinics` },
          { "@type": "ListItem", position: 2, name: p.name, item: `${SITE}${base}/clinics/${p.slug}` },
        ],
      },
      ...(p.faq.length
        ? [
            {
              "@type": "FAQPage",
              mainEntity: p.faq.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]
        : []),
    ],
  };
  return (
    <div className={ja ? "wrap detail partner" : "wrap detail has-quote-bar partner"} lang={lang}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <p className="note">
        <Link href={`${base}/clinics`}>{u.list}</Link> · {u.crumb}
      </p>
      <h1 className="detail-title">{p.name}</h1>
      <p className="sub">
        <span lang="ko">{p.koName}</span> · {p.areaLine}
      </p>
      <p className="partner-tagline">{p.tagline}</p>

      <div className="partner-top">
        {p.hero && (
          <figure className="partner-hero">
            <img src={p.hero.src} alt={p.hero.alt} width={1200} height={800} style={p.hero.position ? { objectPosition: p.hero.position } : undefined} />
            <figcaption>{p.hero.caption}</figcaption>
          </figure>
        )}
        <div>
          <p>{p.lead}</p>
          <div className="cta-band partner-ask">
            <p>
              <strong>{u.askTitle}</strong>
              {u.askBody}
            </p>
            <span className="btn-pair">
              <a className="btn" href={wa}>
                {u.askBtn}
              </a>
              <a className="btn-line" href={ja ? comediConsult(p.slug).replace("lang=en", "lang=ja") : comediConsult(p.slug)}>
                {u.form}
              </a>
            </span>
          </div>
        </div>
      </div>

      {p.facts.length > 0 && (
        <dl className="partner-facts">
          {p.facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {tx.length > 0 && (
        <section className="section" aria-labelledby="tx">
          <h2 id="tx">{u.txTitle}</h2>
          <p className="note">
            {u.txNote}
          </p>
          <div className="chips">
            {tx.map((t) => (
              <Link key={t.slug} href={`${base}/treatments/${t.slug}`}>
                {ja ? t.ja || t.en : t.en}
              </Link>
            ))}
          </div>
        </section>
      )}

      {p.treatments.length > 0 && (
        <section className="section" aria-labelledby="what">
          <h2 id="what">{u.what}</h2>
          <ul className="partner-tx">
            {p.treatments.map((t) => (
              <li key={t.title}>
                <strong>{t.title}</strong>
                <p>{t.text}</p>
                <p className="note">{t.items}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {p.doctors.length > 0 && (
        <section className="section" aria-labelledby="doctors">
          <h2 id="doctors">{u.doctors}</h2>
          <ul className="partner-docs">
            {p.doctors.map((d) => (
              <li key={d.name}>
                {d.photo && <img src={d.photo} alt={u.dr(d.name)} width={240} height={300} loading="lazy" />}
                <strong>{u.dr(d.name)}</strong>
                {d.koName && <span lang="ko"> {d.koName}</span>}
                <p className="note">{d.board ?? d.boardNote ?? u.noBoard}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {p.gallery.length > 0 && (
        <section className="section" aria-label={u.photos}>
          <ul className="partner-gallery">
            {p.gallery.map((g) => (
              <li key={g.src}>
                <img src={g.src} alt={g.alt} width={800} height={600} loading="lazy" />
              </li>
            ))}
          </ul>
        </section>
      )}

      {p.steps.length > 0 && (
        <section className="section" aria-labelledby="steps">
          <h2 id="steps">{u.steps}</h2>
          <ol className="check-list">
            {p.steps.map((s) => (
              <li key={s.title}>
                <strong>{s.title}.</strong> {s.text}
              </li>
            ))}
          </ol>
        </section>
      )}

      <section className="section" aria-labelledby="visit">
        <h2 id="visit">{u.visit}</h2>
        <dl className="partner-facts">
          <div>
            <dt>{u.address}</dt>
            <dd>{p.address}</dd>
          </div>
          {p.nearestStation && (
            <div>
              <dt>{u.station}</dt>
              <dd>{p.nearestStation}</dd>
            </div>
          )}
          {p.hours && (
            <div>
              <dt>{u.hours}</dt>
              <dd>{p.hours}</dd>
            </div>
          )}
        </dl>
      </section>

      {p.faq.length > 0 && (
        <section className="section" aria-labelledby="faq">
          <h2 id="faq">{u.faq}</h2>
          <div className="faq">
            {p.faq.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      <p className="note">
        {ja ? "クリニック提供の資料" : "Information from the clinic\u2019s own materials"}
        {p.photoSource ? <>{ja ? "と公式サイト（" : " and website ("}<a href={p.photoSource} rel="noopener">{p.photoSource.replace(/^https?:\/\//, "")}</a>{ja ? "）" : ")"}</> : null}
        {ja ? `をもとに作成。確認日 ${p.checked}。` : `, checked ${p.checked}.`} {u.tail}
      </p>
      {!ja && <QuoteBar treatment={`a consultation at ${p.name}`} />}
    </div>
  );
}
