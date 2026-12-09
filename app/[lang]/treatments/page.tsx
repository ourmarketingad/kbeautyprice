import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { DICTS, LOCALES, LOCALE_META, isLocale, type Locale } from "@/data/i18n";
import { COLLECTED, EVIDENCE, PRICES } from "@/lib/prices";
import { PRICELIST_TEXT } from "@/data/pricelist-text";
import PriceList from "@/components/PriceList";
import { AREAS } from "@/lib/areas";
import { AREA_DICTS } from "@/data/areas-text";
import { areaL10n } from "@/data/areas-i18n";

// 언어별 한 쪽 가격표(영어 /treatments 와 같은 숫자, 같은 순서).

type Props = { params: Promise<{ lang: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

const dateIn = (d: string, lang: Locale) =>
  new Date(d + "T00:00:00Z").toLocaleDateString(LOCALE_META[lang].htmlLang, {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const tx = PRICELIST_TEXT[lang];
  return {
    title: tx.title,
    description: tx.lead(PRICES.length, EVIDENCE.prices, EVIDENCE.clinics, COLLECTED),
    alternates: {
      canonical: `/${lang}/treatments`,
      languages: {
        en: "/treatments",
        ...Object.fromEntries(
          LOCALES.map((l) => [LOCALE_META[l].htmlLang, `/${l}/treatments`]),
        ),
        "x-default": "/treatments",
      },
    },
  };
}

export default async function LocalisedTreatments({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = DICTS[lang];

  return (
    <div className="wrap page-top" lang={LOCALE_META[lang].htmlLang}>
      <h1 className="page-title">{PRICELIST_TEXT[lang].title}</h1>
      <PriceList
        lang={lang}
        base={`/${lang}`}
        nameKey={LOCALE_META[lang].nameKey}
        date={dateIn(COLLECTED, lang)}
      />

      <h2>{AREA_DICTS[lang].otherAreasTitle}</h2>
      <p className="sub">{AREA_DICTS[lang].areaIndexLead}</p>
      <p className="note">
        {AREAS.map((a, i) => (
          <span key={a.slug}>
            {i > 0 && " · "}
            <Link href={`/${lang}/in/${a.slug}`}>
              {areaL10n(lang, a.slug)?.name ?? a.en}
            </Link>
          </span>
        ))}
      </p>

      <h2>{d.otherLanguages}</h2>
      <p className="note">
        <Link href="/treatments" hrefLang="en">
          {d.seeEnglish}
        </Link>
        {LOCALES.filter((l) => l !== lang).map((l) => (
          <span key={l}>
            {" · "}
            <Link href={`/${l}/treatments`} hrefLang={LOCALE_META[l].htmlLang}>
              {LOCALE_META[l].label}
            </Link>
          </span>
        ))}
      </p>

      <p className="note" style={{ marginTop: 18 }}>
        {d.disclaimer}
      </p>
    </div>
  );
}
