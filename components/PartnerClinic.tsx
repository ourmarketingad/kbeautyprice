// 코메디 협력 병원 쪽(/clinics/[slug]). 자료는 data/partners.ts. 금액은 싣지 않는다(2026-11-11 대표 결정).
import Link from "next/link";
import QuoteBar, { WHATSAPP } from "@/components/QuoteBar";
import { treatments } from "@/data/treatments";
import { comediConsult, type Partner } from "@/data/partners";
import { SITE } from "@/lib/site";

export default function PartnerClinic({ p }: { p: Partner }) {
  const tx = p.treatmentSlugs
    .map((s) => treatments.find((t) => t.slug === s))
    .filter((t): t is (typeof treatments)[number] => Boolean(t));
  const wa = `${WHATSAPP}?text=${encodeURIComponent(`Hello, I would like a written quote from ${p.name}.`)}`;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalClinic",
        name: p.name,
        alternateName: p.koName,
        url: `${SITE}/clinics/${p.slug}`,
        ...(p.hero ? { image: `${SITE}${p.hero.src}` } : {}),
        address: { "@type": "PostalAddress", streetAddress: p.address, addressCountry: "KR" },
        description: p.lead,
        ...(p.specialties.length ? { knowsAbout: p.specialties } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Clinics", item: `${SITE}/clinics` },
          { "@type": "ListItem", position: 2, name: p.name, item: `${SITE}/clinics/${p.slug}` },
        ],
      },
      ...(p.faq.length
        ? [
            {
              "@type": "FAQPage",
              mainEntity: p.faq.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]
        : []),
    ],
  };
  return (
    <div className="wrap detail has-quote-bar partner">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <p className="note">
        <Link href="/clinics">Clinics</Link> · Partner clinic of COMEDI · Advertising information
      </p>
      <h1 className="detail-title">{p.name}</h1>
      <p className="sub">
        <span lang="ko">{p.koName}</span> · {p.areaLine}
      </p>
      <p className="partner-tagline">{p.tagline}</p>

      <div className="partner-top">
        {p.hero && (
          <figure className="partner-hero">
            <img src={p.hero.src} alt={p.hero.alt} width={1200} height={800} style={p.hero.position ? { objectPosition: p.hero.position } : undefined} />
            <figcaption>{p.hero.caption}</figcaption>
          </figure>
        )}
        <div>
          <p>{p.lead}</p>
          <div className="cta-band partner-ask">
            <p>
              <strong>Price: written quote after consultation</strong>
              We do not publish this clinic&rsquo;s prices. Send your plan and the clinic replies with an itemised written quote: product, amount, sessions, and whether 10% VAT is included.
            </p>
            <span className="btn-pair">
              <a className="btn" href={wa}>
                Ask on WhatsApp
              </a>
              <a className="btn-line" href={comediConsult(p.slug)}>
                Consultation form
              </a>
            </span>
          </div>
        </div>
      </div>

      {p.facts.length > 0 && (
        <dl className="partner-facts">
          {p.facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {tx.length > 0 && (
        <section className="section" aria-labelledby="tx">
          <h2 id="tx">Treatments the clinic lists</h2>
          <p className="note">
            Each link opens the Seoul price page for that treatment (ranges from many clinics, not this clinic&rsquo;s price).
          </p>
          <div className="chips">
            {tx.map((t) => (
              <Link key={t.slug} href={`/treatments/${t.slug}`}>
                {t.en}
              </Link>
            ))}
          </div>
        </section>
      )}

      {p.treatments.length > 0 && (
        <section className="section" aria-labelledby="what">
          <h2 id="what">What the clinic does</h2>
          <ul className="partner-tx">
            {p.treatments.map((t) => (
              <li key={t.title}>
                <strong>{t.title}</strong>
                <p>{t.text}</p>
                <p className="note">{t.items}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {p.doctors.length > 0 && (
        <section className="section" aria-labelledby="doctors">
          <h2 id="doctors">Doctors</h2>
          <ul className="partner-docs">
            {p.doctors.map((d) => (
              <li key={d.name}>
                {d.photo && <img src={d.photo} alt={`Dr ${d.name}`} width={240} height={300} loading="lazy" />}
                <strong>Dr {d.name}</strong>
                {d.koName && <span lang="ko"> {d.koName}</span>}
                <p className="note">{d.board ?? d.boardNote ?? "Board not stated"}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {p.gallery.length > 0 && (
        <section className="section" aria-label="Clinic photos">
          <ul className="partner-gallery">
            {p.gallery.map((g) => (
              <li key={g.src}>
                <img src={g.src} alt={g.alt} width={800} height={600} loading="lazy" />
              </li>
            ))}
          </ul>
        </section>
      )}

      {p.steps.length > 0 && (
        <section className="section" aria-labelledby="steps">
          <h2 id="steps">How a visit works</h2>
          <ol className="check-list">
            {p.steps.map((s) => (
              <li key={s.title}>
                <strong>{s.title}.</strong> {s.text}
              </li>
            ))}
          </ol>
        </section>
      )}

      <section className="section" aria-labelledby="visit">
        <h2 id="visit">Location and hours</h2>
        <dl className="partner-facts">
          <div>
            <dt>Address</dt>
            <dd>{p.address}</dd>
          </div>
          {p.nearestStation && (
            <div>
              <dt>Nearest station</dt>
              <dd>{p.nearestStation}</dd>
            </div>
          )}
          {p.hours && (
            <div>
              <dt>Hours</dt>
              <dd>{p.hours}</dd>
            </div>
          )}
        </dl>
      </section>

      {p.faq.length > 0 && (
        <section className="section" aria-labelledby="faq">
          <h2 id="faq">Questions</h2>
          <div className="faq">
            {p.faq.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      <p className="note">
        Information from the clinic&rsquo;s own materials{p.photoSource ? <> and website (<a href={p.photoSource} rel="noopener">{p.photoSource.replace(/^https?:\/\//, "")}</a>)</> : null}, checked {p.checked}. COMEDI, run by the same company as KBeautyPrice, arranges consultations; clinics may pay COMEDI a referral fee, explained in writing before you book. Whether a treatment suits you is for a doctor to decide at consultation.
      </p>
      <QuoteBar treatment={`a consultation at ${p.name}`} />
    </div>
  );
}
