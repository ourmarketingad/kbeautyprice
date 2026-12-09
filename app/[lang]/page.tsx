// 일본어·번체·간체 첫 화면 — 영어 첫 화면(2026-12-09 다시 구성)과 같은 순서·같은 숫자.
// 병원 찾기 → 공개 가격 → 예약 순서 → 확인할 수 있는 근거 → 자주 묻는 질문(FAQPage) → 상담.
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Icon } from "@/components/Icons";
import { LINE_JA, LINE_TW, WHATSAPP } from "@/components/QuoteBar";
import { treatments } from "@/data/treatments";
import { PARTNERS, type Partner } from "@/data/partners";
import { localizedPartner } from "@/lib/partner-i18n";
import { treatmentImage, bandPhoto } from "@/lib/images";
import { COLLECTED, EVIDENCE, PRICES, range, usd, won } from "@/lib/prices";
import { SITE } from "@/lib/site";

const REG = "A-2026-01-02-07119";
const HOME_LANGS = ["ja", "zh-Hant", "zh-Hans"] as const;
type L = (typeof HOME_LANGS)[number];
type Props = { params: Promise<{ lang: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => HOME_LANGS.map((lang) => ({ lang }));

const T = {
  ja: {
    html: "ja",
    nameKey: "ja" as const,
    title: "韓国のクリニックを探して、料金を先に確認 | KBeautyPrice",
    desc: (n: number, c: number) => `COMEDI を通して日本語で予約できるソウルなどのクリニック${n}院と、クリニック公式サイト${c}院から集めた料金の目安。数字にはすべて件数と確認日を付けています。`,
    h1: "韓国のクリニックを探して、料金を先に確認",
    lead: (n: number, p: number, c: number, d: string) => `日本語で予約できるクリニック ${n}院 · クリニック公式サイト ${c}院から料金 ${p}件 · ${d} 確認`,
    find: "クリニックを探す", compare: "料金を比べる", ask: "LINE で相談", askHref: LINE_JA,
    reg: `運営：OUR Marketing（アワーマーケティング、ソウル） · 外国人患者誘致業 登録番号`,
    clinicsH: "日本語で予約できるクリニック",
    clinicsSub: "写真は各クリニック提供 · 医師と情報はクリニック公式サイトで確認 · 広告であり、ランキングではありません",
    allClinics: (n: number) => `${n}院すべてを見る`,
    pricesH: "ソウルの公開料金",
    pricesSub: (n: number) => `${n}施術 · 3院以上が同じ項目を掲載したものだけ · 製品写真はメーカーのもの`,
    clinics: (n: number) => `${n}院`,
    to: "〜",
    all: "すべて見る",
    howH: "予約の流れ",
    how: [
      ["クリニックか施術を選ぶ", "分野・地域・言語で絞り込めます。各クリニックのページに医師、住所、最寄り駅、診療時間を載せています。"],
      ["COMEDI に一度だけ相談", "COMEDI がクリニックに確認し、24時間以内に受けられる日時を返信します。"],
      ["プランは書面で", "施術が合うかどうかはカウンセリングで医師が判断します。支払い前に、項目ごとの見積もりを受け取れます。"],
    ],
    fee: "クリニックから COMEDI に紹介料が支払われることがあり、予約前に書面でお知らせします。料金の目安への掲載に費用はかかりません。",
    trustH: "ご自身で確かめられること",
    trust: [
      ["運営者", `OUR Marketing（アワーマーケティング）、ソウル瑞草区 大隆瑞草タワー12階。外国人患者誘致業 登録番号 ${REG}。`],
      ["料金の出どころ", (p: number, pg: number, c: number, d: string) => `クリニック公式サイト${c}院・${pg}ページから料金${p}件、${d}に確認。`],
      ["医師", "名前と専門医の表記は、各クリニックが自院サイトに載せている通りです。クリニックが書いていない資格は付けません。"],
      ["口コミ・ビフォーアフター写真なし", "韓国の医療広告法で制限されているため、代わりに出どころと日付を示しています。"],
    ],
    faqH: "予約前によくある質問",
    faq: (pq: { name: string; spec: string; lo: number; hi: number; n: number }[], d: string) => [
      ["外国人が韓国のクリニックを予約するには？", `KBeautyPrice でクリニックを選び、来院リクエストを送ってください。OUR Marketing（外国人患者誘致業 登録 ${REG}）が運営する COMEDI が、24時間以内にクリニックの空き日時を返信します。`],
      ...pq.map((x) => [`ソウルで${x.name}はいくら？`, `クリニック公式サイトでは${x.spec}が ${range(x.lo, x.hi, won)}（約 ${range(x.lo, x.hi, usd)}）、確認した${x.n}院・${d}時点です。実際の金額はカウンセリング後の書面見積もりで決まります。`]),
      ["韓国語が話せなくても大丈夫？", "大丈夫です。LINE で日本語、WhatsApp で英語でご相談いただけます。各クリニックのページに、クリニック自身が案内している対応言語を載せています。"],
      ["このサイトの料金で受けられますか？", "いいえ。料金の目安は、3院以上が同じ項目・同じ量で公式サイトに載せている料金です。お支払い額は、医師の診察後にクリニックが出す書面見積もりです。"],
      ["誰が運営し、費用は誰が払っていますか？", "ソウルの OUR Marketing（アワーマーケティング）が運営し、COMEDI も同じ会社です。料金の目安への掲載にお金はかかりません。クリニックから COMEDI に紹介料が支払われることがあり、予約前に書面でお知らせします。"],
    ],
    ctaH: "受けたい施術と韓国にいる日程を教えてください",
    ctaP: "同じ会社が運営する COMEDI がクリニックに確認し、24時間以内に返信します。",
    clinicBase: "/ja",
  },
  "zh-Hant": {
    html: "zh-Hant",
    nameKey: "zh-TW" as const,
    title: "找韓國診所，先看價格 | KBeautyPrice",
    desc: (n: number, c: number) => `可透過 COMEDI 以中文預約的首爾等地 ${n} 間診所，以及從 ${c} 間診所官網整理的價格區間。每個數字都標明家數與確認日期。`,
    h1: "找韓國診所，先看價格",
    lead: (n: number, p: number, c: number, d: string) => `可用中文預約的診所 ${n} 間 · 從 ${c} 間診所官網整理 ${p} 筆價格 · ${d} 確認`,
    find: "找診所", compare: "比較價格", ask: "LINE 諮詢", askHref: LINE_TW,
    reg: "營運：OUR Marketing（首爾） · 韓國外國人患者招攬業登錄號碼",
    clinicsH: "可用中文預約的診所",
    clinicsSub: "照片由各診所提供 · 醫師與資訊皆在診所官網確認 · 屬於廣告資訊，並非排名",
    allClinics: (n: number) => `查看全部 ${n} 間診所`,
    pricesH: "首爾公開價格",
    pricesSub: (n: number) => `${n} 項療程 · 只收 3 間以上診所公開同一項目者 · 產品照片為製造商提供`,
    clinics: (n: number) => `${n} 間`,
    to: "～",
    all: "查看全部",
    howH: "預約流程",
    how: [
      ["選擇診所或療程", "可依科別、地區、語言篩選。每間診所頁面列出醫師、地址、最近車站與看診時間。"],
      ["向 COMEDI 提出一次諮詢", "COMEDI 會替您向診所確認，並在 24 小時內回覆可預約的時間。"],
      ["書面確認方案", "療程是否適合您，由醫師在諮詢時判斷。付款前會收到逐項列出的報價。"],
    ],
    fee: "診所可能支付 COMEDI 介紹費，預約前會以書面說明。刊登在價格區間不需付費。",
    trustH: "您可以自行確認的事",
    trust: [
      ["營運者", `OUR Marketing，首爾瑞草區大隆瑞草大樓 12 樓。韓國外國人患者招攬業登錄號碼 ${REG}。`],
      ["價格從哪裡來", (p: number, pg: number, c: number, d: string) => `從 ${c} 間診所官網、${pg} 個頁面整理 ${p} 筆價格，於 ${d} 確認。`],
      ["醫師", "姓名與專科頭銜依各診所官網所寫。診所沒有寫的資格，我們不會加上。"],
      ["沒有評價、沒有前後對比照", "韓國醫療廣告法有所限制，因此我們改為標示來源與日期。"],
    ],
    faqH: "預約前常見問題",
    faq: (pq: { name: string; spec: string; lo: number; hi: number; n: number }[], d: string) => [
      ["外國人要怎麼預約韓國診所？", `在 KBeautyPrice 選好診所並送出就診申請。由 OUR Marketing（韓國外國人患者招攬業登錄 ${REG}）營運的 COMEDI 會在 24 小時內回覆診所可預約的時間。`],
      ...pq.map((x) => [`在首爾做${x.name}要多少錢？`, `診所官網公開的${x.spec}為 ${range(x.lo, x.hi, won)}（約 ${range(x.lo, x.hi, usd)}），共確認 ${x.n} 間診所，確認日期 ${d}。實際金額以諮詢後的書面報價為準。`]),
      ["不會說韓文也可以嗎？", "可以。可透過 LINE 用中文、WhatsApp 用英文諮詢。每間診所頁面列出診所自己標示的可用語言。"],
      ["網站上的價格就是我要付的價格嗎？", "不是。價格區間是 3 間以上診所在官網公開、同一項目同一劑量的價格。實際支付的是醫師看診後診所提供的書面報價。"],
      ["誰營運這個網站？費用由誰支付？", "由首爾的 OUR Marketing 營運，COMEDI 也是同一間公司。刊登在價格區間不需付費。診所可能支付 COMEDI 介紹費，預約前會以書面說明。"],
    ],
    ctaH: "告訴我們想做的療程與在韓國的日期",
    ctaP: "由同一間公司營運的 COMEDI 會向診所確認，並在 24 小時內回覆。",
    clinicBase: "/zh-Hant",
  },
  "zh-Hans": {
    html: "zh-Hans",
    nameKey: "zh-CN" as const,
    title: "找韩国诊所，先看价格 | KBeautyPrice",
    desc: (n: number, c: number) => `可通过 COMEDI 预约的首尔等地 ${n} 家诊所，以及从 ${c} 家诊所官网整理的价格区间。每个数字都标明家数与确认日期。`,
    h1: "找韩国诊所，先看价格",
    lead: (n: number, p: number, c: number, d: string) => `可预约的诊所 ${n} 家 · 从 ${c} 家诊所官网整理 ${p} 条价格 · ${d} 确认`,
    find: "找诊所", compare: "比较价格", ask: "WhatsApp 咨询", askHref: WHATSAPP,
    reg: "运营：OUR Marketing（首尔） · 韩国外国人患者招揽业登记号",
    clinicsH: "可以预约的诊所",
    clinicsSub: "照片由各诊所提供 · 医生与信息均在诊所官网确认 · 属于广告信息，并非排名",
    allClinics: (n: number) => `查看全部 ${n} 家诊所（英文页面）`,
    pricesH: "首尔公开价格",
    pricesSub: (n: number) => `${n} 项治疗 · 只收 3 家以上诊所公开同一项目者 · 产品照片为制造商提供`,
    clinics: (n: number) => `${n} 家`,
    to: "～",
    all: "查看全部",
    howH: "预约流程",
    how: [
      ["选择诊所或治疗项目", "可按科室、地区、语言筛选。每家诊所页面列出医生、地址、最近车站和看诊时间。"],
      ["向 COMEDI 提交一次咨询", "COMEDI 会替您向诊所确认，并在 24 小时内回复可预约的时间。"],
      ["书面确认方案", "治疗是否适合您，由医生在面诊时判断。付款前会收到逐项列出的报价。"],
    ],
    fee: "诊所可能向 COMEDI 支付介绍费，预约前会以书面说明。刊登在价格区间不需付费。",
    trustH: "您可以自己核实的事",
    trust: [
      ["运营者", `OUR Marketing，首尔瑞草区大隆瑞草大厦 12 层。韩国外国人患者招揽业登记号 ${REG}。`],
      ["价格从哪里来", (p: number, pg: number, c: number, d: string) => `从 ${c} 家诊所官网、${pg} 个页面整理 ${p} 条价格，于 ${d} 确认。`],
      ["医生", "姓名与专科头衔按各诊所官网所写。诊所没有写的资格，我们不会加上。"],
      ["没有评价、没有前后对比照", "韩国医疗广告法有所限制，因此我们改为标明来源与日期。"],
    ],
    faqH: "预约前常见问题",
    faq: (pq: { name: string; spec: string; lo: number; hi: number; n: number }[], d: string) => [
      ["外国人怎么预约韩国诊所？", `在 KBeautyPrice 选好诊所并提交就诊申请。由 OUR Marketing（韩国外国人患者招揽业登记 ${REG}）运营的 COMEDI 会在 24 小时内回复诊所可预约的时间。`],
      ...pq.map((x) => [`在首尔做${x.name}要多少钱？`, `诊所官网公开的${x.spec}为 ${range(x.lo, x.hi, won)}（约 ${range(x.lo, x.hi, usd)}），共确认 ${x.n} 家诊所，确认日期 ${d}。实际金额以面诊后的书面报价为准。`]),
      ["不会说韩语也可以吗？", "可以。可以通过 WhatsApp 用英文咨询。每家诊所页面列出诊所自己标明的可用语言。"],
      ["网站上的价格就是我要付的价格吗？", "不是。价格区间是 3 家以上诊所在官网公开、同一项目同一剂量的价格。实际支付的是医生面诊后诊所提供的书面报价。"],
      ["谁运营这个网站？费用由谁支付？", "由首尔的 OUR Marketing 运营，COMEDI 也是同一家公司。刊登在价格区间不需付费。诊所可能向 COMEDI 支付介绍费，预约前会以书面说明。"],
    ],
    ctaH: "告诉我们想做的治疗和在韩国的日期",
    ctaP: "由同一家公司运营的 COMEDI 会向诊所确认，并在 24 小时内回复。",
    clinicBase: "",
  },
};

const dateIn = (lang: L) =>
  new Date(COLLECTED + "T00:00:00Z").toLocaleDateString(T[lang].html, { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!(HOME_LANGS as readonly string[]).includes(lang)) return {};
  const t = T[lang as L];
  return {
    title: { absolute: t.title },
    description: t.desc(PARTNERS.length, EVIDENCE.clinics),
    alternates: {
      canonical: `/${lang}`,
      languages: { en: "/", ja: "/ja", "zh-Hant": "/zh-Hant", "zh-Hans": "/zh-Hans", "x-default": "/" },
    },
  };
}

export default async function LocalHome({ params }: Props) {
  const { lang: raw } = await params;
  if (!(HOME_LANGS as readonly string[]).includes(raw)) notFound();
  const lang = raw as L;
  const t = T[lang];
  const d = dateIn(lang);
  const nm = (slug: string) => {
    const x = treatments.find((y) => y.slug === slug)!;
    return (x[t.nameKey] as string | undefined) || x.en;
  };
  const listed = treatments.flatMap((x) => {
    const row = PRICES.find((p) => p.slug === x.slug && p.kind === "list");
    return row ? [{ x, row }] : [];
  });
  const popular = listed
    .filter(({ x }) => x.popularityRank)
    .sort((a, b) => (a.x.popularityRank ?? 99) - (b.x.popularityRank ?? 99))
    .slice(0, 2);
  // 번체·일본어는 번역된 병원 쪽, 간체는 영어 병원 쪽으로
  const loc = (p: Partner) => (lang === "zh-Hans" ? p : localizedPartner(p.slug, lang) ?? p);
  const showcase = PARTNERS.filter((p) => p.hero && !p.arranged).slice(0, 8).map(loc);
  const clinicHref = (slug: string) => `${t.clinicBase}/clinics/${slug}`;
  const priceHref = (slug: string) => `/${lang}/treatments/${slug}`;
  const faq = t.faq(
    popular.map(({ x, row }) => ({ name: nm(x.slug), spec: `${nm(x.slug)}（${row.spec}）`, lo: row.low, hi: row.high, n: row.clinics })),
    d,
  );
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "FAQPage", inLanguage: t.html, mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
      {
        "@type": "ItemList",
        name: t.clinicsH,
        itemListElement: PARTNERS.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}${clinicHref(p.slug)}`, name: p.name })),
      },
    ],
  };
  const tr = t.trust;
  const priceTrust = (tr[1][1] as (p: number, pg: number, c: number, d: string) => string)(EVIDENCE.prices, EVIDENCE.pages, EVIDENCE.clinics, d);

  return (
    <div lang={t.html}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="band band-home band-photo" style={bandPhoto("seoul-gangnam")}>
        <div className="wrap">
          {/* 띄어쓰기 없는 말은 단어별 등장(WordTitle)이 한 덩어리가 되어 화면 밖으로 나가므로 그냥 제목 */}
          <h1 className="word-title">{t.h1}</h1>
          <p className="band-lead">{t.lead(PARTNERS.length, EVIDENCE.prices, EVIDENCE.clinics, d)}</p>
          <nav className="band-entry" aria-label={t.h1}>
            <Link href={lang === "zh-Hans" ? "/clinics" : `/${lang}/clinics`}>
              <Icon name="clinic" size={18} /> {t.find}
            </Link>
            <Link href={`/${lang}/treatments`}>
              <Icon name="price" size={18} /> {t.compare}
            </Link>
            <a href={t.askHref}>
              <Icon name="chat" size={18} /> {t.ask}
            </a>
          </nav>
          <p className="band-reg">
            {t.reg} <strong>{REG}</strong>
          </p>
        </div>
      </section>

      <div className="sheet home-ed">
        <div className="wrap">
          <section aria-labelledby="book">
            <div className="sec-row">
              <h2 id="book">{t.clinicsH}</h2>
            </div>
            <p className="sec-sub">{t.clinicsSub}</p>
            <ul className="finder-grid home-clinics">
              {showcase.map((p) => (
                <li key={p.slug} className="finder-card">
                  <Link href={clinicHref(p.slug)} className="finder-photo">
                    <img src={p.hero!.src} alt={p.hero!.alt} width={640} height={420} loading="lazy" />
                  </Link>
                  <div className="finder-body">
                    <p className="finder-where">{p.areaLine}</p>
                    <h3>
                      <Link href={clinicHref(p.slug)}>{p.name}</Link>
                    </h3>
                    <p className="finder-ko" lang="ko">{p.koName}</p>
                    {lang !== "zh-Hans" && <p className="finder-tag">{p.tagline}</p>}
                  </div>
                </li>
              ))}
            </ul>
            <p className="home-more">
              <Link className="btn" href={lang === "zh-Hans" ? "/clinics" : `/${lang}/clinics`}>
                {t.allClinics(PARTNERS.length)}
              </Link>
            </p>
          </section>

          <section aria-labelledby="ranges">
            <div className="sec-row">
              <h2 id="ranges">{t.pricesH}</h2>
              <Link href={`/${lang}/treatments`}>{t.all}</Link>
            </div>
            <p className="sec-sub">{t.pricesSub(listed.length)}</p>
            <ul className="rail">
              {listed.map(({ x, row }, i) => {
                const img = treatmentImage(x.slug);
                return (
                  <li key={x.slug}>
                    <Link href={priceHref(x.slug)} className="rail-card">
                      {img ? (
                        <img className="rail-product" src={img} alt={nm(x.slug)} width={640} height={480} loading={i > 2 ? "lazy" : "eager"} />
                      ) : (
                        <span className="card-noimg" aria-hidden="true">{nm(x.slug)}</span>
                      )}
                      <span className="rail-body">
                        <span className="rail-name">{nm(x.slug)}</span>
                        <strong>{won(row.low)}</strong>
                        <span className="rail-to">
                          {t.to} {won(row.high)}
                        </span>
                        <span className="rail-meta">
                          ≈ {range(row.low, row.high, usd)} · {t.clinics(row.clinics)}
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>

          <section aria-labelledby="how">
            <div className="sec-row">
              <h2 id="how">{t.howH}</h2>
            </div>
            <ol className="how-list">
              {t.how.map(([h, p], i) => (
                <li key={h}>
                  <span className="step-no">0{i + 1}</span>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </li>
              ))}
            </ol>
            <p className="note">{t.fee}</p>
          </section>

          <section aria-labelledby="trust" className="trust">
            <div className="sec-row">
              <h2 id="trust">{t.trustH}</h2>
            </div>
            <dl className="trust-grid">
              {tr.map(([h, b], i) => (
                <div key={h as string}>
                  <dt>{h as string}</dt>
                  <dd>{i === 1 ? priceTrust : (b as string)}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="faq">
            <div className="sec-row">
              <h2 id="faq">{t.faqH}</h2>
            </div>
            <div className="faq">
              {faq.map(([q, a]) => (
                <details key={q}>
                  <summary>
                    <h3>{q}</h3>
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="cta-dark home-cta cta-photo band-photo bleed" style={bandPhoto("seoul-namsan")}>
            <h2>{t.ctaH}</h2>
            <p>
              {t.ctaP} {t.fee}
            </p>
            <div>
              <a className="btn" href={t.askHref}>
                <Icon name="chat" size={18} /> {t.ask}
              </a>
              {t.askHref !== WHATSAPP && (
                <a className="btn-soft" href={WHATSAPP}>
                  WhatsApp
                </a>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
