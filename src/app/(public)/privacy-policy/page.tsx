import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Privacy Policy",
  description: "Read how SahiDaam handles information shared through its consumer advisory forms, comparison tools and quotation review experience.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        subtitle="How SahiDaam handles information shared through its website and advisory tools."
      />
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-6 text-sm leading-relaxed text-[#3d5049]">
        <section className="sd-card p-6 sm:p-8 space-y-4">
          <h2 className="text-lg font-bold text-[#11392F]">1. Information Processing</h2>
          <p>
            Information entered into interactive tools is processed in your current browser session to provide the requested comparison or review experience.
          </p>
          <h2 className="text-lg font-bold text-[#11392F]">2. Sensitive Information</h2>
          <p>
            Avoid sharing passwords, banking credentials or other unnecessary sensitive information in forms, quotations or uploaded documents.
          </p>
          <h2 className="text-lg font-bold text-[#11392F]">3. Privacy Standards</h2>
          <p>
            SahiDaam aims to communicate data retention, consent and deletion practices clearly and follow applicable Indian data-protection requirements.
          </p>
        </section>
      </div>
    </div>
  );
}
