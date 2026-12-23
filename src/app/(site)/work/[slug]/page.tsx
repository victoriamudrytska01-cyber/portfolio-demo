import { createReader } from "@keystatic/core/reader";
import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { notFound } from "next/navigation";
import keystaticConfig from "../../../../../keystatic.config";
import { CaseBody } from "./CaseBody";
import { CaseScreen, type CaseData } from "./CaseScreen";
import { getCases } from "../getCases";
import { ukFields } from "../localize";
import { publicImageSize } from "./imageSize";

const siteName = "Victoria Mudrytska";

/** Кейс за slug. Немає такого або чернетка (draft = true): null. */
async function getCase(slug: string): Promise<CaseData | null> {
  "use cache";
  cacheLife("max");
  const reader = createReader(process.cwd(), keystaticConfig);
  const entry = await reader.collections.work.read(slug);
  if (!entry || entry.draft || !entry.cover) return null;
  return {
    name: entry.name,
    subtitle: entry.subtitle,
    role: entry.role,
    year: entry.year,
    tags: [...entry.tags],
    shortDescription: entry.shortDescription,
    cover: entry.cover,
    coverAlt: entry.coverAlt,
    uk: ukFields(entry),
    hasUkText: (await entry.contentUk()).node.children.length > 0,
    coverSize: publicImageSize(entry.cover),
    shareImage: entry.shareImage,
    shareSize: publicImageSize(entry.shareImage ?? entry.cover),
  };
}

/** Заздалегідь збираються лише опубліковані кейси. */
export async function generateStaticParams() {
  const reader = createReader(process.cwd(), keystaticConfig);
  const all = await reader.collections.work.all();
  return all.filter(({ entry }) => !entry.draft).map(({ slug }) => ({ slug }));
}

/**
 * Метадані кейсу: title «<name> — Victoria Mudrytska», description з shortDescription, Open Graph і
 * Twitter (summary_large_image) із shareImage (абсолютний URL від metadataBase в layout).
 * Для чернетки або неіснуючого кейсу метаданих немає: сторінка віддає notFound.
 */
export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const data = await getCase(slug);
  if (!data) return {};
  const title = `${data.name} — ${siteName}`;
  const imagePath = data.shareImage ?? data.cover;
  const image = { url: imagePath, alt: data.coverAlt, ...data.shareSize };
  return {
    title,
    description: data.shortDescription,
    openGraph: {
      type: "article",
      title: data.name,
      description: data.shortDescription,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: data.name,
      description: data.shortDescription,
      images: [{ url: imagePath, alt: data.coverAlt }],
    },
  };
}

export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const data = await getCase(slug);
  if (!data) notFound();
  // Інші опубліковані кейси (без поточного), за зростанням order.
  const all = await getCases();
  const others = all.filter((c) => c.slug !== slug);
  const index = all.findIndex((c) => c.slug === slug) + 1;
  return (
    <CaseScreen data={data} index={index} others={others}>
      <CaseBody slug={slug} />
    </CaseScreen>
  );
}
