"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/admin", label: "📊 仪表盘" },
  { href: "/admin/articles", label: "📝 文章管理" },
  { href: "/admin/resources", label: "📦 资源管理" },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="w-56 shrink-0 min-h-[calc(100vh-4rem)] p-5"
      style={{ background: "var(--sidebar-bg)" }}
    >
      <div className="mb-6">
        <h2
          className="text-lg font-bold"
          style={{ color: "var(--text-highlight-color)" }}
        >
          管理后台
        </h2>
      </div>
      <nav className="flex-1 space-y-1">
        {links.map((link) => {
          const isActive =
            link.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-all no-underline"
              style={{
                background: isActive ? "rgba(73,177,245,0.1)" : "transparent",
                color: isActive ? "#49b1f5" : "var(--font-color)",
              }}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
      <Link
        href="/"
        className="flex items-center gap-1 px-3 py-2.5 rounded-lg text-sm mt-auto no-underline transition-all"
        style={{ color: "var(--card-meta)" }}
      >
        ← 返回网站
      </Link>
    </aside>
  );
}
