import type { MetadataRoute } from "next";
import { treatments } from "@/data/treatments";
import { guides } from "@/data/guides";
import { glossary } from "@/data/glossary";
import { LOCALES } from "@/data/i18n";
import { PARTNER_LOCALES, localizedPartnerSlugs } from "@/lib/partner-i18n";
import { AREAS, AREA_TREATMENTS } from "@/lib/areas";
import providers from "@/data/registered-providers.json";
import prices from "@/data/prices.json";
import { SITE } from "@/lib/site";
import { PARTNERS } from "@/data/partners";
import { MAG_LOCALES, articles } from "@/data/magazine";
import { CONTACTS_CHECKED } from "@/lib/clinics";

// 쪽 목록. 로그인·관리·제보 확인 쪽은 넣지 않는다(robots.ts 와 같은 기준).

type P = { slug: string };

export default function sitemap(): MetadataRoute.Sitemap {
  const priced = new Date(prices.collected);
  const checked = new Date(providers.checked);
  const items = providers.items as P[];

  const fixed: MetadataRoute.Sitemap = [
    { url: SITE, lastModified: priced, changeFrequency: "weekly", priority: 1 },
    {
      url: `${SITE}/treatments`,
      lastModified: priced,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE}/report/seoul-clinic-prices-2026`,
      lastModified: new Date(prices.collected > "2026-12-04" ? prices.collected : "2026-12-04"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...["/about", "/data"].map((u) => ({
      url: `${SITE}${u}`,
      lastModified: priced,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...["/magazine", ...MAG_LOCALES.map((l) => `/${l}/magazine`)].map((u) => ({
      url: `${SITE}${u}`,
      lastModified: new Date("2026-12-04"),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...articles.flatMap((a) =>
      ["en", ...MAG_LOCALES].map((l) => ({
        url: `${SITE}${l === "en" ? "" : `/${l}`}/magazine/${a.slug}`,
        lastModified: new Date(a.date),
        changeFrequency: "monthly" as const,
        priority: 0.8,
      })),
    ),
    {
      url: `${SITE}/clinics`,
      lastModified: new Date("2026-12-04"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...PARTNERS.map((p) => ({
      url: `${SITE}/clinics/${p.slug}`,
      lastModified: new Date(p.checked),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...PARTNER_LOCALES.map((l) => ({ url: `${SITE}/${l}/clinics`, lastModified: new Date("2026-12-04"), changeFrequency: "monthly" as const, priority: 0.8 })),
    ...PARTNER_LOCALES.flatMap((l) => PARTNERS.filter((p) => localizedPartnerSlugs(l).includes(p.slug)).map((p) => ({ l, p }))).map(({ l, p }) => ({
      url: `${SITE}/${l}/clinics/${p.slug}`,
      lastModified: new Date(p.checked),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: `${SITE}/hospitals`,
      lastModified: checked,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE}/how-prices-work`,
      lastModified: priced,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE}/guides`,
      lastModified: priced,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${SITE}/glossary`,
      lastModified: priced,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE}/for-clinics`,
      lastModified: checked,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE}/submit`,
      lastModified: checked,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${SITE}/privacy`,
      lastModified: checked,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${SITE}/terms`,
      lastModified: checked,
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];

  const treatmentPages: MetadataRoute.Sitemap = treatments.map((t) => ({
    url: `${SITE}/treatments/${t.slug}`,
    lastModified: priced,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const guidePages: MetadataRoute.Sitemap = guides.map((g) => ({
    url: `${SITE}/guides/${g.slug}`,
    lastModified: new Date(g.date),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const termPages: MetadataRoute.Sitemap = glossary.map((t) => ({
    url: `${SITE}/glossary/${t.slug}`,
    lastModified: priced,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  // 언어판(영어 외). 목록 1쪽 + 시술 쪽.
  const localePages: MetadataRoute.Sitemap = LOCALES.flatMap((l) => [
    {
      url: `${SITE}/${l}/treatments`,
      lastModified: priced,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    ...treatments.map((t) => ({
      url: `${SITE}/${l}/treatments/${t.slug}`,
      lastModified: priced,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ]);

  // 지역 쪽과 지역×시술 쪽. 가격은 지역별로 없고, 지역 등록 병원 수는 명부 확인일에 맞춘다.
  const areaPages: MetadataRoute.Sitemap = AREAS.map((a) => ({
    url: `${SITE}/in/${a.slug}`,
    lastModified: checked,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const areaTreatmentPages: MetadataRoute.Sitemap = AREAS.flatMap((a) =>
    AREA_TREATMENTS.map((t) => ({
      url: `${SITE}/in/${a.slug}/${t.slug}`,
      lastModified: priced,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
  );

  // 언어판 지역 쪽. 영어 쪽과 같은 짜임이고 문구만 그 언어다.
  const localeAreaPages: MetadataRoute.Sitemap = LOCALES.flatMap((l) => [
    ...AREAS.map((a) => ({
      url: `${SITE}/${l}/in/${a.slug}`,
      lastModified: checked,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...AREAS.flatMap((a) =>
      AREA_TREATMENTS.map((t) => ({
        url: `${SITE}/${l}/in/${a.slug}/${t.slug}`,
        lastModified: priced,
        changeFrequency: "weekly" as const,
        priority: 0.5,
      })),
    ),
  ]);

  // 병원 쪽 내용(명부 전화·주소·유치 국가)은 연락처 확인일에 바뀌었다. 두 확인일 중 늦은 날.
  const clinicUpdated = new Date([providers.checked, CONTACTS_CHECKED].sort().at(-1)!);
  const clinicPages: MetadataRoute.Sitemap = items.map((p) => ({
    url: `${SITE}/hospitals/${p.slug}`,
    lastModified: clinicUpdated,
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  return [
    ...fixed,
    ...treatmentPages,
    ...guidePages,
    ...termPages,
    ...localePages,
    ...areaPages,
    ...areaTreatmentPages,
    ...localeAreaPages,
    ...clinicPages,
  ];
}
