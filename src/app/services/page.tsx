import type { Metadata } from "next";
import { ServiceTree } from "@/frontend/components/ServiceTree";
import { PageHeader } from "@/frontend/components/PageHeader";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Zentrix Global Technologies' six service divisions: Software Development, AI & Automation, Smart Home & IoT, Cloud Solutions, Digital Marketing, and IT Infrastructure.",
};

export default function ServicesPage() {
  return (
    <div className="mx-auto w-full max-w-[1280px] px-5 py-14 sm:px-6 lg:py-20">
      <PageHeader
        eyebrow="Services Catalogue"
        title="Complete Technology Ecosystem"
        description="Explore our six core divisions or select any service below for full deliverables."
        centered
      />

      <ServiceTree />
    </div>
  );
}
