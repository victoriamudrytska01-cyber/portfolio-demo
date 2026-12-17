import type { Metadata } from "next";
import { shareImage } from "../shareImage";
import { ContactScreen } from "./ContactScreen";

const title = "Contact | Victoria Mudrytska";
const description =
  "Get in touch with Victoria Mudrytska about a role, an internship or a design project.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", images: [shareImage] },
};

export default function ContactPage() {
  return <ContactScreen />;
}
