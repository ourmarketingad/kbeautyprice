import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import FootNote from "@/components/FootNote";
import LangHtml from "@/components/LangHtml";
import SiteHeader from "@/components/SiteHeader";
import TabBar from "@/components/TabBar";
import SiteAnalytics from "@/components/SiteAnalytics";
import { SITE } from "@/lib/site";

// [결정 2026-11-19 대표] 검색 공개 시작. 로봇 규칙은 app/robots.ts, 쪽 목록은 app/sitemap.ts.
const INDEXABLE = true;

// 운영 주체·사이트 정보(검색엔진·AI가 「누가 만든 자료인가」를 읽는 곳). 사실은 바닥글과 같다.
const ORG_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE}/#org`,
      name: "KBeautyPrice",
      url: SITE,
      logo: `${SITE}/favicon.ico`,
      email: "ourmarketingad@gmail.com",
      description:
        "Price ranges for Korean clinic treatments, taken from prices clinics publish on their own websites.",
      parentOrganization: {
        "@type": "Organization",
        name: "OUR Marketing",
        alternateName: "아워마케팅",
        address: {
          "@type": "PostalAddress",
          streetAddress: "12F Daeryung Seocho Tower, 327 Gangnam-daero, Seocho-gu",
          addressLocality: "Seoul",
          addressCountry: "KR",
        },
      },
      publishingPrinciples: `${SITE}/about`,
      correctionsPolicy: `${SITE}/about#corrections`,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#site`,
      name: "KBeautyPrice",
      url: SITE,
      publisher: { "@id": `${SITE}/#org` },
      inLanguage: ["en", "ja", "zh-Hant", "zh-Hans", "es", "id", "ko"],
      potentialAction: {
        "@type": "SearchAction",
        target: `${SITE}/treatments?q={q}`,
        "query-input": "required name=q",
      },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "KBeautyPrice | What treatments cost in Seoul, with sources",
    template: "%s | KBeautyPrice",
  },
  description:
    "Price ranges for Korean clinic treatments, taken from prices clinics publish on their own websites. Every number shows how many clinics and when we checked.",
  robots: INDEXABLE
    ? { index: true, follow: true }
    : { index: false, follow: false },
  openGraph: { siteName: "KBeautyPrice", type: "website" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <LangHtml>
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_LD) }} />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <footer className="site-foot" lang="en">
          <div className="wrap">
            <div className="foot-links">
              <Link href="/about">About</Link>
              <Link href="/how-prices-work">How prices work</Link>
              <Link href="/data">Open data</Link>
              <Link href="/submit">Report a price</Link>
              <Link href="/for-clinics">For clinics</Link>
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
            </div>
            <FootNote />
            <p>
              Reference information, not a quote or medical advice. KBeautyPrice
              does not diagnose or recommend treatment. Images are stock photos
              or illustrations. They do not show patients, treatment results or
              a specific clinic, unless marked as provided by the clinic.
            </p>
            <p>
              Operated by OUR Marketing (아워마케팅) · CEO Seungyeon Park ·
              Business registration 472-21-02120 · Foreign patient attraction
              registration A-2026-01-02-07119
            </p>
            <p>
              12F Daeryung Seocho Tower, 327 Gangnam-daero, Seocho-gu, Seoul ·
              ourmarketingad@gmail.com
            </p>
          </div>
        </footer>
        <TabBar />
        <SiteAnalytics />
      </body>
    </LangHtml>
  );
}
