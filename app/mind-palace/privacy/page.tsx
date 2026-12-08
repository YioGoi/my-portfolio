import type { Metadata } from "next";
import LegalDocument from "../legal-document";

export const metadata: Metadata = {
  title: { absolute: "Mind Palace — Privacy Policy" },
  description: "How Mind Palace processes notes, AI requests, reminders and purchase data, and how to contact the publisher.",
  alternates: { canonical: "/mind-palace/privacy" },
  openGraph: {
    title: "Mind Palace — Privacy Policy",
    description: "How Mind Palace processes notes, AI requests, reminders and purchase data, and how to contact the publisher.",
    url: "/mind-palace/privacy",
  },
};

export default function Page() {
  return <LegalDocument name="privacy" />;
}
