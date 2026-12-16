import type { Metadata } from "next";
import { getCases } from "./getCases";
import { WorkScreen } from "./WorkScreen";

const title = "Victoria Mudrytska — Work";
const description = "Case studies in UX/UI design: research, user flows and interfaces.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
};

export default async function WorkPage() {
  return <WorkScreen cases={await getCases()} />;
}
