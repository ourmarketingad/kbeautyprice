// 칼럼마다 붙는 「우리 자료로 보면」 칸. 숫자는 전부 data/prices.json 에서 계산한다(손으로 적지 않는다).
import Link from "next/link";
import { treatments } from "@/data/treatments";
import { COLLECTED, EVIDENCE, KIND_LABEL, PRICES, VAT_LABEL, range, usd, won, type PriceRow } from "@/lib/prices";

const nameOf = (slug: string) => treatments.find((t) => t.slug === slug)?.en ?? slug;
const ratio = (p: PriceRow) => p.high / p.low;
const x = (n: number) => `${n.toFixed(1)}×`;
const vatOf = (p: PriceRow) => VAT_LABEL[p.vat] ?? VAT_LABEL.unknown;
const vatUnclear = (p: PriceRow) => p.vat !== "included" && p.vat !== "excluded";
const median = (a: number[]) => {
  const s = [...a].sort((m, n) => m - n);
  return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2;
};

function Table({ rows, head }: { rows: { key: string; item: React.ReactNode; cells: React.ReactNode[] }[]; head: string[] }) {
  return (
    <div className="table-scroll">
      <table className="term-spec">
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.key}>
              <th scope="row">{r.item}</th>
              {r.cells.map((c, i) => (
                <td key={i}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const itemCell = (p: PriceRow, extra?: string) => (
  <>
    <Link href={`/treatments/${p.slug}`}>{nameOf(p.slug)}</Link>
    <br />
    <small>
      {p.spec}
      {extra ? ` · ${extra}` : ""}
    </small>
  </>
);

function Spread() {
  const rows = [...PRICES].sort((a, b) => ratio(b) - ratio(a));
  const twice = rows.filter((p) => ratio(p) >= 2).length;
  return (
    <>
      <p>
        Across {rows.length} published ranges, the highest price is a median of {x(median(rows.map(ratio)))} the lowest,
        and in {twice} of {rows.length} it is at least double. The widest gaps:
      </p>
      <Table
        head={["Item", "Published range", "High ÷ low"]}
        rows={rows.slice(0, 5).map((p) => ({
          key: p.slug + p.spec + p.kind,
          item: itemCell(p, KIND_LABEL[p.kind]),
          cells: [range(p.low, p.high, won), x(ratio(p))],
        }))}
      />
    </>
  );
}

function EventVsList() {
  const pairs = PRICES.filter((p) => p.kind === "event")
    .map((e) => ({ e, l: PRICES.find((p) => p.kind === "list" && p.slug === e.slug && p.spec === e.spec) }))
    .filter((v): v is { e: PriceRow; l: PriceRow } => Boolean(v.l));
  const notCheaper = pairs.filter(({ e, l }) => e.low >= l.low).length;
  return (
    <>
      <p>
        {pairs.length} items in our data have both a listed and an event range.
        {notCheaper > 0
          ? ` In ${notCheaper} of them the lowest event price is not below the lowest listed price, so "event" does not always mean the lowest number you can find.`
          : " Event prices sit lower, but the gap differs by item."}
      </p>
      <Table
        head={["Item", "Listed", "Event"]}
        rows={pairs.map(({ e, l }) => ({
          key: e.slug + e.spec,
          item: itemCell(e),
          cells: [range(l.low, l.high, won), range(e.low, e.high, won)],
        }))}
      />
    </>
  );
}

function Vat() {
  const unclear = PRICES.filter(vatUnclear);
  const caveats = PRICES.filter((p) => /\(.+\)/.test(p.spec));
  return (
    <>
      <p>
        In {unclear.length} of {PRICES.length} ranges, clinics differ on whether 10% VAT is included, or do not say. On a
        ₩1,000,000 quote that is a ₩100,000 difference, so ask for the total with VAT in writing.
      </p>
      <Table
        head={["Item", "VAT on clinic sites"]}
        rows={unclear.map((p) => ({ key: p.slug + p.spec + p.kind, item: itemCell(p, KIND_LABEL[p.kind]), cells: [vatOf(p)] }))}
      />
      {caveats.length > 0 && (
        <p>
          Some items are not even the same thing between clinics:{" "}
          {caveats.map((p, i) => (
            <span key={p.slug + p.spec + p.kind}>
              {i > 0 && "; "}
              {nameOf(p.slug)} ({p.spec.match(/\((.+)\)/)![1]})
            </span>
          ))}
          . A quote should name exactly what is included.
        </p>
      )}
    </>
  );
}

function Single({ slug }: { slug: string }) {
  const rows = PRICES.filter((p) => p.slug === slug);
  const all = median(PRICES.map(ratio));
  if (!rows.length) return null;
  return (
    <>
      {rows.map((p) => (
        <p key={p.spec + p.kind}>
          {KIND_LABEL[p.kind]} for {p.spec}: {range(p.low, p.high, won)} (about {range(p.low, p.high, usd)}) across {p.clinics}{" "}
          clinics. The highest is {x(ratio(p))} the lowest, against a median of {x(all)} for all items we track.{" "}
          {vatOf(p)}.
        </p>
      ))}
    </>
  );
}

// 리프팅 장비 3종을 같은 샷 수끼리 나란히. 3곳 이상이 공개한 정가 범위만(PRICES 가 이미 그 기준).
const LIFT = ["ultherapy", "thermage", "shurink"];
function LiftingCompare() {
  const shots = [300, 600];
  const rows = shots.flatMap((n) =>
    LIFT.flatMap((slug) => {
      const p = PRICES.find((r) => r.slug === slug && r.kind === "list" && r.spec.endsWith(`, ${n} shots`));
      return p ? [{ n, p }] : [];
    }),
  );
  // 글 첫 답(data/guides.ts)이 「같은 샷 수면 슈링크가 아래, 울쎄라·써마지는 겹침」이라고 쓴다.
  // 가격을 새로 모아 그 말이 틀리게 되면 빌드를 멈춰 글을 고치게 한다.
  for (const n of shots) {
    const at = (slug: string) => rows.find((r) => r.n === n && r.p.slug === slug)?.p;
    const [u, t, s] = LIFT.map(at);
    if (!u || !t || !s || s.high >= Math.min(u.low, t.low) || u.low > t.high || t.low > u.high)
      throw new Error(`ultherapy-vs-thermage-vs-shurink-cost: answer text no longer matches prices at ${n} shots`);
  }
  return (
    <>
      <p>Published regular prices, same shot count side by side:</p>
      <Table
        head={["Item", "Published range", "About (USD)", "Clinics", "VAT"]}
        rows={rows.map(({ p }) => ({
          key: p.spec,
          item: itemCell(p),
          cells: [range(p.low, p.high, won), range(p.low, p.high, usd), p.clinics, vatOf(p)],
        }))}
      />
      <p>Other shot counts and event prices are on each treatment page.</p>
    </>
  );
}

const BY_SLUG: Record<string, () => React.ReactNode> = {
  "why-same-treatment-different-price": Spread,
  "is-the-lowest-price-the-final-price": EventVsList,
  "what-a-written-quote-should-include": Vat,
  "questions-before-you-pay": Vat,
  "ultherapy-vs-thermage-vs-shurink-cost": LiftingCompare,
};

export default function GuideData({ slug, priceSlug }: { slug: string; priceSlug?: string }) {
  const Body = BY_SLUG[slug];
  if (!Body && !priceSlug) return null;
  return (
    <section>
      <h2>What our data shows</h2>
      {Body ? <Body /> : <Single slug={priceSlug!} />}
      <p className="note">
        From {EVIDENCE.prices} prices on {EVIDENCE.clinics} Seoul clinics&apos; own websites, collected {COLLECTED}. Clinics
        are not named. Full method: <Link href="/report/seoul-clinic-prices-2026">Seoul clinic prices 2026 report</Link>.
      </p>
    </section>
  );
}
