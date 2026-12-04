import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MagazineArticle, { magPath } from "@/components/MagazineArticle";
import { MAG_LOCALES, articles, getArticle } from "@/data/magazine";
import { fitDesc, fitTitle } from "@/lib/meta";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => articles.map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArticle((await params).slug);
  if (!a) return {};
  return {
    title: fitTitle(a.text.en.title.split(/[:：]/)),
    description: fitDesc(a.text.en.answer),
    alternates: {
      canonical: magPath("en", a.slug),
      languages: {
        en: magPath("en", a.slug),
        ...Object.fromEntries(MAG_LOCALES.map((l) => [l, magPath(l, a.slug)])),
        "x-default": magPath("en", a.slug),
      },
    },
  };
}

export default async function Page({ params }: Props) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  return <MagazineArticle a={a} lang="en" />;
}
