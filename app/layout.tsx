import type { Metadata } from "next";
import "./globals.css";
import HtmlLang from "@/components/HtmlLang";
import SiteFooter, { SkipLink } from "@/components/SiteFooter";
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
    <HtmlLang>
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_LD) }} />
        <SkipLink />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <TabBar />
        <SiteAnalytics />
      </body>
    </HtmlLang>
  );
}
