import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MagazineArticle, { magPath } from "@/components/MagazineArticle";
import { MAG_LOCALES, articles, getArticle, type MagLocale } from "@/data/magazine";
import { fitDesc, fitTitle } from "@/lib/meta";

type Props = { params: Promise<{ lang: string; slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () =>
  MAG_LOCALES.flatMap((lang) => articles.map((a) => ({ lang, slug: a.slug })));
const isMag = (l: string): l is Exclude<MagLocale, "en"> => (MAG_LOCALES as readonly string[]).includes(l);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const a = getArticle(slug);
  if (!a || !isMag(lang)) return {};
  return {
    title: fitTitle(a.text[lang].title.split(/[:：]/)),
    description: fitDesc(a.text[lang].answer, 110),
    alternates: {
      canonical: magPath(lang, slug),
      languages: {
        en: magPath("en", slug),
        ...Object.fromEntries(MAG_LOCALES.map((l) => [l, magPath(l, slug)])),
        "x-default": magPath("en", slug),
      },
    },
  };
}

export default async function Page({ params }: Props) {
  const { lang, slug } = await params;
  const a = getArticle(slug);
  if (!a || !isMag(lang)) notFound();
  return <MagazineArticle a={a} lang={lang} />;
}
