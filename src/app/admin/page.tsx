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
    <div className="mx-auto w-full max-w-[1200px] px-5 py-16">
      <AdminDashboard initialAuthenticated={authenticated} />
    </div>
  );
}
