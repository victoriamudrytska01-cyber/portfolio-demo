import { createReader } from "@keystatic/core/reader";
import { cacheLife } from "next/cache";
import { notFound } from "next/navigation";
import keystaticConfig from "../../../../../keystatic.config";
import { CaseBody } from "./CaseBody";
import { CaseScreen, type CaseData } from "./CaseScreen";
import { getCases } from "../getCases";
import { publicImageSize } from "./imageSize";

/** Кейс за slug. Немає такого або чернетка (draft = true): null. */
async function getCase(slug: string): Promise<CaseData | null> {
  "use cache";
  cacheLife("max");
  const reader = createReader(process.cwd(), keystaticConfig);
  const entry = await reader.collections.work.read(slug);
  if (!entry || entry.draft || !entry.cover) return null;
  return {
    name: entry.name,
    role: entry.role,
    year: entry.year,
    tags: [...entry.tags],
    shortDescription: entry.shortDescription,
    cover: entry.cover,
    coverAlt: entry.coverAlt,
    coverSize: publicImageSize(entry.cover),
  };
}

/** Заздалегідь збираються лише опубліковані кейси. */
export async function generateStaticParams() {
  const reader = createReader(process.cwd(), keystaticConfig);
  const all = await reader.collections.work.all();
  return all.filter(({ entry }) => !entry.draft).map(({ slug }) => ({ slug }));
}

export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const data = await getCase(slug);
  if (!data) notFound();
  // Інші опубліковані кейси (без поточного), за зростанням order.
  const others = (await getCases()).filter((c) => c.slug !== slug);
  return (
    <CaseScreen data={data} others={others}>
      <CaseBody slug={slug} />
    </CaseScreen>
  );
}
