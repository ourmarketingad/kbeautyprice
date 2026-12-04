import type { Metadata } from "next";
import Link from "next/link";
import { magPath } from "@/components/MagazineArticle";
import { MAG_LOCALES, articles } from "@/data/magazine";
import { LOCALE_META } from "@/data/i18n";

export const metadata: Metadata = {
  title: "Korea clinic magazine for visitors",
  description:
    "For visitors planning treatment in Korea: published price ranges, clinics you can ask, and what to check on a written quote. English, Japanese, Chinese.",
  alternates: { canonical: "/magazine" },
};

export default function MagazinePage() {
  return (
    <div className="narrow article">
      <h1>Magazine</h1>
      <p>
        For visitors planning treatment in Korea: published price ranges, the clinics
        you can ask for a written quote, and what to check before you book. Clinic
        listings are advertising information and are not ranked.
      </p>
      <ul className="guide-list">
        {articles.map((a) => (
          <li key={a.slug}>
            <Link href={magPath("en", a.slug)}>
              <span>
                <span className="guide-group">{a.date}</span>
                <strong>{a.text.en.title}</strong>
              </span>
            </Link>
            <p className="note">{a.text.en.answer}</p>
            <p className="note">
              {MAG_LOCALES.map((l, i) => (
                <span key={l}>
                  {i > 0 && " · "}
                  <Link href={magPath(l, a.slug)} hrefLang={l} lang={l}>
                    {LOCALE_META[l].label}
                  </Link>
                </span>
              ))}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
