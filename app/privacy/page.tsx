import type { Metadata } from "next";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { siteContent, type SiteContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Altus Luna handles personal information and Google API data.",
  alternates: {
    canonical: "/privacy",
    languages: { en: "/privacy", el: "/gr/privacy" },
  },
};

export default function PrivacyPage() {
  return <PrivacyContent content={siteContent.en} />;
}

export function PrivacyContent({ content }: { content: SiteContent }) {
  const { privacy } = content;

  return (
    <div className="min-h-screen bg-[#f4f1ea] text-[#161817]">
      <Header
        content={content}
        alternateHref={content.language === "gr" ? "/privacy" : "/gr/privacy"}
      />
      <main className="px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <article className="mx-auto max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-[0.22em] text-[#6b675e]">
            {privacy.eyebrow}
          </p>
          <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">
            {privacy.title}
          </h1>
          <p className="mt-4 text-sm text-[#6b675e]">{privacy.updated}</p>
          {privacy.sections.map((section) => (
            <section key={section.heading} className="mt-10">
              <h2 className="text-xl font-semibold">{section.heading}</h2>
              <p className="mt-3 text-base leading-8 text-[#3a3d3b]">
                {section.body}
              </p>
            </section>
          ))}
        </article>
      </main>
      <Footer content={content} />
    </div>
  );
}
