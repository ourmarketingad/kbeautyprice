import type { Metadata } from "next";
import Link from "next/link";
import { PARTNERS } from "@/data/partners";
import { treatments } from "@/data/treatments";
import { CLINICS, CLINICS_CHECKED } from "@/lib/clinics";
import { COLLECTED, EVIDENCE } from "@/lib/prices";

export const metadata: Metadata = {
  title: "About KBeautyPrice: who runs it and how it is paid for",
  description:
    "KBeautyPrice is run by OUR Marketing in Seoul. How the site is funded, what we publish and refuse to publish, and how to report a wrong number.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="narrow">
      <h1>About KBeautyPrice</h1>
      <p>
        KBeautyPrice shows what clinic treatments cost in Seoul, using the prices
        clinics publish on their own websites. Every range says how many clinics it
        covers and the date we checked. It is written for visitors who plan
        treatment in Korea and cannot read Korean price pages.
      </p>

      <h2>Who runs it</h2>
      <p>
        OUR Marketing (아워마케팅), a marketing company in Seoul. CEO Seungyeon Park ·
        business registration 472-21-02120 · foreign patient attraction registration
        A-2026-01-02-07119 · 12F Daeryung Seocho Tower, 327 Gangnam-daero, Seocho-gu,
        Seoul · ourmarketingad@gmail.com.
      </p>

      <h2>How it is paid for</h2>
      <p>
        The same company runs{" "}
        <a href="https://koreabeautyconsultant.com/">COMEDI</a>, a consultation
        service for foreign patients.
        When you ask for a written quote through KBeautyPrice, COMEDI handles it.
        Clinics may pay COMEDI a referral fee; any fee to you is explained in
        writing before you book. The {PARTNERS.length} clinics you can book on the{" "}
        <Link href="/clinics">clinics</Link> pages are COMEDI partners or clinics COMEDI
        arranges visits with, and those pages are marked as advertising information.
      </p>
      <p>
        Partner status does not change the price ranges. Ranges come only from
        prices clinics publish on their own websites, clinics are not named next to
        prices, and partner clinic pages show no prices.
      </p>

      <h2>What the site contains</h2>
      <ul>
        <li>
          {treatments.length} treatment pages; published ranges built from{" "}
          {EVIDENCE.prices} prices on {EVIDENCE.pages} pages of {EVIDENCE.clinics}{" "}
          clinics (collected {COLLECTED}). <Link href="/how-prices-work">How prices are collected</Link>.
        </li>
        <li>
          {CLINICS.length.toLocaleString("en-US")} clinics from Korea&rsquo;s official
          registry of institutions permitted to attract foreign patients (checked{" "}
          {CLINICS_CHECKED}). <Link href="/hospitals">Registered clinics</Link>.
        </li>
        <li>
          <Link href="/data">Open data</Link>: the published ranges as CSV and JSON,
          free to use with credit.
        </li>
      </ul>

      <h2>What we do not publish</h2>
      <ul>
        <li>
          Clinic names next to prices, rankings, or &ldquo;best clinic&rdquo; lists. The one
          exception is a partner clinic&rsquo;s own page when the clinic has given us its
          prices in writing to show; those are marked as the clinic&rsquo;s own prices and
          never mixed into the ranges.
        </li>
        <li>Patient reviews, star ratings or before-and-after photos.</li>
        <li>A price range when fewer than 3 clinics publish the same item.</li>
        <li>Claims about results or safety. Whether a treatment suits you is for a doctor.</li>
      </ul>

      <h2 id="corrections">Corrections</h2>
      <p>
        If a number is wrong or a clinic has changed its price, write to
        ourmarketingad@gmail.com with the page address. We check the clinic&rsquo;s
        own page and update the range and its date.
      </p>
    </div>
  );
}
