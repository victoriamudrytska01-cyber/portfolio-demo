import type { Metadata } from "next";
import { HomeScreen } from "../HomeScreen";
import { shareImage } from "./shareImage";

const title = "Victoria Mudrytska | UX/UI Designer";
const description =
  "Portfolio of Victoria Mudrytska, a UX/UI designer creating mobile apps and websites with an easy path to follow.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", images: [shareImage] },
};

export default function Home() {
  return <HomeScreen />;
}
