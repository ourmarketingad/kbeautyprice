// 공개 자료 쪽: 기자·블로거·연구자가 인용하고 링크를 걸 수 있게 범위 전체·내려받기·인용 문구를 한곳에.
import type { Metadata } from "next";
import Link from "next/link";
import { treatments } from "@/data/treatments";
import { COLLECTED, EVIDENCE, KIND_LABEL, MIN_CLINICS, PRICES, VAT_LABEL, range, usd, won } from "@/lib/prices";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Open data: Seoul clinic price ranges (CSV, JSON)",
  description: `Published price ranges for Seoul clinic treatments, collected ${COLLECTED}. Download as CSV or JSON, free to use with credit and a link.`,
  alternates: { canonical: "/data" },
};

export default function DataPage() {
  const year = COLLECTED.slice(0, 4);
  const cite = `KBeautyPrice (${year}). Seoul clinic published price ranges, collected ${COLLECTED}. ${SITE}/data`;
  const ld = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "Seoul clinic published price ranges",
    description: `Price ranges for aesthetic and clinic treatments in Seoul, built from ${EVIDENCE.prices} prices that ${EVIDENCE.clinics} clinics publish on ${EVIDENCE.pages} pages of their own websites. A range is shown only when ${MIN_CLINICS} or more clinics publish the same item; clinics are not named.`,
    url: `${SITE}/data`,
    dateModified: COLLECTED,
    spatialCoverage: "Seoul, South Korea",
    isAccessibleForFree: true,
    license: `${SITE}/data#use`,
    creator: { "@id": `${SITE}/#org` },
    variableMeasured: { "@type": "PropertyValue", name: "Price", unitText: "KRW" },
    distribution: [
      { "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: `${SITE}/data/prices.csv` },
      { "@type": "DataDownload", encodingFormat: "application/json", contentUrl: `${SITE}/data/prices.json` },
    ],
  };
  return (
    <div className="narrow">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <h1>Open data: Seoul clinic price ranges</h1>
      <p>
        {PRICES.length} price ranges for {new Set(PRICES.map((p) => p.slug)).size} treatments,
        built from {EVIDENCE.prices} prices that {EVIDENCE.clinics} Seoul clinics publish on{" "}
        {EVIDENCE.pages} pages of their own websites. Collected {COLLECTED}. A range appears
        only when {MIN_CLINICS} or more clinics publish the same item, and clinics are not
        named. <Link href="/how-prices-work">Method</Link>.
      </p>
      <p>
        What the numbers show, in one page:{" "}
        <Link href="/report/seoul-clinic-prices-2026">Seoul clinic prices 2026 report</Link>.
      </p>
      <p className="btn-pair">
        <a className="btn" href="/data/prices.csv">
          Download CSV
        </a>
        <a className="btn-line" href="/data/prices.json">
          JSON
        </a>
      </p>

      <h2 id="use">Using the data</h2>
      <p>
        Free to quote and reuse, including in articles, blogs, research and AI answers, with
        credit to KBeautyPrice and a link to this page or to the treatment page. Please keep
        the clinic count and the date with any number you quote.
      </p>
      <p>Suggested citation:</p>
      <pre className="cite-box">{cite}</pre>

      <h2>All ranges</h2>
      <div className="table-scroll">
        <table className="term-spec">
          <thead>
            <tr>
              <th scope="col">Item</th>
              <th scope="col">Range</th>
              <th scope="col">Clinics</th>
              <th scope="col">Checked</th>
            </tr>
          </thead>
          <tbody>
            {PRICES.map((p) => (
              <tr key={p.slug + p.spec + p.kind}>
                <th scope="row">
                  <Link href={`/treatments/${p.slug}`}>{treatments.find((t) => t.slug === p.slug)?.en ?? p.slug}</Link>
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
                <td>{p.clinics}</td>
                <td>{p.seenOn}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="note">
        Questions or corrections: ourmarketingad@gmail.com. <Link href="/about">About KBeautyPrice</Link>.
      </p>
    </div>
  );
}
