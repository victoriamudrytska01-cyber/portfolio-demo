import type { AboutContent } from "@/content/about";
import { AboutTextSection } from "./AboutTextSection";

/** Секція `about-can`: «Що можу робити». */
export function AboutCan({ t }: { t: AboutContent }) {
  return <AboutTextSection id="about-can" title={t.can.title} text={t.can.text} />;
}
