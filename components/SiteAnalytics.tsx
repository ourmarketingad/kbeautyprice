"use client";
// 방문 측정 세 가지를 한곳에 둔다 (2026-11-30, 대표 「전부 붙여」).
// 1) GA4 기본 태그 — 측정 ID 는 환경변수 NEXT_PUBLIC_GA_ID. 비어 있으면 아무것도 넣지 않는다.
// 2) Microsoft Clarity 히트맵 — ID 는 환경변수 NEXT_PUBLIC_CLARITY_ID. 비어 있으면 안 넣는다.
//    로그인·관리 화면(/admin /manage /my-submissions /auth)에서는 띄우지 않는다.
// 3) 상담 링크(WhatsApp·LINE·전화 등) 클릭을 문서 전체에서 듣고 서버(/api/track-contact)로 알린다.
//    링크 마크업은 고치지 않고, 이동도 막지 않는다(preventDefault 안 함).
// 이 사이트에는 쿠키 동의 배너가 없어서 동의 확인 없이 그대로 싣는다.
import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const GA_ID = /^G-[A-Z0-9]+$/.test(process.env.NEXT_PUBLIC_GA_ID || "") ? process.env.NEXT_PUBLIC_GA_ID! : "";
const CLARITY_ID = /^[a-z0-9]+$/i.test(process.env.NEXT_PUBLIC_CLARITY_ID || "") ? process.env.NEXT_PUBLIC_CLARITY_ID! : "";

const META_PIXEL_ID = "2449339452548034";

const PRIVATE = /^\/(admin|manage|my-submissions|auth)(\/|$)/;

type Clarity = (command: string, ...args: unknown[]) => void;

function channelOf(href: string): string | null {
  const h = href.trim().toLowerCase();
  if (h.startsWith("tel:")) return "phone";
  let host = "";
  let path = "";
  try {
    const u = new URL(h, location.href);
    host = u.hostname;
    path = u.pathname;
  } catch {
    return null;
  }
  if (host === "place.map.kakao.com") return null; // 지도라 상담이 아니다
  if (host.endsWith("pf.kakao.com") || host.includes("kakao") || path.startsWith("/go/kakao")) return "kakao";
  if (host === "booking.naver.com" || host === "m.booking.naver.com") return "naver_booking";
  if (host === "talk.naver.com") return "naver_talk";
  if (host === "place.naver.com" || host === "m.place.naver.com" || host === "map.naver.com" || host === "naver.me")
    return "naver_place";
  if (host === "line.me" || host.endsWith(".line.me")) return "line";
  if (host === "wa.me" || host.includes("whatsapp")) return "whatsapp";
  return null;
}

function locationOf(a: Element): string {
  const tagged = a.closest("[data-placement],[data-location]");
  let v = tagged?.getAttribute("data-placement") || tagged?.getAttribute("data-location") || "";
  if (!v) {
    const box = a.closest("section,header,footer,nav");
    v = box ? box.id || box.tagName.toLowerCase() : "";
  }
  v = v.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 40);
  return v || "unknown";
}

function onClick(e: MouseEvent) {
  const t = e.target as Element | null;
  const a = t?.closest?.("a[href]");
  if (!a) return;
  const ch = channelOf(a.getAttribute("href") || "");
  if (!ch) return;
  const loc = locationOf(a);
  try {
    const c = (window as unknown as { clarity?: Clarity }).clarity;
    if (c) {
      c("set", "contact_method", ch);
      c("set", "link_location", loc);
      c("event", "contact_click");
      c("upgrade", "contact_click");
    }
  } catch {
    // 클래리티 미로드·차단. 무시한다.
  }
  // 브라우저 GA4 에도 채널별 이름(click_whatsapp·click_line 등)으로 남긴다 — 보고서 문의 경로용(2026-12-08).
  try {
    (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.("event", `click_${ch}`, { contact_method: ch, link_location: loc });
  } catch {
    // GA 미설치·차단.
  }
  try {
    const fbq = (window as unknown as { fbq?: (...a: unknown[]) => void }).fbq;
    if (typeof fbq === "function") fbq("track", "Contact", { content_name: ch });
  } catch {
    // 픽셀 미설치·차단.
  }
  try {
    const body = JSON.stringify({ channel: ch, location: loc, page: location.pathname });
    const sent =
      typeof navigator.sendBeacon === "function" &&
      navigator.sendBeacon("/api/track-contact", new Blob([body], { type: "application/json" }));
    if (!sent) {
      fetch("/api/track-contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
        keepalive: true,
      }).catch(() => {});
    }
  } catch {
    // 기록이 실패해도 링크 이동은 그대로.
  }
}

export default function SiteAnalytics() {
  const path = usePathname() || "/";
  const isPrivate = PRIVATE.test(path);

  useEffect(() => {
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  // 공개 쪽에서 이미 불러온 클래리티가 관리 화면으로 넘어가며 계속 녹화하지 않게 멈춘다.
  useEffect(() => {
    if (!isPrivate) return;
    try {
      (window as unknown as { clarity?: Clarity }).clarity?.("stop");
    } catch {
      // 무시
    }
  }, [isPrivate]);

  return (
    <>
      {GA_ID && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
          </Script>
        </>
      )}
      {!isPrivate && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${META_PIXEL_ID}');fbq('track','PageView');`}
        </Script>
      )}
      {CLARITY_ID && !isPrivate && (
        <Script id="ms-clarity" strategy="lazyOnload">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_ID}");`}
        </Script>
      )}
    </>
  );
}
