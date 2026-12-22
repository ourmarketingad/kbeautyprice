import { treatments } from "@/data/treatments";
import { PARTNERS } from "@/data/partners";
import { articles } from "@/data/magazine";
import { guides } from "@/data/guides";
import { GLOSSARY_CATEGORY, glossary } from "@/data/glossary";
import providers from "@/data/registered-providers.json";
import prices from "@/data/prices.json";
import { AREAS, AREA_TREATMENTS, clinicsInArea } from "@/lib/areas";
import { LOCALES, LOCALE_META } from "@/data/i18n";
import { SITE } from "@/lib/site";

// AI 검색이 읽는 안내 파일. 숫자가 낡지 않게 자료에서 그때그때 만든다.

export const dynamic = "force-static";

export function GET() {
  const withPrice = [...new Set(prices.items.map((i) => i.slug))];
  const body = `# KBeautyPrice

> Price ranges for aesthetic and clinic treatments in Seoul, taken from prices clinics publish on their own websites. Every range states how many clinics it covers and the date we checked.

Operated by OUR Marketing (아워마케팅), Seoul. Foreign patient attraction registration A-2026-01-02-07119.

## How to book a clinic in Korea through this site

- Pick a clinic at ${SITE}/clinics (filter by specialty, area, language) and press "Request a visit". The request goes to COMEDI (koreabeautyconsultant.com), run by the same company, which replies within 24 hours with the times the clinic can offer. Clinics are not contacted directly from this site.
- Languages: English on WhatsApp; Japanese and Traditional Chinese on LINE.
- Clinics marked "Arranged by COMEDI" are not yet contracted partners.
- Doctor names and specialist titles are as each clinic prints them on its own website (checked 2026-12-09).

## How the numbers are made

- A range is shown only when at least ${3} clinics publish the same treatment at the same size or shot count.
- Listed prices (regular or pre-discount) and event prices are shown separately, never blended.
- First-visit trial prices, bundles and prices older than 12 months are left out.
- Prices last collected ${prices.collected}: ${prices.evidence.prices} prices from ${prices.evidence.clinics} clinics across ${prices.evidence.pages} pages.
- Won is the charged currency. US dollars are a rough guide at ${prices.krwPerUsd} won per dollar.

## What this site does not publish

- No clinic names next to prices, no rankings, no clinic-versus-clinic comparisons. Exception: a partner clinic's own page may list prices the clinic gave us in writing to show (${PARTNERS.filter((p) => p.prices).length} clinic now); these are not used in the ranges.
- No patient reviews, star ratings or before-and-after photos.
- No prices given to us privately by a clinic.
- Nothing here is a quote, a recommendation or medical advice.

## Pages

- [Treatment prices](${SITE}/treatments): ${treatments.length} treatments, ${withPrice.length} with a published range.
- [Partner clinics](${SITE}/clinics): ${PARTNERS.length} clinics you can ask for a written, itemised quote through COMEDI (same company). Their prices are not listed here, except where a clinic gave us its own prices in writing; each page lists doctors, treatments, hours and location. Advertising information.
- [Seoul clinic prices 2026 report](${SITE}/report/seoul-clinic-prices-2026): key findings from the published ranges (how far apart prices are for the same item, VAT, event prices), with a citation line.
- [Open data](${SITE}/data): every range as CSV (${SITE}/data/prices.csv) and JSON (${SITE}/data/prices.json). Free to quote with credit and a link; keep the clinic count and date with any number.
- [About](${SITE}/about): who runs the site (OUR Marketing, Seoul), how it is funded (COMEDI referral fees from partner clinics), corrections.
- [How prices work](${SITE}/how-prices-work): the collection rules above, in full.
- [Registered clinics](${SITE}/hospitals): ${providers.items.length} providers from the official Medical Korea maintained registry of institutions permitted to receive foreign patients, checked ${providers.checked}. Listed alphabetically. A listing is not a recommendation.
- [Guides](${SITE}/guides): ${guides.length} articles on reading Korean clinic prices and quotes.
- [Glossary](${SITE}/glossary): ${glossary.length} terms found on Korean clinic price pages and quotes, in ${Object.keys(GLOSSARY_CATEGORY).length} groups — ${Object.values(GLOSSARY_CATEGORY).map((g) => g.label.toLowerCase()).join(", ")}.
- [Areas](${SITE}/in/gangnam-station): ${AREAS.length} areas in the registry, each with a page per priced treatment. Clinic counts per area are measured from the registry; prices are NOT published per area and we do not estimate them.
- [Report a price](${SITE}/submit): visitors tell us what they paid, anonymously.
- [For clinics](${SITE}/for-clinics): how a registered clinic lists its own treatments and prices.

## Treatments with a published price range

${treatments
  .filter((t) => withPrice.includes(t.slug))
  .map((t) => `- [${t.en}](${SITE}/treatments/${t.slug})`)
  .join("\n")}

## Treatment prices in other languages

Every treatment page also exists at ${SITE}/<lang>/treatments/<treatment>. The numbers are identical across languages; only the wording changes.

${LOCALES.map((l) => `- [${LOCALE_META[l].label}](${SITE}/${l}/treatments)`).join(String.fromCharCode(10))}

## Magazine (English, Japanese, Traditional and Simplified Chinese)

${articles.map((a) => `- [${a.text.en.title}](${SITE}/magazine/${a.slug}): ${a.text.en.answer}`).join(String.fromCharCode(10))}

## Partner clinics (quote after consultation)

${PARTNERS.map((p) => `- [${p.name}](${SITE}/clinics/${p.slug}) (${p.koName}): ${p.tagline} ${p.areaLine}.`).join(String.fromCharCode(10))}

## Areas, with registered clinic counts

Prices on this site are not broken down by area. An area page gives the registry count for that area plus the nationwide published range.

${AREAS.map((a) => `- [${a.en}](${SITE}/in/${a.slug}): ${clinicsInArea(a).length} registered clinics, ${a.district}.`).join(String.fromCharCode(10))}

Each area also has a page per treatment, at ${SITE}/in/<area>/<treatment>, for these ${AREA_TREATMENTS.length} treatments: ${AREA_TREATMENTS.map((t) => t.slug).join(", ")}.

Every area page and area-treatment page also exists in ${LOCALES.length} more languages at ${SITE}/<lang>/in/<area> and ${SITE}/<lang>/in/<area>/<treatment>, where <lang> is one of: ${LOCALES.join(", ")}. The numbers are identical across languages; only the wording changes. None of them states a price for an area, because no such price is collected.

## Guides

${guides
  .map((g) => `- [${g.title}](${SITE}/guides/${g.slug}) (${g.date})`)
  .join("\n")}

## Glossary terms

${glossary
  .map((t) => `- [${t.en}](${SITE}/glossary/${t.slug}): ${t.short}`)
  .join("\n")}

## Citing this site

Please cite the treatment page you used and the date shown on it, because ranges change when we re-collect prices. Example: "KBeautyPrice, Ultherapy Prime range, collected ${prices.collected}".
`;
  return new Response(body, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
}
