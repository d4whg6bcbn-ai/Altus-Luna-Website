import type { Metadata } from "next";

import { PrivacyContent } from "@/app/privacy/page";
import { siteContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Πολιτική απορρήτου",
  description:
    "Πώς η Altus Luna χειρίζεται τα προσωπικά δεδομένα και τα δεδομένα Google API.",
  alternates: {
    canonical: "/gr/privacy",
    languages: { en: "/privacy", el: "/gr/privacy" },
  },
};

export default function GreekPrivacyPage() {
  return <PrivacyContent content={siteContent.gr} />;
}
