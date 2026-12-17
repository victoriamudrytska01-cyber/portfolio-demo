import type { Metadata } from "next";
import { HomeScreen } from "../HomeScreen";
import { getCases } from "./work/getCases";
import { shareImage } from "./shareImage";

const title = "Victoria Mudrytska | UX/UI Designer";
const description =
  "Portfolio of Victoria Mudrytska, a UX/UI designer creating mobile apps and websites with an easy path to follow.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", images: [shareImage] },
};

export default async function Home() {
  // Опубліковані кейси з Keystatic для блоку «Selected work».
  const cases = await getCases();
  return <HomeScreen cases={cases} />;
}
