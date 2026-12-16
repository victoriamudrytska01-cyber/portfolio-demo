import type { Metadata } from "next";
import { ContactScreen } from "./ContactScreen";

export const metadata: Metadata = {
  title: "Victoria Mudrytska — Get in touch",
  description: "Write to me about a role, an internship or a project.",
};

export default function ContactPage() {
  return <ContactScreen />;
}
