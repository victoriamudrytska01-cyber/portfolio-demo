import type { Metadata } from "next";
import { AboutScreen } from "./AboutScreen";

export const metadata: Metadata = {
  title: "Victoria Mudrytska — About me",
  description: "I design interfaces that make it easy to get from choice to result.",
};

export default function AboutPage() {
  return <AboutScreen />;
}
