// 첫 화면 — 시안 B(2026-11-06 대표 선택): 코랄 머리 띠 + 흰 검색 → 위로 겹치는 흰 판(아이콘 타일·가격 카드 띠·계산기·글)
// 옛 첫 화면 내용은 모두 남겼다: 검색·많이 찾는 시술·계산기·근거 숫자·분류·가격·글·세 가지 가격·상담. 옛 사진 카드 3장은 가격 띠·글·제보 칸으로 옮겼다.
import Link from "next/link";
import { preload } from "react-dom";
import { Icon } from "@/components/Icons";
import { Odometer, WordTitle } from "@/components/Motion";
import PriceCheck from "@/components/PriceCheck";
import { FadeIn, StackSteps } from "@/components/HomeStory";
import { LINE_JA, LINE_TW, WHATSAPP } from "@/components/QuoteBar";
import { categories } from "@/data/categories";
import { guides } from "@/data/guides";
import { treatments } from "@/data/treatments";
import { PARTNERS } from "@/data/partners";
import { guideImage, treatmentImage } from "@/lib/images";
import { bandPhoto } from "@/lib/images";
import { COLLECTED, EVIDENCE, PRICES, VAT_LABEL, range, usd, won } from "@/lib/prices";

// 대표주소. 홈에 canonical 이 없어 들어가지 않았다(2026-11-23 확인).
export const metadata = { alternates: { canonical: "/" } };

const checked = new Date(COLLECTED + "T00:00:00Z").toLocaleDateString("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export default function HomePage() {
  // 첫 화면 띠 뒤 사진을 먼저 받는다(첫 화면 큰 그림 시간이 늦어지지 않게)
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
    .sort((a, b) => (a.popularityRank ?? 99) - (b.popularityRank ?? 99))
    .slice(0, 4);
  // 큰 숫자 띠: 리포트 쪽과 같은 계산(손으로 적지 않는다)
  const ratios = PRICES.map((p) => p.high / p.low).sort((a, b) => a - b);
  const maxX = ratios[ratios.length - 1];
  const medX = ratios.length % 2 ? ratios[(ratios.length - 1) / 2] : (ratios[ratios.length / 2 - 1] + ratios[ratios.length / 2]) / 2;
  const vatUnclear = PRICES.filter((p) => p.vat !== "included" && p.vat !== "excluded").length;
  const doctors = PARTNERS.flatMap((c) => c.doctors.filter((d) => d.photo).map((d) => ({ d, c })));
  const cats = categories.filter((c) =>
    treatments.some((t) => t.category === c.slug),
  );
  return (
    <>
      <section className="band band-home band-photo" style={bandPhoto("seoul-gangnam")}>
        {/* 배경 영상(2026-12-03 대표 결정: 유넬 히어로용 AI 모델 영상을 글자 빼고 재사용). 못 틀면 서울 사진이 그대로 보인다. */}
        <video className="band-video" autoPlay muted loop playsInline preload="auto" aria-hidden="true">
          <source src="/video/hero-m.mp4" type="video/mp4" media="(max-width: 760px)" />
          <source src="/video/hero-pc.mp4" type="video/mp4" />
        </video>
        <p className="band-video-note">AI-generated video</p>
        <div className="wrap">
          <WordTitle text="Clinic prices in Seoul, checked for you" />
          <form action="/treatments" method="get" className="band-search" role="search">
            <label className="sr-only" htmlFor="q">
              Search treatments
            </label>
            <Icon name="search" size={20} />
            <input
              id="q"
              name="q"
              type="search"
              placeholder="Ultherapy, jaw botox, 리쥬란"
              autoComplete="off"
            />
            <button type="submit">Search</button>
          </form>
          <nav className="band-pop" aria-label="Often searched">
            {popular.map((t) => (
              <Link key={t.slug} href={`/treatments/${t.slug}`}>
                {t.en}
              </Link>
            ))}
          </nav>
          <dl className="band-proof">
            <div>
              <dt>Prices read</dt>
              <dd>{EVIDENCE.prices}</dd>
            </div>
            <div>
              <dt>Clinic websites</dt>
              <dd>{EVIDENCE.clinics}</dd>
            </div>
            <div>
              <dt>Checked</dt>
              <dd>{checked}</dd>
            </div>
          </dl>
        </div>
      </section>

      <div className="sheet home-ed">
        <div className="wrap">
          <nav className="tiles" aria-label="Treatment categories">
            {/* 휴대폰 4칸 × 2줄이 꽉 차게: 분류 7개 + 전체 */}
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

          <section aria-labelledby="ranges">
            <div className="sec-row">
              <h2 id="ranges">Published prices</h2>
              <Link href="/treatments">See all</Link>
            </div>
            <p className="sec-sub">
              {listed.length} treatments · three clinics or more · listed prices on clinic websites
            </p>
            <ul className="rail">
              {listed.map(({ t, row }, i) => (
                <li key={t.slug}>
                  <Link href={`/treatments/${t.slug}`} className="rail-card">
                    <img
                      src={treatmentImage(t.slug)}
                      alt=""
                      width={640}
                      height={480}
                      loading={i > 2 ? "lazy" : "eager"}
                    />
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
              ))}
            </ul>
          </section>

          <section className="steps" aria-labelledby="steps">
            <div className="sec-row">
              <h2 id="steps">How a price gets on this site</h2>
              <Link href="/how-prices-work">Method</Link>
            </div>
            <StackSteps>
              <div className="step">
                <div className="step-text">
                  <span className="step-no">01</span>
                  <h3>We read the clinic&apos;s own website</h3>
                  <p>
                    {EVIDENCE.prices} prices from {EVIDENCE.pages} pages on {EVIDENCE.clinics} Seoul clinic websites.
                    We do not use advertising copy or prices sent to us by agencies.
                  </p>
                </div>
                <img src="/img/hero-price-lg.webp" alt="" width={1448} height={1086} loading="lazy" />
              </div>
              <div className="step">
                <div className="step-text">
                  <span className="step-no">02</span>
                  <h3>Three clinics, same item, or no range</h3>
                  <p>
                    A range appears only when three or more clinics publish the same product at the same size. That
                    leaves {PRICES.length} ranges today. One unusual clinic cannot set the number.
                  </p>
                </div>
                <img src="/img/hero-report-lg.webp" alt="" width={1448} height={1086} loading="lazy" />
              </div>
              <div className="step">
                <div className="step-text">
                  <span className="step-no">03</span>
                  <h3>Listed and event prices kept apart</h3>
                  <p>
                    Event and first-visit prices follow their own rules, so they never mix with listed prices. Each
                    range says whether clinics include 10% VAT.
                  </p>
                </div>
                <img src="/img/guide-b-lg.webp" alt="" width={1448} height={1086} loading="lazy" />
              </div>
              <div className="step">
                <div className="step-text">
                  <span className="step-no">04</span>
                  <h3>Dated, and checked again</h3>
                  <p>
                    Every range carries the day we checked it, last on {checked}. Clinics are not named next to a
                    price and nobody pays to be listed.
                  </p>
                </div>
                <img src="/img/guide-c-lg.webp" alt="" width={1448} height={1086} loading="lazy" />
              </div>
            </StackSteps>
          </section>

          <section className="photo-break bleed" aria-labelledby="photo-break">
            <picture>
              <source media="(max-width: 760px)" srcSet="/img/photo/seoul-myeongdong-tall.webp" />
              <img src="/img/photo/seoul-myeongdong-wide.webp" alt="Shop signs along a Myeongdong street in Seoul" width={1800} height={810} loading="lazy" />
            </picture>
            <FadeIn className="photo-break-text">
              <p className="statement-kicker">Myeongdong, Seoul</p>
              <h2 id="photo-break">Clinic prices here are posted in Korean, one website at a time.</h2>
              <p>
                We read {EVIDENCE.pages} of those pages so you can compare {PRICES.length} price ranges in English, side by side.
              </p>
              <Link className="statement-link" href="/treatments">
                See every treatment
              </Link>
            </FadeIn>
          </section>

          <section aria-labelledby="partners">
            <div className="sec-row">
              <h2 id="partners">Doctors you can ask for a quote</h2>
              <Link href="/clinics">See all</Link>
            </div>
            <p className="sec-sub">
              {PARTNERS.length} partner clinics of COMEDI · written quote after consultation · advertising information
            </p>
            <ul className="doc-rail">
              {doctors.map(({ d, c }, i) => (
                <li key={c.slug + d.name}>
                  <Link href={`/clinics/${c.slug}`}>
                    <img src={d.photo!} alt={`${d.name}, ${c.name}`} width={600} height={800} loading={i > 3 ? "lazy" : undefined} />
                    <span className="doc-meta">
                      <strong>{d.name}</strong>
                      <span>{c.name}</span>
                      {d.board && <span className="doc-board">{d.board}</span>}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="doc-note">
              Photos from each clinic. Advertising information, not a ranking.{" "}
              {PARTNERS.map((c, i) => (
                <span key={c.slug}>
                  {i > 0 && " · "}
                  <Link href={`/clinics/${c.slug}`}>{c.name}</Link>
                </span>
              ))}
            </p>
          </section>

          <div className="home-calc">
            <PriceCheck options={calcOptions} />
          </div>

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
                  <img src="/img/photo/lotion-pink.webp" alt="" width={640} height={480} loading="lazy" />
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
            <h2>Want a number for your own plan?</h2>
            <p>
              COMEDI, run by the same company, can ask a clinic for a written
              quote. Clinics may pay COMEDI a referral fee, explained in writing
              before you book.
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
