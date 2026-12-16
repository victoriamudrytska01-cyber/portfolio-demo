import { WorkCard } from "@/components/WorkCard/WorkCard";
import type { WorkCase } from "./WorkScreen";

/** Картка кейсу: та сама на /work і в блоку «Other work». Обкладинка ціла, уся картка — посилання. */
export function WorkCaseCard({ c }: { c: WorkCase }) {
  return (
    <WorkCard
      title={c.name}
      description={c.shortDescription}
      href={`/work/${c.slug}/`}
      image={c.cover}
      imageAlt={c.coverAlt}
      imageFit="contain"
      meta={[c.role, c.year].filter(Boolean).join(" · ")}
      tags={c.tags}
    />
  );
}
