import type { Metadata } from "next";
import { shareImage } from "../shareImage";
import { AboutScreen } from "./AboutScreen";

const title = "About me | Victoria Mudrytska";
const description =
  "Learn how Victoria Mudrytska designs interfaces that make it easy to get from choice to result.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", images: [shareImage] },
};

export default function AboutPage() {
  return <AboutScreen />;
}
