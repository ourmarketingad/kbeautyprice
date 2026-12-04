import Link from "next/link";
import { guides } from "@/data/guides";
import { bandPhoto, guideImage } from "@/lib/images";

export const metadata = {
  alternates: { canonical: "/guides" },
  title: "Guides to Korean clinic prices",
  description:
    "Short guides on reading clinic prices in Korea, what a written quote should include and what clinics publish.",
};

export default function Guides() {
  return (
    <>
    <section className="band band-photo" style={bandPhoto("seoul-namsan")}>
      <div className="wrap">
        <h1 className="page-title">Guides</h1>
        <p className="sub">
          Short answers on prices and quotes. These guides cover costs, not
          medical advice.
        </p>
      </div>
    </section>
    <div className="sheet">
    <div className="wrap">
      <p>
        Each guide answers one question about paying for a treatment in Korea and links to the price ranges Seoul
        clinics show on their own websites. For the numbers behind them, see the{" "}
        <Link href="/report/seoul-clinic-prices-2026">Seoul clinic prices 2026 report</Link> or the{" "}
        <Link href="/data">open data</Link>.
      </p>
      <ul className="guide-cards">
        {guides.map((g) => (
          <li key={g.slug}>
            <Link href={`/guides/${g.slug}`}>
              <span>
                <span className="guide-group">{g.group}</span>
                <strong>{g.title}</strong>
                <small>{g.answer}</small>
              </span>
              <img src={guideImage(g.slug)} alt="" width={640} height={480} loading="lazy" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
    </div>
    </>
  );
}
