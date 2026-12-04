// 공개 가격 범위 내려받기(CSV). 원본 data/prices.json — 병원 이름은 원래 없다.
import { treatments } from "@/data/treatments";
import { COLLECTED, KRW_PER_USD, PRICES } from "@/lib/prices";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

const q = (v: string | number) => (typeof v === "number" ? String(v) : `"${v.replace(/"/g, '""')}"`);

export function GET() {
  const head = ["treatment", "treatment_slug", "item", "price_kind", "low_krw", "high_krw", "clinics", "vat", "checked", "page"];
  const rows = PRICES.map((p) => [
    treatments.find((t) => t.slug === p.slug)?.en ?? p.slug,
    p.slug,
    p.spec,
    p.kind,
    p.low,
    p.high,
    p.clinics,
    p.vat,
    p.seenOn,
    `${SITE}/treatments/${p.slug}`,
  ]);
  const note = `# KBeautyPrice published price ranges, collected ${COLLECTED}. Source: prices Seoul clinics publish on their own websites; a range is shown only when 3+ clinics publish the same item. Free to use with credit and a link to ${SITE}/data. USD reference rate KRW ${KRW_PER_USD} = USD 1.`;
  const body = [note, head.join(","), ...rows.map((r) => r.map(q).join(","))].join("\n") + "\n";
  return new Response(body, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'inline; filename="kbeautyprice-seoul-prices.csv"',
    },
  });
}
