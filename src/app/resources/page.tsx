import { prisma } from "@/lib/prisma";
import Link from "next/link";

export const metadata = { title: "资源" };

const emojiMap: Record<string, string> = {
  "工具": "🔧", "文章": "📄", "视频": "🎬", "书籍": "📚",
};

export default async function ResourcesPage() {
  const resources = await prisma.resource.findMany({
    include: { author: { select: { name: true } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div style={{ paddingTop: "5rem", minHeight: "100vh", paddingBottom: "3rem" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "0 1rem" }}>
        <h1
          style={{
            fontSize: "1.8rem",
            fontWeight: 700,
            color: "var(--text-highlight-color)",
            marginBottom: "1.5rem",
          }}
        >
          <i className="fas fa-folder-open" /> 资源
        </h1>

        {resources.length > 0 ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
            {resources.map((res) => (
              <a
                key={res.id}
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="card-widget"
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "1rem",
                  padding: "1.2rem 1.5rem",
                }}
              >
                <div style={{ fontSize: "1.8rem", flexShrink: 0 }}>
                  {emojiMap[res.type] || "📌"}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontWeight: 700,
                      color: "var(--text-highlight-color)",
                      marginBottom: "0.2rem",
                    }}
                  >
                    {res.title}
                  </div>
                  {res.description && (
                    <div
                      style={{
                        fontSize: "0.85rem",
                        color: "var(--font-color)",
                        marginBottom: "0.5rem",
                      }}
                    >
                      {res.description}
                    </div>
                  )}
                  <div style={{ fontSize: "0.8rem", color: "var(--card-meta)" }}>
                    {res.author.name} ·{" "}
                    <span
                      style={{
                        padding: "0.1rem 0.5rem",
                        borderRadius: "4px",
                        background: "var(--light-grey)",
                      }}
                    >
                      {res.type}
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <div
            className="card-widget"
            style={{ textAlign: "center", padding: "3rem" }}
          >
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>📦</div>
            <p style={{ color: "var(--card-meta)" }}>还没有资源</p>
          </div>
        )}
      </div>
    </div>
  );
}
