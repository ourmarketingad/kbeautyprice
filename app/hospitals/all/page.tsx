import type { Metadata } from "next";
import Link from "next/link";
import { CLINICS, CLINICS_CHECKED, FIELD_LABEL, groupLeadSlug } from "@/lib/clinics";
import { fitDesc } from "@/lib/meta";

// 등록 병원 전체를 한 쪽에 이름으로만 늘어놓는 목록. /hospitals 는 30곳씩 보여 주고 나머지는 쿼리 주소라
// 검색로봇이 병원 쪽까지 들어갈 길이 없었다(2026-12-04 실측: 병원 쪽 971개에 들어오는 링크 0).
const LIST = CLINICS.filter((c) => groupLeadSlug(c) === c.slug);
const AREAS = [...new Set(LIST.map((c) => c.area))].sort();

export const metadata: Metadata = {
  title: "Every registered clinic, by area",
  description: fitDesc(
    `${LIST.length.toLocaleString("en-US")} clinics on Korea's official registry for foreign patients, listed by area and field. Checked ${CLINICS_CHECKED}. Not a ranking.`,
  ),
  alternates: { canonical: "/hospitals/all" },
};

export default function AllHospitals() {
  return (
    <div className="wrap page-top">
      <p className="note">
        <Link href="/hospitals">Registered clinics</Link>
      </p>
      <h1 className="page-title">Every registered clinic, by area</h1>
      <p className="sub">
        {LIST.length.toLocaleString("en-US")} clinics from the official Medical Korea registry, checked{" "}
        {CLINICS_CHECKED}. Grouped by area and field, not ranked. Open a name for its address, phone and
        registration.
      </p>
      {AREAS.map((area) => (
        <section key={area}>
          <h2>{area}</h2>
          {Object.entries(FIELD_LABEL).map(([f, label]) => {
            const items = LIST.filter((c) => c.area === area && c.field === f).sort((a, b) =>
              a.en.localeCompare(b.en),
            );
            if (!items.length) return null;
            return (
              <details key={f} open={items.length <= 12}>
                <summary>
                  <strong>{label}</strong> · {items.length}
                </summary>
                <ul className="clinic-list">
                  {items.map((c) => (
                    <li key={c.slug}>
                      <Link
                        href={`/hospitals/${c.slug}`}
                        prefetch={false}
                        lang={c.en === c.ko ? "ko" : undefined}
                      >
                        {c.en}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            );
          })}
        </section>
      ))}
    </div>
  );
}
