import type { Metadata } from "next";
import { shareImage } from "../shareImage";
import { getCases } from "./getCases";
import { WorkScreen } from "./WorkScreen";

const title = "Work | Victoria Mudrytska";
const description =
  "UX/UI case studies by Victoria Mudrytska covering research, user flows and interfaces.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", images: [shareImage] },
};

export default async function WorkPage() {
  return <WorkScreen cases={await getCases()} />;
}
