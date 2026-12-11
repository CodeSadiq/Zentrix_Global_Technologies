import type { Metadata } from "next";
import { PageHeader } from "@/frontend/components/PageHeader";

export const metadata: Metadata = {
  title: "Terms and Conditions",
};

export default function TermsPage() {
  return (
    <div className="mx-auto w-full max-w-[1280px] px-5 py-14 sm:px-6 lg:py-20">
      <div className="max-w-3xl">
        <PageHeader eyebrow="Legal" title="Terms and Conditions" />
        <div className="mt-8 space-y-4 border-t border-[var(--line)] pt-8 font-medium leading-relaxed text-[var(--mute)]">
          <p>
            All project timelines, estimates, and deliverables are governed by
            written service agreements between Zentrix Global Technologies and
            its clients.
          </p>
          <p>
            Update this page with your verified legal terms prior to production
            launch.
          </p>
        </div>
      </div>
    </div>
  );
}
