import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { formatDate } from "@/lib/utils";

export default async function Home() {
  const articles = await prisma.article.findMany({
    where: { published: true },
    include: { author: { select: { name: true } }, category: true },
    orderBy: { createdAt: "desc" },
  });

  const categories = await prisma.category.findMany({
    include: { _count: { select: { articles: true } } },
  });

  const resources = await prisma.resource.findMany({
    orderBy: { createdAt: "desc" },
    take: 5,
  });

  // 从所有文章的 tags 字段提取标签列表
  const allTags = articles
    .flatMap((a) => (a.tags ? a.tags.split(",").map((t) => t.trim()).filter(Boolean) : []))
    .reduce<Record<string, number>>((acc, tag) => {
      acc[tag] = (acc[tag] || 0) + 1;
      return acc;
    }, {});

  const tagEntries = Object.entries(allTags).sort((a, b) => b[1] - a[1]);

  return (
    <div>
      {/* ====== 全屏头部 ====== */}
      <div id="page-header" className="header-animate">
        <div className="avatar-img">
          <img src="/avatar.jpg" alt="avatar" />
        </div>
        <h1 id="site-title">Liu的小屋</h1>
        <p id="site-subtitle">即使再小的帆也能远航</p>
        <div className="social-icons">
          <a href="https://github.com/gopherlinzy" target="_blank" rel="noopener noreferrer" title="GitHub">
            <i className="fab fa-github" />
          </a>
          <a href="mailto:811948018@qq.com" title="Email">
            <i className="fas fa-envelope" />
          </a>
        </div>
        <div id="scroll-down">
          <i className="fas fa-chevron-down" />
        </div>
      </div>

      {/* ====== 主内容区 ====== */}
      <div id="body-wrap" style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1rem" }}>
        <div style={{ display: "flex", gap: "1.5rem", paddingTop: "2rem" }}>
          {/* 文章列表 */}
          <main style={{ flex: 1, minWidth: 0 }}>
            <div id="recent-posts">
              {articles.length > 0 ? (
                articles.map((article) => (
                  <article key={article.id} className="recent-post-item">
                    <div className="post_cover">
                      <Link href={`/articles/${article.slug}`}>
                        <div
                          className="post-bg"
                          style={{
                            backgroundImage:
                              "url(/cover-day.jpg)",
                          }}
                        />
                      </Link>
                    </div>
                    <div className="recent-post-info">
                      <Link href={`/articles/${article.slug}`} className="article-title">
                        {article.title}
                      </Link>
                      {article.excerpt && (
                        <div className="content">{article.excerpt}</div>
                      )}
                      <div className="article-meta-wrap">
                        <span>
                          <i className="far fa-calendar-alt" /> {formatDate(article.createdAt)}
                        </span>
                        <span className="article-meta-separator">|</span>
                        {article.category && (
                          <>
                            <span>
                              <i className="fas fa-folder" /> {article.category.name}
                            </span>
                            <span className="article-meta-separator">|</span>
                          </>
                        )}
                        <span>
                          <i className="fas fa-user" /> {article.author.name}
                        </span>
                      </div>
                    </div>
                  </article>
                ))
              ) : (
                <div className="card-widget" style={{ textAlign: "center", padding: "3rem" }}>
                  <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>📝</div>
                  <p style={{ color: "var(--card-meta)" }}>还没有文章</p>
                </div>
              )}
            </div>
          </main>

          {/* ====== 侧边栏 ====== */}
          <aside id="aside-content" style={{ width: "300px", flexShrink: 0 }} className="hide-on-mobile">
            {/* 个人信息卡片 */}
            <div className="card-widget" style={{ textAlign: "center" }}>
              <div className="avatar-img">
                <img src="/avatar.jpg" alt="avatar" />
              </div>
              <div style={{ fontWeight: 700, fontSize: "1.1rem", color: "var(--text-highlight-color)", marginBottom: "0.5rem" }}>
                Liu
              </div>
              <div className="site-data">
                <div>
                  <div className="headline">文章</div>
                  <div className="length-num">{articles.length}</div>
                </div>
                <div>
                  <div className="headline">标签</div>
                  <div className="length-num">{tagEntries.length}</div>
                </div>
                <div>
                  <div className="headline">分类</div>
                  <div className="length-num">{categories.length}</div>
                </div>
              </div>
            </div>

            {/* 公告 */}
            <div className="card-widget">
              <div className="headline"><i className="fas fa-bullhorn" /> 公告</div>
              <div style={{ fontSize: "0.85rem", color: "var(--font-color)", lineHeight: 1.8 }}>
                <p style={{ margin: 0 }}>欢迎来到我的小屋！</p>
                <p style={{ margin: "0.3rem 0 0" }}>记录技术学习与日常思考。</p>
              </div>
            </div>

            {/* 分类 */}
            {categories.length > 0 && (
              <div className="card-widget">
                <div className="headline"><i className="fas fa-folder-open" /> 分类</div>
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {categories.map((cat) => (
                    <li key={cat.id} style={{ marginBottom: "0.4rem" }}>
                      <Link
                        href={`/articles?category=${cat.slug}`}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          fontSize: "0.85rem",
                          padding: "0.3rem 0",
                          borderBottom: "1px solid var(--light-grey)",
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

            {/* 标签 */}
            {tagEntries.length > 0 && (
              <div className="card-widget">
                <div className="headline"><i className="fas fa-tags" /> 标签</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                  {tagEntries.map(([tag, count]) => (
                    <Link
                      key={tag}
                      href={`/articles?tag=${encodeURIComponent(tag)}`}
                      style={{
                        fontSize: "0.8rem",
                        padding: "0.25rem 0.7rem",
                        borderRadius: "20px",
                        background: "var(--sidebar-bg)",
                        color: "var(--font-color)",
                        transition: "all 0.3s",
                      }}
                    >
                      {tag} <span style={{ color: "var(--card-meta)", fontSize: "0.7rem" }}>{count}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* 资源 */}
            <div className="card-widget">
              <div className="headline">
                <i className="fas fa-link" />{" "}
                <Link href="/resources" style={{ color: "inherit" }}>
                  资源
                </Link>
              </div>
              {resources.length > 0 ? (
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {resources.map((r) => (
                    <li key={r.id} style={{ marginBottom: "0.4rem" }}>
                      <a
                        href={r.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          fontSize: "0.85rem",
                          display: "block",
                          padding: "0.3rem 0",
                          borderBottom: "1px solid var(--light-grey)",
                          color: "var(--font-color)",
                        }}
                      >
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
