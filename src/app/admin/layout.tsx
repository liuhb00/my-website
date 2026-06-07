import { AdminSidebar } from "@/components/admin/AdminSidebar";

export const metadata = { title: { default: "管理后台", template: "%s | 管理后台" } };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex" style={{ paddingTop: "4rem", minHeight: "100vh" }}>
      <AdminSidebar />
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
