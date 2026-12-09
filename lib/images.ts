// 시술 그림 = 실제 장비·제품 사진(제조사 제품 사진, 협력 병원 사이트에서 쓰는 것). AI 그림은 쓰지 않는다(대표 2026-12-09).
// 장비·제품이 하나로 정해지지 않는 시술(수술·치과·눈 등)은 그림 없이 둔다.
import type { CSSProperties } from "react";
const BY_SLUG: Record<string, string> = {
  ultherapy: "ulthera",
  thermage: "thermage-flx",
  shurink: "shurink-universe",
  sofwave: "sofwave",
  potenza: "potenza",
  "pico-toning": "picoway",
  onda: "onda",
  density: "density",
  xerf: "xerf",
  "laser-hair-removal": "soprano-titanium",
  rejuran: "rejuran",
  juvelook: "juvelook",
  "jaw-botox": "botox",
  "skin-botox": "botox",
  "forehead-botox": "botox",
  "crows-feet-botox": "botox",
  "trap-botox": "botox",
  "dermal-filler": "filler",
  "lip-filler": "filler",
  "nose-filler": "filler",
  "under-eye-filler": "filler",
  "chin-filler": "filler",
  sculptra: "sculptra",
  skinvive: "skinvive",
};
export const treatmentImage = (slug: string): string | null =>
  BY_SLUG[slug] ? `/img/real/${BY_SLUG[slug]}.webp` : null;
// 안내 글 그림 = 실제 서울 거리 사진(Unsplash).
const STREETS = ["seoul-gangnam", "seoul-myeongdong", "seoul-namsan", "seoul-road"];
export const guideImage = (slug: string) =>
  `/img/photo/${STREETS[[...slug].reduce((n, c) => n + c.charCodeAt(0), 0) % STREETS.length]}.webp`;

/** 코랄 머리 띠 뒤 서울 거리 사진(Unsplash 라이선스, 출처표 80_work/ourmarketing/web/2026-11-06-kbeautyprice/photos/rights.tsv). */
export type BandPhoto = "seoul-gangnam" | "seoul-myeongdong" | "seoul-namsan" | "seoul-road";
export const bandPhoto = (name: BandPhoto) =>
  ({
    "--band-img": `url(/img/photo/${name}.webp)`,
    "--band-img-m": `url(/img/photo/${name}-m.webp)`,
  }) as CSSProperties;
