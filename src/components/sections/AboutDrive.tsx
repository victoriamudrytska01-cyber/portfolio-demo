import type { AboutContent } from "@/content/about";
import { AboutTextSection } from "./AboutTextSection";

/** Секція `about-drive`: «Що мене рухає». */
export function AboutDrive({ t }: { t: AboutContent }) {
  return <AboutTextSection id="about-drive" title={t.drive.title} text={t.drive.text} />;
}
