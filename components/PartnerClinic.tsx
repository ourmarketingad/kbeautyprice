// 코메디 협력 병원 쪽(/clinics/[slug]). 자료는 data/partners.ts. 금액은 싣지 않는다(2026-11-11 대표 결정).
import Link from "next/link";
import QuoteBar, { LINE_JA, LINE_TW, WHATSAPP } from "@/components/QuoteBar";
import { treatments } from "@/data/treatments";
import { comediConsult, type Partner } from "@/data/partners";
import { SITE } from "@/lib/site";

// 병원 안내 사이트(아워마케팅이 운영). 병원 소개 쪽에서만 한 번 연결하고 전 쪽 하단에는 넣지 않는다.
// 소개 수수료 관계가 있어 링크에 rel="sponsored" 를 붙인다.
const GUIDES: Record<string, string> = {
  lewell: "https://thegangnamskinclinic.com",
  "maison-piv": "https://cheongdamlift.com",
  cell365well: "https://seoulstemcellguide.com",
};

const GUIDE_UI = {
  en: { path: "/", before: (n: string) => `Treatment, recovery and visit guides for ${n}: `, after: ". OUR Marketing, the company behind KBeautyPrice, runs that site." },
  ja: { path: "/ja/", before: (n: string) => `${n}の施術・回復・受診の案内：`, after: "（KBeautyPriceと同じOUR Marketingが運営するサイトです）" },
  "zh-Hant": { path: "/zh-tw/", before: (n: string) => `${n}的療程、恢復與就診說明：`, after: "（由經營KBeautyPrice的OUR Marketing營運）" },
};

// 화면 글자. 일본어(/ja)·번체(/zh-Hant) 쪽은 LINE 상담, 시술 칩은 같은 언어의 시술 쪽으로.
const UI = {
  en: {
    list: "Clinics", crumb: "Partner clinic of COMEDI · Advertising information", crumbArranged: "Clinic arranged through COMEDI (not yet a contracted partner) · Advertising information",
    askTitle: "Price: written quote after consultation",
    askBody: "We do not publish this clinic\u2019s prices. Send your plan and the clinic replies with an itemised written quote: product, amount, sessions, and whether 10% VAT is included.",
    askBtn: "Ask on WhatsApp", form: "Consultation form",
    pricedTitle: "Price: listed by the clinic", pricedBody: "The clinic gave us its prices in writing; they are listed below. Send your plan and we confirm the date and the total with the clinic before you book.", priceH: "Prices",
    txTitle: "Treatments the clinic lists", txNote: "Each link opens the Seoul price page for that treatment (ranges from many clinics, not this clinic\u2019s price).",
    what: "What the clinic does", doctors: "Doctors", dr: (n: string) => `Dr ${n}`, noBoard: "Board not stated", photos: "Clinic photos",
    steps: "How a visit works", visit: "Location and hours", address: "Address", station: "Nearest station", hours: "Hours", faq: "Questions",
    tail: "COMEDI, run by the same company as KBeautyPrice, arranges consultations; clinics may pay COMEDI a referral fee, explained in writing before you book. Whether a treatment suits you is for a doctor to decide at consultation.",
    src1: "Information from the clinic\u2019s own materials", src2: " and website (", src3: ")", src4: (d: string) => `, checked ${d}.`,
  },
  ja: {
    list: "提携クリニック", crumb: "COMEDI の提携クリニック · 広告", crumbArranged: "COMEDI が手配するクリニック（まだ契約前） · 広告",
    askTitle: "料金：カウンセリング後の書面見積もり",
    askBody: "このクリニックの料金は掲載していません。ご希望の内容を送ると、クリニックが製剤・量・回数・10%の付加価値税の有無を書いた見積もりを書面で返します。",
    askBtn: "LINEで相談（日本語）", form: "相談フォーム",
    pricedTitle: "料金：クリニックが示した料金", pricedBody: "クリニックから書面で受け取った料金を下に載せています。ご希望を送っていただければ、予約前に日程と合計金額をクリニックに確認します。", priceH: "料金",
    txTitle: "クリニックが案内している施術", txNote: "各リンクはその施術のソウルの料金ページです（多くのクリニックの料金の範囲で、このクリニックの料金ではありません）。",
    what: "診療内容", doctors: "医師", dr: (n: string) => `${n} 医師`, noBoard: "専門医資格の記載なし", photos: "院内の写真",
    steps: "受診の流れ", visit: "所在地・診療時間", address: "住所", station: "最寄り駅", hours: "診療時間", faq: "よくある質問",
    tail: "相談の手配は KBeautyPrice と同じ会社が運営する COMEDI が行います。クリニックから COMEDI に紹介料が支払われることがあり、予約前に書面でお知らせします。施術が合うかどうかは、カウンセリングで医師が判断します。",
    src1: "クリニック提供の資料", src2: "と公式サイト（", src3: "）", src4: (d: string) => `をもとに作成。確認日 ${d}。`,
  },
  "zh-Hant": {
    list: "合作診所", crumb: "COMEDI 合作診所 · 廣告", crumbArranged: "由 COMEDI 安排的診所（尚未簽約） · 廣告",
    askTitle: "價格：諮詢後提供書面報價",
    askBody: "本站不刊登這家診所的價格。傳送你想做的療程後，診所會回覆寫明產品、劑量、次數，以及是否含10%加值稅的逐項書面報價。",
    askBtn: "LINE 諮詢（繁體中文）", form: "諮詢表單",
    pricedTitle: "價格：診所提供的價格", pricedBody: "下方是診所以書面提供給我們的價格。傳送你的需求後，我們會在預約前向診所確認日期與總金額。", priceH: "價格",
    txTitle: "診所列出的療程", txNote: "每個連結都會開啟該療程的首爾價格頁（多家診所的價格範圍，不是這家診所的價格）。",
    what: "診療內容", doctors: "醫師", dr: (n: string) => `${n} 醫師`, noBoard: "未載明專科", photos: "院內照片",
    steps: "就診流程", visit: "地點與時間", address: "地址", station: "最近車站", hours: "看診時間", faq: "常見問題",
    tail: "諮詢由與 KBeautyPrice 同公司經營的 COMEDI 安排；診所可能支付 COMEDI 介紹費，預約前會以書面說明。療程是否適合你，由醫師在諮詢時判斷。",
    src1: "資料來自診所提供的資料", src2: "與官網（", src3: "）", src4: (d: string) => `，確認日期 ${d}。`,
  },
} as const;

export default function PartnerClinic({ p, lang = "en" }: { p: Partner; lang?: "en" | "ja" | "zh-Hant" }) {
  const u = UI[lang];
  const guide = GUIDES[p.slug];
  const g = GUIDE_UI[lang];
  const loc = lang !== "en";
  const base = loc ? `/${lang}` : "";
  const nameKey = lang === "ja" ? "ja" : "zh-TW";
  const tx = p.treatmentSlugs
    .map((s) => treatments.find((t) => t.slug === s))
    .filter((t): t is (typeof treatments)[number] => Boolean(t));
  const wa = lang === "ja" ? LINE_JA : lang === "zh-Hant" ? LINE_TW : `${WHATSAPP}?text=${encodeURIComponent(`Hello, I would like a written quote from ${p.name}.`)}`;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalClinic",
        "@id": `${SITE}${base}/clinics/${p.slug}#clinic`,
        name: p.name,
        alternateName: p.koName,
        url: `${SITE}${base}/clinics/${p.slug}`,
        ...(loc ? { inLanguage: lang } : {}),
        ...(p.hero ? { image: `${SITE}${p.hero.src}` } : {}),
        address: { "@type": "PostalAddress", streetAddress: p.address, addressCountry: "KR" },
        description: p.lead,
        ...(p.specialties.length ? { knowsAbout: p.specialties } : {}),
        ...(p.languages?.length ? { availableLanguage: p.languages } : {}),
        ...(p.website ? { sameAs: [p.website] } : {}),
      },
      // 의사 이름·자격은 병원 공식 사이트 대조본 그대로(2026-12-09), 없는 자격은 넣지 않는다.
      ...p.doctors.map((d) => ({
        "@type": "Person",
        name: d.name,
        ...(d.koName ? { alternateName: d.koName } : {}),
        ...(d.board ? { jobTitle: `Board certification: ${d.board}` } : {}),
        worksFor: { "@id": `${SITE}${base}/clinics/${p.slug}#clinic` },
      })),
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
    <div className={loc ? "wrap detail partner" : "wrap detail has-quote-bar partner"} lang={lang}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <p className="note">
        <Link href={`${base}/clinics`}>{u.list}</Link> · {p.arranged ? u.crumbArranged : u.crumb}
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
              <strong>{p.prices ? u.pricedTitle : u.askTitle}</strong>
              {p.prices ? u.pricedBody : u.askBody}
            </p>
            <span className="btn-pair">
              <a className="btn" href={wa}>
                {u.askBtn}
              </a>
              <a className="btn-line" href={loc ? comediConsult(p.slug).replace("lang=en", lang === "ja" ? "lang=ja" : "lang=zh-tw") : comediConsult(p.slug)}>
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

      {p.prices && p.prices.length > 0 && (
        <section className="section" aria-labelledby="prices">
          <h2 id="prices">{u.priceH}</h2>
          <ul className="price-panels">
            {p.prices.map((r) => (
              <li key={r.label}>
                <div className="price-row">
                  <span className="price-name">
                    {r.label}
                    {r.note && <span className="price-spec">{r.note}</span>}
                  </span>
                  <span className="price-val">{r.price}</span>
                </div>
              </li>
            ))}
          </ul>
          {p.priceNote && <p className="note">{p.priceNote}</p>}
        </section>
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
                {loc ? t[nameKey] || t.en : t.en}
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
          {guide && (
            <p className="note">
              {g.before(p.name)}
              <a href={`${guide}${g.path}`} rel="sponsored noopener" target="_blank">
                {guide.replace("https://", "")}
              </a>
              {g.after}
            </p>
          )}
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
                {d.koName && lang !== "zh-Hant" && <span lang="ko"> {d.koName}</span>}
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
        {u.src1}
        {p.photoSource ? <>{u.src2}{p.photoSource.replace(/^https?:\/\//, "").replace(/\/.*$/, "")}{u.src3}</> : null}
        {u.src4(p.checked)} {u.tail}
      </p>
      {!loc && <QuoteBar treatment={`a consultation at ${p.name}`} />}
    </div>
  );
}
