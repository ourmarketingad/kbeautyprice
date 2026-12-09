import type { MetadataRoute } from "next";
import { treatments } from "@/data/treatments";
import { guides } from "@/data/guides";
import { GUIDE_I18N, GUIDE_LANGS } from "@/data/guides-i18n";
import { glossary } from "@/data/glossary";
import { LOCALES } from "@/data/i18n";
import { PARTNER_LOCALES, localizedPartnerSlugs } from "@/lib/partner-i18n";
import { AREAS } from "@/lib/areas";
import providers from "@/data/registered-providers.json";
import prices from "@/data/prices.json";
import { SITE } from "@/lib/site";
import { PARTNERS } from "@/data/partners";
import { MAG_LOCALES, articles } from "@/data/magazine";

// 쪽 목록. 로그인·관리·제보 확인 쪽은 넣지 않는다(robots.ts 와 같은 기준).

export default function sitemap(): MetadataRoute.Sitemap {
  const priced = new Date(prices.collected);
  const checked = new Date(providers.checked);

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
      url: `${SITE}/hospitals/all`,
      lastModified: new Date("2026-12-04"),
      changeFrequency: "monthly",
      priority: 0.6,
    },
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
    lastModified: new Date(g.updated ?? g.date),
    changeFrequency: "monthly",
    priority: 0.6,
  }));
  const localGuidePages: MetadataRoute.Sitemap = GUIDE_LANGS.flatMap((l) =>
    Object.keys(GUIDE_I18N).map((slug) => ({
      url: `${SITE}/${l}/guides/${slug}`,
      lastModified: priced,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  );

  const termPages: MetadataRoute.Sitemap = glossary.map((t) => ({
    url: `${SITE}/glossary/${t.slug}`,
    lastModified: priced,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  // 언어판(영어 외). 목록 1쪽 + 시술 쪽.
  const localePages: MetadataRoute.Sitemap = LOCALES.flatMap((l) => [
    ...((["ja", "zh-Hant", "zh-Hans"] as string[]).includes(l)
      ? [{ url: `${SITE}/${l}`, lastModified: priced, changeFrequency: "weekly" as const, priority: 0.9 }]
      : []),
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

  // 지역×시술 쪽은 2026-12-04부터 noindex(본문 겹침) — 사이트맵에서 뺀다.

  // 언어판 지역 쪽. 영어 쪽과 같은 짜임이고 문구만 그 언어다.
  const localeAreaPages: MetadataRoute.Sitemap = LOCALES.flatMap((l) => [
    ...AREAS.map((a) => ({
      url: `${SITE}/${l}/in/${a.slug}`,
      lastModified: checked,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ]);

  return [
    ...fixed,
    ...treatmentPages,
    ...guidePages,
    ...localGuidePages,
    ...termPages,
    ...localePages,
    ...areaPages,
    ...localeAreaPages,
    // 병원 쪽은 2026-12-08부터 noindex(명부만 옮긴 얇은 쪽) — 사이트맵에서 뺀다.
  ];
}
