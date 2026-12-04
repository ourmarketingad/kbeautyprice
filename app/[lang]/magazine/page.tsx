import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { magPath } from "@/components/MagazineArticle";
import { MAG_LOCALES, articles, type MagLocale } from "@/data/magazine";

type Props = { params: Promise<{ lang: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => MAG_LOCALES.map((lang) => ({ lang }));
const T: Record<string, string> = { ja: "マガジン：旅行者のための韓国クリニックと料金", "zh-Hant": "專欄：給旅客的韓國診所與價格", "zh-Hans": "专栏：给游客的韩国诊所与价格" };
const D: Record<string, string> = { ja: "韓国で施術を考える旅行者向けの記事。公開料金の範囲、相談できるクリニック、書面見積もりで確認すること。", "zh-Hant": "給計畫在韓國做療程的旅客：公開價格範圍、可諮詢的診所，以及書面報價要確認的事。", "zh-Hans": "给计划在韩国做项目的游客：公开价格范围、可咨询的诊所，以及书面报价要确认的事。" };
const isMag = (l: string): l is Exclude<MagLocale, "en"> => (MAG_LOCALES as readonly string[]).includes(l);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return { title: T[lang], description: D[lang], alternates: { canonical: `/${lang}/magazine` } };
}

export default async function Page({ params }: Props) {
  const { lang } = await params;
  if (!isMag(lang)) notFound();
  return (
    <div className="narrow article" lang={lang}>
      <h1>{T[lang]}</h1>
      <p>{D[lang]}</p>
      <ul className="guide-list">
        {articles.map((a) => (
          <li key={a.slug}>
            <Link href={magPath(lang, a.slug)}>
              <span>
                <span className="guide-group">{a.date}</span>
                <strong>{a.text[lang].title}</strong>
              </span>
            </Link>
            <p className="note">{a.text[lang].answer}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
