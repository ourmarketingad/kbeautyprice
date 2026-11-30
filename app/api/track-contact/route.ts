import type { NextRequest } from "next/server";

// 상담 링크(WhatsApp·LINE·전화 등) 클릭을 GA4 서버 이벤트로 보낸다 (2026-11-30).
// 브라우저 쪽(components/SiteAnalytics.tsx)이 sendBeacon 으로 부른다.
// 광고 차단기가 GA4 브라우저 태그를 막아도 이 숫자는 남는다. 이벤트 이름은 contact_server.
// 측정 ID 는 NEXT_PUBLIC_GA_ID, 비밀값은 GA4_API_SECRET(운영 Vercel 환경변수). 둘 중 하나라도 없으면 보내지 않는다.
// 비밀값 자체는 절대 기록하지 않는다. 무슨 일이 있어도 응답은 204.

const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "";
const BOT = /bot|crawl|spider|slurp|headless|preview|facebookexternalhit|curl|wget|python-requests/i;

function cut(v: unknown, n: number): string {
  return String(v ?? "").replace(/[^\w\-/.가-힣]/g, "").slice(0, n);
}

function clientIdFromCookie(req: NextRequest): string | null {
  const raw = req.cookies.get("_ga")?.value; // 예: GA1.1.123456789.1700000000
  const m = raw?.match(/^GA\d\.\d\.(\d+\.\d+)$/);
  return m ? m[1] : null;
}

// 옛 형식 GS1.1.<번호>.… / 새 형식 GS2.1.s<번호>$o… — 방문 번호가 있어야 그 방문에 붙는다.
function sessionIdFromCookie(req: NextRequest): string | null {
  if (!GA_ID) return null;
  const raw = req.cookies.get(`_ga_${GA_ID.replace(/^G-/, "")}`)?.value || "";
  const m = raw.match(/^GS1\.\d\.(\d+)\./) || raw.match(/^GS2\.\d\.s(\d+)/);
  return m ? m[1] : null;
}

const done = () => new Response(null, { status: 204 });

export async function POST(req: NextRequest) {
  try {
    const ua = req.headers.get("user-agent") || "";
    if (!ua || BOT.test(ua)) {
      console.log("[track-contact] GA4 건너뜀: 로봇");
      return done();
    }
    let body: Record<string, unknown> = {};
    try {
      body = JSON.parse(await req.text());
    } catch {
      /* 본문 없음 */
    }
    const channel = cut(body.channel, 30);
    const location = cut(body.location, 40) || "unknown";
    const page = cut(body.page, 120);
    if (!channel) {
      console.log("[track-contact] GA4 건너뜀: 채널 없음");
      return done();
    }
    console.log("[track-contact]", JSON.stringify({ channel, location, page }));

    const secret = process.env.GA4_API_SECRET || "";
    if (!secret || !GA_ID) {
      console.log("[track-contact] GA4 건너뜀:", !secret ? "비밀값 없음" : "측정 ID 없음");
      return done();
    }
    const clientId =
      clientIdFromCookie(req) || `${Math.floor(Math.random() * 1e9)}.${Math.floor(Date.now() / 1000)}`;
    const sessionId = sessionIdFromCookie(req) || String(Math.floor(Date.now() / 1000));
    try {
      const res = await fetch(
        `https://www.google-analytics.com/mp/collect?measurement_id=${encodeURIComponent(GA_ID)}&api_secret=${encodeURIComponent(secret)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            client_id: clientId,
            events: [
              {
                name: "contact_server",
                params: {
                  contact_method: channel,
                  link_location: location,
                  page_path: page,
                  session_id: sessionId,
                  engagement_time_msec: 1,
                },
              },
            ],
          }),
          signal: AbortSignal.timeout(1500),
        },
      );
      console.log("[track-contact] GA4 전송:", res.status, "비밀값 길이", secret.length);
    } catch (e) {
      console.log("[track-contact] GA4 건너뜀:", "전송 실패 " + String(e).slice(0, 100));
    }
  } catch (e) {
    console.log("[track-contact] GA4 건너뜀:", "처리 오류 " + String(e).slice(0, 100));
  }
  return done();
}
