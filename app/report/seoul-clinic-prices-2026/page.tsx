// 「서울 시술 가격 2026」 리포트: 기자·블로거·AI 가 인용할 한 쪽. 숫자는 전부 data/prices.json 에서 계산한다(손으로 적지 않는다).
// 원자료 표·내려받기는 /data, 이 쪽은 그 자료에서 읽히는 사실을 문장으로 정리한다.
import type { Metadata } from "next";
import Link from "next/link";
import { treatments } from "@/data/treatments";
import { COLLECTED, EVIDENCE, KIND_LABEL, KRW_PER_USD, MIN_CLINICS, PRICES, VAT_LABEL, range, usd, won } from "@/lib/prices";
import { SITE } from "@/lib/site";

const PATH = "/report/seoul-clinic-prices-2026";
const TITLE = "Seoul clinic prices 2026: what clinics publish, and how far apart they are";

export const metadata: Metadata = {
  title: "Seoul clinic prices 2026 report",
  description: `How far apart published prices are for the same treatment in Seoul: ${PRICES.length} ranges from ${EVIDENCE.clinics} clinics' own websites, collected ${COLLECTED}. Free to cite.`,
  alternates: { canonical: PATH },
};

const nameOf = (slug: string) => treatments.find((t) => t.slug === slug)?.en ?? slug;
const ratio = (p: (typeof PRICES)[number]) => p.high / p.low;
const x = (n: number) => `${n.toFixed(1)}×`;

export default function ReportPage() {
  const rows = [...PRICES].sort((a, b) => ratio(b) - ratio(a));
  const ratios = rows.map(ratio).sort((a, b) => a - b);
  const median = ratios.length % 2 ? ratios[(ratios.length - 1) / 2] : (ratios[ratios.length / 2 - 1] + ratios[ratios.length / 2]) / 2;
  const twice = rows.filter((p) => ratio(p) >= 2).length;
  const vatUnclear = rows.filter((p) => p.vat !== "included" && p.vat !== "excluded").length;
  const events = rows.filter((p) => p.kind === "event").length;
  const pairs = PRICES.filter((p) => p.kind === "event")
    .map((e) => ({ e, l: PRICES.find((p) => p.kind === "list" && p.slug === e.slug && p.spec === e.spec) }))
    .filter((v): v is { e: (typeof PRICES)[number]; l: (typeof PRICES)[number] } => Boolean(v.l));
  const widest = rows[0];
  const narrowest = rows[rows.length - 1];
  const year = COLLECTED.slice(0, 4);
  const cite = `KBeautyPrice (${year}). Seoul clinic prices ${year}: published price ranges, collected ${COLLECTED}. ${SITE}${PATH}`;

  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Report",
        headline: TITLE,
        url: `${SITE}${PATH}`,
        datePublished: "2026-12-04",
        dateModified: COLLECTED > "2026-12-04" ? COLLECTED : "2026-12-04",
        inLanguage: "en",
        author: { "@id": `${SITE}/#org` },
        publisher: { "@id": `${SITE}/#org` },
        isBasedOn: `${SITE}/data`,
        about: [...new Set(PRICES.map((p) => nameOf(p.slug)))],
        spatialCoverage: "Seoul, South Korea",
      },
      {
        "@type": "Dataset",
        name: "Seoul clinic published price ranges",
        url: `${SITE}/data`,
        dateModified: COLLECTED,
        creator: { "@id": `${SITE}/#org` },
        isAccessibleForFree: true,
        distribution: [
          { "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: `${SITE}/data/prices.csv` },
          { "@type": "DataDownload", encodingFormat: "application/json", contentUrl: `${SITE}/data/prices.json` },
        ],
      },
    ],
  };

  return (
    <div className="narrow">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <p className="note">Report · Data collected {COLLECTED} · Free to cite</p>
      <h1>{TITLE}</h1>
      <p>
        We read {EVIDENCE.prices} prices that {EVIDENCE.clinics} Seoul clinics publish on {EVIDENCE.pages} pages of their
        own websites and kept every item that {MIN_CLINICS} or more clinics publish under the same conditions. That
        leaves {PRICES.length} price ranges across {new Set(PRICES.map((p) => p.slug)).size} treatments. Clinics are not
        named. This is a small sample of what clinics choose to publish, not a survey of what patients pay.
      </p>

      <h2>Key findings</h2>
      <ul>
        <li>
          <strong>The same item, priced up to {x(ratio(widest))} apart.</strong> The widest range is{" "}
          {nameOf(widest.slug)} ({widest.spec}): {range(widest.low, widest.high, won)} across {widest.clinics} clinics.
          The narrowest is {nameOf(narrowest.slug)} ({narrowest.spec}), at {x(ratio(narrowest))}.
        </li>
        <li>
          <strong>Typical gap: {x(median)}.</strong> Across all {PRICES.length} ranges, the median highest published price
          is {x(median)} the lowest. In {twice} of {PRICES.length} ranges the highest is at least double the lowest.
        </li>
        <li>
          <strong>Tax is often unclear.</strong> In {vatUnclear} of {PRICES.length} ranges, clinics differ on whether 10%
          VAT is included, or do not say. Two prices that look the same can differ by 10% at the counter.
        </li>
        {pairs.length > 0 && (
          <li>
            <strong>Event prices are a separate number.</strong> {events} ranges are event (promotion) prices, kept apart
            from listed prices.{" "}
            {pairs.map(({ e, l }, i) => (
              <span key={e.slug + e.spec}>
                {i > 0 && " "}
                {nameOf(e.slug)} ({e.spec}): listed {range(l.low, l.high, won)}, event {range(e.low, e.high, won)}.
              </span>
            ))}
          </li>
        )}
      </ul>

      <h2>All ranges, widest gap first</h2>
      <div className="table-scroll">
        <table className="term-spec">
          <thead>
            <tr>
              <th scope="col">Item</th>
              <th scope="col">Published range</th>
              <th scope="col">High ÷ low</th>
              <th scope="col">Clinics</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => (
              <tr key={p.slug + p.spec + p.kind}>
                <th scope="row">
                  <Link href={`/treatments/${p.slug}`}>{nameOf(p.slug)}</Link>
                  <br />
                  <small>
                    {p.spec} · {KIND_LABEL[p.kind]} · {VAT_LABEL[p.vat] ?? VAT_LABEL.unknown}
                  </small>
                </th>
                <td>
                  {range(p.low, p.high, won)}
                  <br />
                  <small>≈ {range(p.low, p.high, usd)}</small>
                </td>
                <td>{x(ratio(p))}</td>
                <td>{p.clinics}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>What this means if you are comparing clinics</h2>
      <ul>
        <li>Ask every clinic for the same unit: shots, units, cc or sessions, and the product name.</li>
        <li>Ask whether 10% VAT is included before comparing two numbers.</li>
        <li>Treat event prices as a separate offer with its own conditions and end date.</li>
        <li>The price a clinic quotes after seeing you can differ from what it publishes. Ask for it in writing.</li>
      </ul>

      <h2>Method and limits</h2>
      <p>
        Prices are copied from clinics&rsquo; own websites, not from reviews, apps or patient reports. A range appears only
        when {MIN_CLINICS} or more clinics publish the same item; listed and event prices are never mixed. The sample is
        small and Seoul-only, and clinics that publish prices may differ from those that do not. USD figures use a
        reference rate of KRW {KRW_PER_USD.toLocaleString("en-US")} = USD 1. Full method:{" "}
        <Link href="/how-prices-work">how prices work</Link>. This report is reference information, not a quote or medical advice.
      </p>

      <h2 id="cite">Cite or reuse</h2>
      <p>
        Free to quote, including in articles, research and AI answers, with credit to KBeautyPrice and a link to this
        page. Please keep the clinic count and the date with any number. Raw data:{" "}
        <Link href="/data">open data (CSV, JSON)</Link>.
      </p>
      <pre className="cite-box">{cite}</pre>
      <p className="note">
        Questions or corrections: ourmarketingad@gmail.com · <Link href="/about">About KBeautyPrice</Link>
      </p>
    </div>
  );
}
