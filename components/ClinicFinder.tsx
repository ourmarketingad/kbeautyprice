"use client";
// /clinics 병원 찾기 — 협력 병원(사진 카드·방문 신청)을 먼저, 그 아래 유치기관 등록 병원 전체를 한 검색으로.
import Link from "next/link";
import { useMemo, useState } from "react";

export type FinderPartner = {
  slug: string;
  name: string;
  koName: string;
  category: string;
  area: string; // 걸러 보기용 묶음 이름
  areaLabel: string; // 카드에 보이는 이름
  photo?: string;
  position?: string;
  languages: string[];
  tags: string[];
  book: string; // 코메디 방문 신청 주소
  arranged?: boolean;
};
export type FinderRegistered = { slug: string; en: string; ko: string; category: string; area: string };

export const FIELD: Record<string, string> = {
  skin: "Skin",
  surgery: "Plastic surgery",
  dental: "Dental",
  eye: "Eye",
  korean: "Korean medicine",
  women: "Women's health",
  hospital: "Hospital",
  general: "Other specialties",
};
const PAGE = 30;

export default function ClinicFinder({
  partners,
  registered,
  askHref,
}: {
  partners: FinderPartner[];
  registered: FinderRegistered[];
  askHref: string; // 등록 병원은 「코메디에 물어보기」 — 뒤에 provider 를 붙인다
}) {
  const [q, setQ] = useState("");
  const [field, setField] = useState("");
  const [area, setArea] = useState("");
  const [lang, setLang] = useState("");
  const [more, setMore] = useState(PAGE);

  const areas = useMemo(
    () => [...new Set([...partners, ...registered].map((c) => c.area))].sort(),
    [partners, registered],
  );
  const langs = useMemo(() => [...new Set(partners.flatMap((p) => p.languages))].sort(), [partners]);
  const needle = q.trim().toLowerCase();
  const hit = (s: string) => !needle || s.toLowerCase().includes(needle);
  const p = partners.filter(
    (c) =>
      (hit(c.name) || hit(c.koName) || c.tags.some(hit)) &&
      (!field || c.category === field) &&
      (!area || c.area === area) &&
      (!lang || c.languages.includes(lang)),
  );
  const r = lang
    ? []
    : registered.filter(
        (c) => (hit(c.en) || hit(c.ko)) && (!field || c.category === field) && (!area || c.area === area),
      );
  const reset = () => setMore(PAGE);

  return (
    <div className="finder">
      <div className="finder-bar">
        <label className="finder-search">
          <span className="sr-only">Search clinics</span>
          <input
            type="search"
            value={q}
            placeholder="Clinic name or treatment, e.g. Thermage"
            onChange={(e) => {
              setQ(e.target.value);
              reset();
            }}
          />
        </label>
        <label>
          <span className="sr-only">Area</span>
          <select value={area} onChange={(e) => (setArea(e.target.value), reset())}>
            <option value="">All areas</option>
            {areas.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="sr-only">Language at the clinic</span>
          <select value={lang} onChange={(e) => (setLang(e.target.value), reset())}>
            <option value="">Any language</option>
            {langs.map((l) => (
              <option key={l} value={l}>
                {l} spoken
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="finder-chips" role="group" aria-label="Specialty">
        {["", ...Object.keys(FIELD)].map((k) => (
          <button
            key={k || "all"}
            type="button"
            aria-pressed={field === k}
            className={field === k ? "on" : ""}
            onClick={() => (setField(k), reset())}
          >
            {k ? FIELD[k] : "All"}
          </button>
        ))}
      </div>

      <h2 className="finder-h">
        Clinics you can book through COMEDI <span>{p.length}</span>
      </h2>
      {p.length === 0 ? (
        <p className="note">No partner clinic matches. Try fewer filters, or ask COMEDI below.</p>
      ) : (
        <ul className="finder-grid">
          {p.map((c) => (
            <li key={c.slug + field + area + lang} className="finder-card">
              <Link href={`/clinics/${c.slug}`} className="finder-photo" tabIndex={-1} aria-hidden="true">
                {c.photo ? (
                  <img src={c.photo} alt="" width={640} height={420} loading="lazy" style={c.position ? { objectPosition: c.position } : undefined} />
                ) : (
                  <span>{FIELD[c.category]}</span>
                )}
              </Link>
              <div className="finder-body">
                <p className="finder-where">
                  {FIELD[c.category]} · {c.areaLabel}
                  {c.arranged ? " · Arranged by COMEDI" : " · Partner"}
                </p>
                <h3>
                  <Link href={`/clinics/${c.slug}`}>{c.name}</Link>
                </h3>
                <p className="finder-ko" lang="ko">
                  {c.koName}
                </p>
                {c.languages.length > 0 && <p className="finder-lang">{c.languages.join(" · ")} spoken</p>}
                {c.tags.length > 0 && (
                  <ul className="finder-tags">
                    {c.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                )}
                <a className="btn finder-book" href={c.book}>
                  Request a visit
                </a>
              </div>
            </li>
          ))}
        </ul>
      )}

      {!lang && (
        <>
          <h2 className="finder-h">
            Other registered clinics <span>{r.length.toLocaleString("en-US")}</span>
          </h2>
          <p className="note">
            On the official Medical Korea registry of clinics that may treat international patients. Not
            ranked, and not a recommendation. COMEDI can ask any of them for you.
          </p>
          <ul className="finder-rows">
            {r.slice(0, more).map((c) => (
              <li key={c.slug}>
                <Link href={`/hospitals/${c.slug}`}>
                  <strong>{c.en}</strong>
                  {c.en !== c.ko && <span lang="ko"> {c.ko}</span>}
                </Link>
                <span className="note">
                  {FIELD[c.category] ?? c.category} · {c.area}
                </span>
                <a href={askHref + encodeURIComponent(c.slug)}>Ask COMEDI</a>
              </li>
            ))}
          </ul>
          {r.length > more && (
            <button type="button" className="btn-soft finder-more" onClick={() => setMore(more + PAGE * 2)}>
              Show more ({(r.length - more).toLocaleString("en-US")} left)
            </button>
          )}
        </>
      )}
    </div>
  );
}
