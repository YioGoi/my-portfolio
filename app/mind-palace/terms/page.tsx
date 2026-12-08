import type { Metadata } from "next";
import LegalDocument from "../legal-document";

export const metadata: Metadata = {
  title: { absolute: "Mind Palace — Terms of Use" },
  description: "Mind Palace terms, Premium subscription information, support and the Apple Standard EULA.",
  alternates: { canonical: "/mind-palace/terms" },
  openGraph: {
    title: "Mind Palace — Terms of Use",
    description: "Mind Palace terms, Premium subscription information, support and the Apple Standard EULA.",
    url: "/mind-palace/terms",
  },
};

export default function Page() {
  return <LegalDocument name="terms" />;
}
