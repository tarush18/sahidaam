import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Terms and Conditions",
  description: "Review the terms governing SahiDaam's independent consumer guidance, advisory scope, user responsibilities and service availability.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Legal"
        title="Terms and Conditions"
        subtitle="Terms outlining SahiDaam's independent consumer advisory scope and boundaries."
      />
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-6 text-sm leading-relaxed text-[#3d5049]">
        <section className="sd-card p-6 sm:p-8 space-y-4">
          <h2 className="text-lg font-bold text-[#11392F]">1. Advisory Scope</h2>
          <p>
            SahiDaam provides independent educational and consumer-decision guidance. We do not sell products, perform physical repairs or replace licensed electrical, mechanical or authorised service inspections.
          </p>
          <h2 className="text-lg font-bold text-[#11392F]">2. Consumer Choice & Responsibility</h2>
          <p>
            Final purchasing, servicing and repair decisions always rest solely with the customer. Scenarios and interactive tools are provided to make relevant considerations easier to understand.
          </p>
          <h2 className="text-lg font-bold text-[#11392F]">3. Service Availability</h2>
          <p>
            Service formats, response times and availability may change. The details shown when you make a request should be reviewed before proceeding.
          </p>
        </section>
      </div>
    </div>
  );
}
