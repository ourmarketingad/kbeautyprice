"use client";
// 홈 이야기 구역 모션(2026-12-04, 룬·바이탈식 홈 구성으로 다시 짬).
// KIM-08 스티키 쌓기: 단계 카드가 차례로 위에 붙고, 덮이는 카드는 0.9배·그늘로 물러난다(폰은 그늘만).
// HB-19 흐림 등장: 제목이 아닌 문단·사진이 0.9초 동안 투명·흐림에서 또렷하게.
// 움직임 줄이기면 둘 다 끝 상태. 글은 처음부터 HTML 에 있어 검색 로봇·화면낭독기에 그대로 읽힌다.
import { Children, useEffect, useRef, type ReactNode } from "react";

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export function StackSteps({ children }: { children: ReactNode }) {
  const root = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el || reduced()) return;
    const cards = [...el.querySelectorAll<HTMLElement>(":scope > li")];
    const pinned = cards.slice(0, -1).map((c, i) => ({
      inner: c.querySelector<HTMLElement>(".stack-inner")!,
      shade: c.querySelector<HTMLElement>(".stack-shade")!,
      next: cards[i + 1],
    }));
    const RECEDE_SCALE = 0.9;
    const RECEDE_SHADE = 0.35; // 밝은 바탕이라 원문 0.55 보다 옅게(카드 「밝은 톤 0.3~0.4」)
    const phone = matchMedia("(max-width: 639px)");
    let raf = 0;
    const apply = () => {
      raf = 0;
      const view = window.innerHeight || 1;
      const shrink = phone.matches ? 0 : 1 - RECEDE_SCALE;
      for (const { inner, shade, next } of pinned) {
        const p = Math.min(1, Math.max(0, 1 - next.getBoundingClientRect().top / view));
        inner.style.transform = p > 0 && shrink > 0 ? `scale(${1 - shrink * p})` : "";
        inner.style.willChange = p > 0 && shrink > 0 ? "transform" : "";
        shade.style.opacity = `${RECEDE_SHADE * p}`;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <ol className="stack" ref={root}>
      {Children.map(children, (c) => (
        <li className="stack-card">
          <div className="stack-inner">
            {c}
            <span className="stack-shade" aria-hidden="true" />
          </div>
        </li>
      ))}
    </ol>
  );
}

/** HB-19: 아래쪽에 있는 요소만 숨겼다가 보이면 0.9초에 걸쳐 또렷해진다. 첫 화면 안은 그대로 보인다. */
export function FadeIn({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add("fx-wait");
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.style.transitionDelay = `${delay}ms`;
        el.classList.add("fx-in");
        io.disconnect();
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);
  return (
    <div ref={ref} className={`fx ${className}`}>
      {children}
    </div>
  );
}
