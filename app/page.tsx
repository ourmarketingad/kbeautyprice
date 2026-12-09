// 첫 화면 — 2026-12-09 다시 구성(대표 「신뢰하고 클릭할지, 노출만으로 문의 오게, 가짜 같은 이미지 빼」).
// 순서: 무엇을 하는 곳인지 + 운영자·등록번호 → 병원 고르기(실제 원내 사진) → 공개 가격(실제 장비·제품 사진) → 예약 순서
// → 확인할 수 있는 근거 → 가격 차이 → 의사 → 계산기 → 자주 묻는 질문(FAQPage) → 안내 글 → 세 가지 가격 → 상담.
// AI 영상·AI 사물 그림은 모두 뺐다. 첫 화면 사진은 실제 서울 거리 사진(Unsplash).
import Link from "next/link";
import { preload } from "react-dom";
import type { Metadata } from "next";
import { Icon } from "@/components/Icons";
import { Odometer, WordTitle } from "@/components/Motion";
import PriceCheck from "@/components/PriceCheck";
import { FadeIn } from "@/components/HomeStory";
import { LINE_JA, LINE_TW, WHATSAPP } from "@/components/QuoteBar";
import { categories } from "@/data/categories";
import { guides } from "@/data/guides";
import { treatments } from "@/data/treatments";
import { PARTNERS } from "@/data/partners";
import providers from "@/data/registered-providers.json";
import { guideImage, treatmentImage } from "@/lib/images";
import { bandPhoto } from "@/lib/images";
import { COLLECTED, EVIDENCE, PRICES, VAT_LABEL, range, usd, won } from "@/lib/prices";
import { SITE } from "@/lib/site";

const REG = "A-2026-01-02-07119";

export const metadata: Metadata = {
  title: { absolute: "Find a clinic in Korea, compare published prices, book in English | KBeautyPrice" },
  description: `${PARTNERS.length} Seoul and Korea clinics you can book through one English-speaking coordinator, plus price ranges read from ${EVIDENCE.clinics} clinic websites. Every number shows its source count and date.`,
  alternates: { canonical: "/", languages: { en: "/", ja: "/ja", "zh-Hant": "/zh-Hant", "zh-Hans": "/zh-Hans", "x-default": "/" } },
};

const checked = new Date(COLLECTED + "T00:00:00Z").toLocaleDateString("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export default function HomePage() {
  preload("/img/photo/seoul-gangnam-m.webp", { as: "image", media: "(max-width: 760px)", fetchPriority: "high" });
  preload("/img/photo/seoul-gangnam.webp", { as: "image", media: "(min-width: 761px)", fetchPriority: "high" });
  const listed = treatments.flatMap((t) => {
    const row = PRICES.find((p) => p.slug === t.slug && p.kind === "list");
    return row ? [{ t, row }] : [];
  });
  const withData = new Set(listed.map((x) => x.t.slug));
  const calcOptions = listed.map(({ t, row }) => ({ slug: t.slug, name: t.en, row }));
  const popular = treatments
    .filter((t) => t.popularityRank && withData.has(t.slug))
    .sort((a, b) => (a.popularityRank ?? 99) - (b.popularityRank ?? 99));
  const ratios = PRICES.map((p) => p.high / p.low).sort((a, b) => a - b);
  const maxX = ratios[ratios.length - 1];
  const medX = ratios.length % 2 ? ratios[(ratios.length - 1) / 2] : (ratios[ratios.length / 2 - 1] + ratios[ratios.length / 2]) / 2;
  const vatUnclear = PRICES.filter((p) => p.vat !== "included" && p.vat !== "excluded").length;
  const doctors = PARTNERS.flatMap((c) => c.doctors.filter((d) => d.photo).map((d) => ({ d, c })));
  const cats = categories.filter((c) => treatments.some((t) => t.category === c.slug));
  // 실제 원내 사진이 있는 계약 병원 먼저 8곳
  const showcase = PARTNERS.filter((p) => p.hero && !p.arranged).slice(0, 8);
  const checkedReg = new Date(providers.checked + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

  // 자주 묻는 질문: 화면과 구조화 데이터가 같은 글자(가격 답은 자료에서 계산)
  const priceQs = popular.slice(0, 2).map(({ slug, en }) => {
    const row = listed.find((x) => x.t.slug === slug)!.row;
    return {
      q: `How much does ${en} cost in Seoul?`,
      a: `Clinic websites list ${row.spec} at ${range(row.low, row.high, won)} (about ${range(row.low, row.high, usd)}), across ${row.clinics} clinics we checked on ${checked}. ${VAT_LABEL[row.vat] ?? VAT_LABEL.unknown}. Your own price is the written quote after a consultation.`,
      href: `/treatments/${slug}`,
    };
  });
  const faq = [
    {
      q: "How do I book a clinic in Korea as a foreigner?",
      a: `Pick a clinic on KBeautyPrice and send a visit request. COMEDI, run by OUR Marketing (registered foreign patient facilitator ${REG}), replies within 24 hours with the times the clinic can offer.`,
      href: "/clinics",
    },
    ...priceQs,
    {
      q: "Do I need to speak Korean?",
      a: "No. You can ask in English on WhatsApp, or in Japanese or Traditional Chinese on LINE. Each clinic page lists the languages the clinic itself states.",
      href: "/clinics",
    },
    {
      q: "Is the price on this site what I will pay?",
      a: "No. A range is what clinics publish on their own websites, shown only when three or more clinics list the same item at the same size. What you pay is the clinic's written quote after a doctor sees you.",
      href: "/how-prices-work",
    },
    {
      q: "Who runs KBeautyPrice and who pays for it?",
      a: "OUR Marketing (아워마케팅), a Seoul company that also runs COMEDI. Nobody pays to appear in a price range. Clinics may pay COMEDI a referral fee, explained in writing before you book.",
      href: "/about",
    },
    {
      q: "Are the clinics registered for foreign patients?",
      a: `The other clinics on our list come from Korea's registry of institutions registered to treat foreign patients (Medical Korea), checked on ${checkedReg}. Each clinic page shows the facts we confirmed on the clinic's own website and the date.`,
      href: "/clinics",
    },
  ];
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "ItemList",
        name: "Clinics you can book through COMEDI",
        itemListElement: PARTNERS.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}/clinics/${p.slug}`, name: p.name })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="band band-home band-photo" style={bandPhoto("seoul-gangnam")}>
        <div className="wrap">
          <WordTitle text="Find a clinic in Korea and know the price first" />
          <p className="band-lead">
            {PARTNERS.length} clinics you can book in English · {EVIDENCE.prices} prices read on {EVIDENCE.clinics} clinic
            websites · checked {checked}
          </p>
          <form action="/treatments" method="get" className="band-search" role="search">
            <label className="sr-only" htmlFor="q">
              Search treatments
            </label>
            <Icon name="search" size={20} />
            <input id="q" name="q" type="search" placeholder="Ultherapy, jaw botox, 리쥬란" autoComplete="off" />
            <button type="submit">Search</button>
          </form>
          <nav className="band-entry" aria-label="Start here">
            <Link href="/clinics">
              <Icon name="clinic" size={18} /> Find a clinic
            </Link>
            <Link href="/treatments">
              <Icon name="price" size={18} /> Compare prices
            </Link>
            <a href={WHATSAPP}>
              <Icon name="chat" size={18} /> Ask on WhatsApp
            </a>
          </nav>
          <p className="band-reg">
            Run by OUR Marketing, Seoul · Korea foreign patient facilitator registration <strong>{REG}</strong>
          </p>
        </div>
      </section>

      <div className="sheet home-ed">
        <div className="wrap">
          <nav className="tiles" aria-label="Treatment categories">
            {cats.slice(0, 7).map((c) => (
              <Link key={c.slug} href={`/treatments?category=${c.slug}`}>
                <span>
                  <Icon name={c.slug} size={26} />
                </span>
                {c.en}
              </Link>
            ))}
            <Link href="/treatments">
              <span>
                <Icon name="arrow" size={26} />
              </span>
              All prices
            </Link>
          </nav>

          <section aria-labelledby="book">
            <div className="sec-row">
              <h2 id="book">Clinics you can book in English</h2>
              <Link href="/clinics">All {PARTNERS.length}</Link>
            </div>
            <p className="sec-sub">
              Photos from each clinic · facts and doctors checked on the clinic&apos;s own website · advertising information, not a ranking
            </p>
            <ul className="finder-grid home-clinics">
              {showcase.map((p) => (
                <li key={p.slug} className="finder-card">
                  <Link href={`/clinics/${p.slug}`} className="finder-photo">
                    <img src={p.hero!.src} alt={p.hero!.alt} width={640} height={420} loading="lazy" />
                  </Link>
                  <div className="finder-body">
                    <p className="finder-where">{p.areaLine}</p>
                    <h3>
                      <Link href={`/clinics/${p.slug}`}>{p.name}</Link>
                    </h3>
                    <p className="finder-ko" lang="ko">{p.koName}</p>
                    <p className="finder-tag">{p.tagline}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="home-more">
              <Link className="btn" href="/clinics">
                See all {PARTNERS.length} clinics, plus every clinic registered for foreign patients
              </Link>
            </p>
          </section>

          <section aria-labelledby="ranges">
            <div className="sec-row">
              <h2 id="ranges">Published prices in Seoul</h2>
              <Link href="/treatments">See all</Link>
            </div>
            <p className="sec-sub">
              {listed.length} treatments · three clinics or more · listed prices on clinic websites · product photos are the manufacturers&apos;
            </p>
            <ul className="rail">
              {listed.map(({ t, row }, i) => {
                const img = treatmentImage(t.slug);
                return (
                  <li key={t.slug}>
                    <Link href={`/treatments/${t.slug}`} className="rail-card">
                      {img ? (
                        <img className="rail-product" src={img} alt={`${t.en} product photo`} width={640} height={480} loading={i > 2 ? "lazy" : "eager"} />
                      ) : (
                        <span className="card-noimg" aria-hidden="true">{t.en}</span>
                      )}
                      <span className="rail-body">
                        <span className="rail-name">{row.spec}</span>
                        <span className="rail-ko" lang="ko">{t.ko}</span>
                        <strong>
                          <Odometer value={won(row.low)} />
                        </strong>
                        <span className="rail-to">to {won(row.high)}</span>
                        <span className="rail-meta">
                          ≈ {range(row.low, row.high, usd)} · {row.clinics} clinics
                          <br />
                          {VAT_LABEL[row.vat] ?? VAT_LABEL.unknown}
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>

          <section aria-labelledby="how">
            <div className="sec-row">
              <h2 id="how">How booking works</h2>
            </div>
            <ol className="how-list">
              <li>
                <span className="step-no">01</span>
                <h3>Pick a clinic or a treatment</h3>
                <p>Filter by specialty, area and language. Each clinic page shows its doctors, address, nearest station and hours.</p>
              </li>
              <li>
                <span className="step-no">02</span>
                <h3>Send one request to COMEDI</h3>
                <p>COMEDI asks the clinic for you and replies within 24 hours with the times the clinic can offer.</p>
              </li>
              <li>
                <span className="step-no">03</span>
                <h3>Get the plan in writing</h3>
                <p>The doctor decides what suits you at the consultation. You get the clinic&apos;s quote item by item before you pay.</p>
              </li>
            </ol>
            <p className="note">
              Clinics may pay COMEDI a referral fee, explained in writing before you book. Nobody pays to appear in a price range.
            </p>
          </section>

          <section aria-labelledby="trust" className="trust">
            <div className="sec-row">
              <h2 id="trust">What you can check yourself</h2>
            </div>
            <dl className="trust-grid">
              <div>
                <dt>Who runs this</dt>
                <dd>
                  OUR Marketing (아워마케팅), 12F Daeryung Seocho Tower, Seoul. Foreign patient facilitator registration {REG}.{" "}
                  <Link href="/about">About us</Link>
                </dd>
              </div>
              <div>
                <dt>Where prices come from</dt>
                <dd>
                  {EVIDENCE.prices} prices on {EVIDENCE.pages} pages of {EVIDENCE.clinics} clinic websites, read on {checked}.{" "}
                  <Link href="/how-prices-work">Method</Link>
                </dd>
              </div>
              <div>
                <dt>Doctors</dt>
                <dd>Names and specialist titles as each clinic prints them on its own site. No title is added that the clinic does not state.</dd>
              </div>
              <div>
                <dt>No reviews, no before-and-after photos</dt>
                <dd>Korean medical advertising law limits them, so we show sources and dates instead.</dd>
              </div>
            </dl>
          </section>

          <section className="statement bleed" aria-labelledby="statement">
            <div className="statement-in">
              <p className="statement-kicker">Seoul clinic prices, {COLLECTED.slice(0, 4)}</p>
              <h2 id="statement">
                The same treatment, up to <em>{maxX.toFixed(1)}×</em> apart.
              </h2>
              <FadeIn className="statement-facts">
                <dl>
                  <div>
                    <dt>Typical gap, high to low</dt>
                    <dd>{medX.toFixed(1)}×</dd>
                  </div>
                  <div>
                    <dt>Ranges where VAT differs or is not stated</dt>
                    <dd>
                      {vatUnclear} of {PRICES.length}
                    </dd>
                  </div>
                  <div>
                    <dt>Prices read on clinic websites</dt>
                    <dd>{EVIDENCE.prices}</dd>
                  </div>
                </dl>
                <Link className="statement-link" href="/report/seoul-clinic-prices-2026">
                  Read the 2026 report
                </Link>
              </FadeIn>
            </div>
          </section>

          {doctors.length > 0 && (
            <section aria-labelledby="partners">
              <div className="sec-row">
                <h2 id="partners">Doctors you can ask</h2>
                <Link href="/clinics">See all</Link>
              </div>
              <p className="sec-sub">Photos from each clinic · advertising information, not a ranking</p>
              <ul className="doc-rail">
                {doctors.map(({ d, c }) => (
                  <li key={c.slug + d.name}>
                    <Link href={`/clinics/${c.slug}`}>
                      <img src={d.photo!} alt={`${d.name}, ${c.name}`} width={600} height={800} loading="lazy" />
                      <span className="doc-meta">
                        <strong>{d.name}</strong>
                        <span>{c.name}</span>
                        {d.board && <span className="doc-board">{d.board}</span>}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className="home-calc">
            <PriceCheck options={calcOptions} />
          </div>

          <section aria-labelledby="faq">
            <div className="sec-row">
              <h2 id="faq">Questions people ask before booking</h2>
            </div>
            <div className="faq">
              {faq.map((f) => (
                <details key={f.q}>
                  <summary>
                    <h3>{f.q}</h3>
                  </summary>
                  <p>
                    {f.a} <Link href={f.href}>More</Link>
                  </p>
                </details>
              ))}
            </div>
          </section>

          <section aria-labelledby="guides">
            <div className="sec-row">
              <h2 id="guides">Read before you book</h2>
              <Link href="/guides">All guides</Link>
            </div>
            <ul className="guide-cards">
              {guides.slice(0, 3).map((g) => (
                <li key={g.slug}>
                  <Link href={`/guides/${g.slug}`}>
                    <span>
                      <span className="guide-group">{g.group}</span>
                      <strong>{g.title}</strong>
                    </span>
                    <img src={guideImage(g.slug)} alt="" width={640} height={480} loading="lazy" />
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/submit" className="report-card">
                  <span>
                    <span className="guide-group">Help others</span>
                    <strong>Paid in Korea? Report what you paid</strong>
                    <span className="report-sub">No name needed. Published after five reports.</span>
                  </span>
                </Link>
              </li>
            </ul>
          </section>

          <section aria-labelledby="kinds">
            <div className="sec-row">
              <h2 id="kinds">Three prices, three meanings</h2>
            </div>
            <div className="kinds">
              <div>
                <h3>Listed price</h3>
                <p>The clinic&apos;s regular or pre-discount price on its page.</p>
              </div>
              <div>
                <h3>Event price</h3>
                <p>Limited by date or by who qualifies. We keep it separate.</p>
              </div>
              <div className="kinds-key">
                <h3>Your written quote</h3>
                <p>What a clinic proposes for you, item by item. This one counts.</p>
              </div>
            </div>
          </section>

          <section className="cta-dark home-cta cta-photo band-photo bleed" style={bandPhoto("seoul-namsan")}>
            <h2>Tell us what you want done and when you are in Korea</h2>
            <p>
              COMEDI, run by the same company, asks the clinic and replies within 24 hours. Clinics may pay COMEDI a
              referral fee, explained in writing before you book.
            </p>
            <div>
              <a className="btn" href={WHATSAPP}>
                <Icon name="chat" size={18} /> WhatsApp
              </a>
              <a className="btn-soft" href={LINE_JA} lang="ja">
                LINE 日本語
              </a>
              <a className="btn-soft" href={LINE_TW} lang="zh-Hant">
                LINE 繁中
              </a>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
