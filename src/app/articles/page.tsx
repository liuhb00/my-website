import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "文章" };

export default async function ArticlesPage(props: {
  searchParams: Promise<{ category?: string; tag?: string }>;
}) {
  const { category, tag } = await props.searchParams;

  const where: Record<string, unknown> = { published: true };
  if (category) {
    where.category = { slug: category };
  }
  if (tag) {
    where.tags = { contains: tag };
  }

  const articles = await prisma.article.findMany({
    where,
    include: { author: { select: { name: true } }, category: true },
    orderBy: { createdAt: "desc" },
  });

  const categories = await prisma.category.findMany({
    include: { _count: { select: { articles: true } } },
  });

  const allTags = (await prisma.article.findMany({
    where: { published: true },
    select: { tags: true },
  }))
    .flatMap((a) => (a.tags ? a.tags.split(",").map((t) => t.trim()).filter(Boolean) : []))
    .reduce<Record<string, number>>((acc, t) => {
      acc[t] = (acc[t] || 0) + 1;
      return acc;
    }, {});

  const tagEntries = Object.entries(allTags).sort((a, b) => b[1] - a[1]);

  const resources = await prisma.resource.findMany({
    orderBy: { createdAt: "desc" },
    take: 5,
  });

  return (
    <div style={{ paddingTop: "5rem", minHeight: "100vh", paddingBottom: "3rem" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1rem" }}>
        <div style={{ display: "flex", gap: "1.5rem" }}>
          <main style={{ flex: 1, minWidth: 0 }}>
            <h1 style={{ fontSize: "1.8rem", fontWeight: 700, color: "var(--text-highlight-color)", marginBottom: "1.5rem" }}>
              <i className="fas fa-archive" /> 文章
              {category && <span style={{ fontSize: "1rem", color: "var(--card-meta)", fontWeight: 400 }}> / 分类: {category}</span>}
              {tag && <span style={{ fontSize: "1rem", color: "var(--card-meta)", fontWeight: 400 }}> / 标签: {tag}</span>}
            </h1>

            {articles.length > 0 ? (
              articles.map((article) => (
                <article key={article.id} className="recent-post-item">
                  <div className="post_cover">
                    <Link href={`/articles/${article.slug}`}>
                      <div className="post-bg" style={{ backgroundImage: "url(/cover-day.jpg)" }} />
                    </Link>
                  </div>
                  <div className="recent-post-info">
                    <Link href={`/articles/${article.slug}`} className="article-title">{article.title}</Link>
                    {article.excerpt && <div className="content">{article.excerpt}</div>}
                    <div className="article-meta-wrap">
                      <span><i className="far fa-calendar-alt" /> {formatDate(article.createdAt)}</span>
                      <span className="article-meta-separator">|</span>
                      {article.category && (
                        <>
                          <span><i className="fas fa-folder" /> {article.category.name}</span>
                          <span className="article-meta-separator">|</span>
                        </>
                      )}
                      <span><i className="fas fa-user" /> {article.author.name}</span>
                    </div>
                  </div>
                </article>
              ))
            ) : (
              <div className="card-widget" style={{ textAlign: "center", padding: "3rem" }}>
                <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>📝</div>
                <p style={{ color: "var(--card-meta)" }}>该分类/标签下暂无文章</p>
                <Link href="/articles" style={{ color: "#49b1f5", marginTop: "0.5rem", display: "inline-block" }}>查看全部文章 →</Link>
              </div>
            )}
          </main>

          {/* 侧边栏 */}
          <aside id="aside-content" style={{ width: "300px", flexShrink: 0 }} className="hide-on-mobile">
            {/* 个人信息 */}
            <div className="card-widget" style={{ textAlign: "center" }}>
              <div className="avatar-img">
                <img src="/avatar.jpg" alt="avatar" />
              </div>
              <div style={{ fontWeight: 700, fontSize: "1.1rem", color: "var(--text-highlight-color)", marginBottom: "0.5rem" }}>Liu</div>
              <div className="site-data">
                <div><div className="headline">文章</div><div className="length-num">{articles.length}</div></div>
                <div><div className="headline">标签</div><div className="length-num">{tagEntries.length}</div></div>
                <div><div className="headline">分类</div><div className="length-num">{categories.length}</div></div>
              </div>
            </div>

            {categories.length > 0 && (
              <div className="card-widget">
                <div className="headline"><i className="fas fa-folder-open" /> 分类</div>
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {categories.map((cat) => (
                    <li key={cat.id} style={{ marginBottom: "0.4rem" }}>
                      <Link
                        href={`/articles?category=${cat.slug}`}
                        style={{
                          display: "flex", justifyContent: "space-between",
                          fontSize: "0.85rem", padding: "0.3rem 0",
                          borderBottom: "1px solid var(--light-grey)",
                          color: category === cat.slug ? "#49b1f5" : "var(--font-color)",
                          fontWeight: category === cat.slug ? 700 : 400,
                        }}
                      >
                        <span>{cat.name}</span>
                        <span style={{ color: "var(--card-meta)" }}>{cat._count.articles}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {tagEntries.length > 0 && (
              <div className="card-widget">
                <div className="headline"><i className="fas fa-tags" /> 标签</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                  {tagEntries.map(([t, count]) => (
                    <Link
                      key={t}
                      href={`/articles?tag=${encodeURIComponent(t)}`}
                      style={{
                        fontSize: "0.8rem", padding: "0.25rem 0.7rem", borderRadius: "20px",
                        background: tag === t ? "#49b1f5" : "var(--sidebar-bg)",
                        color: tag === t ? "#fff" : "var(--font-color)",
                        fontWeight: tag === t ? 700 : 400,
                        transition: "all 0.3s",
                      }}
                    >
                      {t} <span style={{ fontSize: "0.7rem", opacity: 0.7 }}>{count}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="card-widget">
              <div className="headline"><i className="fas fa-link" /> <Link href="/resources" style={{ color: "inherit" }}>资源</Link></div>
              {resources.length > 0 ? (
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {resources.map((r) => (
                    <li key={r.id} style={{ marginBottom: "0.4rem" }}>
                      <a href={r.url} target="_blank" rel="noopener noreferrer" style={{ fontSize: "0.85rem", display: "block", padding: "0.3rem 0", borderBottom: "1px solid var(--light-grey)", color: "var(--font-color)" }}>
                        🔗 {r.title}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p style={{ color: "var(--card-meta)", fontSize: "0.85rem" }}>暂无资源</p>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
