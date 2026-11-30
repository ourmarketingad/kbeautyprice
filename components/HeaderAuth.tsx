"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";

export default function HeaderAuth() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return;
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  if (user) {
    return (
      <a href="/my-submissions" style={{
        color: "var(--fg)", textDecoration: "none", fontWeight: 600,
        background: "var(--card)", border: "1px solid var(--border)",
        padding: "5px 12px", borderRadius: 8, fontSize: 13,
      }}>
        My prices
      </a>
    );
  }

  // 로그인하지 않은 방문자에게는 아무것도 보이지 않는다. 회원 기능이 없는 사이트에서
  // 「Sign in」 버튼은 가입을 요구하는 것처럼 보여 신뢰를 깎는다(2026-11-30). /auth 주소는 그대로 둔다.
  return null;
}
