"use client";

import { useState, useEffect } from "react";

export function RightSide() {
  const [showUp, setShowUp] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const isDark = saved === "dark";
    setDark(isDark);
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");

    function onScroll() {
      setShowUp(window.scrollY > 400);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    const theme = next ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div id="rightside">
      {/* 暗色模式切换 */}
      <button onClick={toggleTheme} title={dark ? "切换亮色" : "切换暗色"}>
        <i className={dark ? "fas fa-sun" : "fas fa-moon"} />
      </button>
      {/* 回到顶部 */}
      {showUp && (
        <button onClick={scrollToTop} title="回到顶部">
          <i className="fas fa-arrow-up" />
        </button>
      )}
    </div>
  );
}
