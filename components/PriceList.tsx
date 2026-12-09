import Link from "next/link";
import { categories } from "@/data/categories";
import { treatments } from "@/data/treatments";
import { PRICELIST_TEXT } from "@/data/pricelist-text";
import { EVIDENCE, PRICES, priceFormat, range, type PriceRow } from "@/lib/prices";

// 한 쪽 가격표. 분류별 표 한 장씩, 한 줄 = 시술 하나의 한 가지 용량(정가·이벤트가를 나란히).
// 병원 이름은 데이터에 없다. 범위는 3곳 이상 같은 조건일 때만 data/prices.json 에 들어온다.

type Props = {
  /** "en" 또는 언어판 코드(ja, zh-Hant …) */
  lang: string;
  /** 시술 쪽 링크 앞부분: 영어는 "", 언어판은 "/ja" 처럼 */
  base: string;
  nameKey: "en" | "ja" | "zh-TW" | "zh-CN" | "es" | "id" | "ko";
  date: string;
};

type Line = { slug: string; spec: string; list?: PriceRow; event?: PriceRow };

export default function PriceList({ lang, base, nameKey, date }: Props) {
  const tx = PRICELIST_TEXT[lang] ?? PRICELIST_TEXT.en;
  const f = priceFormat(lang);
  const nameOf = (t: (typeof treatments)[number]) => t[nameKey] || t.en;

  // 시술별 줄 만들기(데이터 순서 = 병원 수 많은 용량부터)
  const linesFor = (slug: string): Line[] => {
    const out: Line[] = [];
    for (const p of f.pricesFor(slug)) {
      let line = out.find((l) => l.spec === p.spec);
      if (!line) out.push((line = { slug, spec: p.spec }));
      line[p.kind] = p;
    }
    return out;
  };

  const sections = categories
    .map((c) => ({
      c,
      items: treatments.filter((t) => t.category === c.slug && linesFor(t.slug).length > 0),
    }))
    .filter((s) => s.items.length > 0);
  const unpriced = treatments.filter((t) => linesFor(t.slug).length === 0);
  const catName = (c: (typeof categories)[number]) =>
    (nameKey === "en" ? c.en : c[nameKey]) || c.en;

  const cell = (p?: PriceRow) =>
    p ? (
      <>
        {range(p.low, p.high, f.won)}
        <small>≈ {range(p.low, p.high, f.usd)}</small>
      </>
    ) : (
      <span className="pl-none">{tx.none}</span>
    );

  return (
    <>
      <p className="sub">{tx.lead(PRICES.length, EVIDENCE.prices, EVIDENCE.clinics, date)}</p>
      <p className="note">{tx.rule}</p>

      <nav className="pl-jump" aria-label={tx.jump}>
        <span>{tx.jump}:</span>
        {sections.map((s) => (
          <a key={s.c.slug} href={`#${s.c.slug}`}>
            {catName(s.c)}
          </a>
        ))}
      </nav>

      {sections.map((s) => (
        <section key={s.c.slug} id={s.c.slug} className="pl-section">
          <h2>{catName(s.c)}</h2>
          <table className="pl-table">
            <thead>
              <tr>
                <th scope="col">{tx.colItem}</th>
                <th scope="col">{tx.colAmount}</th>
                <th scope="col">{tx.colListed}</th>
                <th scope="col">{tx.colEvent}</th>
                <th scope="col">{tx.colClinics}</th>
              </tr>
            </thead>
            <tbody>
              {s.items.flatMap((t) =>
                linesFor(t.slug).map((l, i) => (
                  <tr key={t.slug + l.spec} className={i === 0 ? "pl-first" : undefined}>
                    <th scope="row" data-label={tx.colItem}>
                      {i === 0 ? (
                        <Link href={`${base}/treatments/${t.slug}`}>{nameOf(t)}</Link>
                      ) : (
                        <span className="pl-repeat">{nameOf(t)}</span>
                      )}
                    </th>
                    <td data-label={tx.colAmount}>{l.spec}</td>
                    <td data-label={tx.colListed}>{cell(l.list)}</td>
                    <td data-label={tx.colEvent}>{cell(l.event)}</td>
                    <td data-label={tx.colClinics}>
                      {[l.list?.clinics, l.event?.clinics].filter(Boolean).join(" / ")}
                    </td>
                  </tr>
                )),
              )}
            </tbody>
          </table>
        </section>
      ))}

      {unpriced.length > 0 && (
        <section className="pl-section">
          <h2>{tx.noRangeYet}</h2>
          <p className="note">
            {unpriced.map((t, i) => (
              <span key={t.slug}>
                {i > 0 && " · "}
                <Link href={`${base}/treatments/${t.slug}`}>{nameOf(t)}</Link>
              </span>
            ))}
          </p>
        </section>
      )}
    </>
  );
}
