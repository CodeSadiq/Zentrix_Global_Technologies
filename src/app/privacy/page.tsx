import type { Metadata } from "next";
import { PageHeader } from "@/frontend/components/PageHeader";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto w-full max-w-[1280px] px-5 py-14 sm:px-6 lg:py-20">
      <div className="max-w-3xl">
        <PageHeader eyebrow="Legal" title="Privacy Policy" />
        <div className="mt-8 space-y-4 border-t border-[var(--line)] pt-8 font-medium leading-relaxed text-[var(--mute)]">
          <p>
            Zentrix Global Technologies collects only the contact and project
            enquiry information you voluntarily submit through our forms in
            order to respond to your consultation requests.
          </p>
          <p>
            Update this page with your verified legal privacy policy prior to
            production launch.
          </p>
        </div>
      </div>
    </div>
  );
}
