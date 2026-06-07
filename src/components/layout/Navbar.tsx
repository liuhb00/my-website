"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { logout } from "@/actions/auth";

export function Navbar({ user }: { user: { name: string; role: string } | null }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 10);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav id="nav" className={scrolled ? "scrolled" : ""}>
      <div id="blog-info">
        <Link href="/" className="site-name">
          Liu的小屋
        </Link>
      </div>

      <div id="menus">
        <Link href="/" className="site-page">
          <i className="fas fa-home" /> 首页
        </Link>
        <Link href="/articles" className="site-page">
          <i className="fas fa-archive" /> 文章
        </Link>
        <Link href="/resources" className="site-page">
          <i className="fas fa-folder-open" /> 资源
        </Link>

        {user ? (
          <>
            {user.role === "ADMIN" && (
              <Link href="/admin" className="site-page">
                <i className="fas fa-cog" /> 管理
              </Link>
            )}
            <span className="site-page" style={{ color: "var(--card-meta)", fontSize: "0.8rem" }}>
              {user.name}
            </span>
            <form action={logout}>
              <button
                type="submit"
                className="site-page"
                style={{
                  border: "none",
                  background: "none",
                  cursor: "pointer",
                  fontSize: "0.9rem",
                  color: "var(--font-color)",
                }}
              >
                <i className="fas fa-sign-out-alt" /> 退出
              </button>
            </form>
          </>
        ) : (
          <>
            <Link href="/auth/login" className="site-page">
              <i className="fas fa-sign-in-alt" /> 登录
            </Link>
            <Link
              href="/auth/register"
              className="site-page"
              style={{
                background: "#49b1f5",
                color: "#fff",
                padding: "0.25rem 0.8rem",
                borderRadius: "20px",
              }}
            >
              注册
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
