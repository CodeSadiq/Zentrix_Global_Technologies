import type { Metadata } from "next";
import { isAdminAuthenticated } from "@/backend/lib/auth";
import { AdminDashboard } from "@/frontend/components/AdminDashboard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Dashboard",
};

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();

  return (
    <div className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-6 lg:py-12">
      <div className="rounded-[36px] bg-[#F2EFE6] px-6 py-10 text-[#0C0C0C] sm:px-10 lg:px-14 lg:py-14">
        <AdminDashboard initialAuthenticated={authenticated} />
      </div>
    </div>
  );
}
