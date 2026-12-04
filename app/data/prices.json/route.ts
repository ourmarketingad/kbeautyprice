// 공개 가격 범위 내려받기(JSON). 원본 data/prices.json.
import { treatments } from "@/data/treatments";
import { COLLECTED, EVIDENCE, KRW_PER_USD, MIN_CLINICS, PRICES } from "@/lib/prices";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  return Response.json({
    name: "KBeautyPrice published price ranges, Seoul",
    collected: COLLECTED,
    source: "Prices Seoul clinics publish on their own websites",
    rule: `A range is shown only when ${MIN_CLINICS} or more clinics publish the same item. Clinics are not named.`,
    evidence: EVIDENCE,
    krwPerUsd: KRW_PER_USD,
    licence: `Free to use with credit and a link to ${SITE}/data`,
    items: PRICES.map((p) => ({
      treatment: treatments.find((t) => t.slug === p.slug)?.en ?? p.slug,
      ...p,
      page: `${SITE}/treatments/${p.slug}`,
    })),
  });
}
