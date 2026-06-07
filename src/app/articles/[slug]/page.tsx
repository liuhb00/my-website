import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { CommentSection } from "@/components/comments/CommentSection";
import { formatDate } from "@/lib/utils";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const article = await prisma.article.findUnique({ where: { slug } });
  if (!article) return { title: "文章未找到" };
  return { title: article.title };
}

export default async function ArticlePage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const article = await prisma.article.findUnique({
    where: { slug },
    include: { author: { select: { name: true } }, category: true },
  });

  if (!article || !article.published) notFound();

  return (
    <div style={{ paddingTop: "4rem", minHeight: "100vh" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "2rem 1rem" }}>
        {/* 头部 */}
        <div className="card-widget" style={{ padding: "2rem", marginBottom: "1.5rem" }}>
          <Link
            href="/articles"
            style={{ fontSize: "0.85rem", color: "#49b1f5", marginBottom: "1rem", display: "inline-block" }}
          >
            <i className="fas fa-arrow-left" /> 返回文章列表
          </Link>
          <h1 style={{ fontSize: "2rem", fontWeight: 700, color: "var(--text-highlight-color)", margin: "0.5rem 0" }}>
            {article.title}
          </h1>
          <div style={{ display: "flex", gap: "1rem", fontSize: "0.85rem", color: "var(--card-meta)", flexWrap: "wrap", marginTop: "0.8rem" }}>
            <span><i className="far fa-calendar-alt" /> {formatDate(article.createdAt)}</span>
            <span><i className="fas fa-user" /> {article.author.name}</span>
            {article.category && (
              <span><i className="fas fa-folder" /> {article.category.name}</span>
            )}
            {article.tags && (
              <span>
                <i className="fas fa-tags" />{" "}
                {article.tags.split(",").map((tag) => (
                  <Link
                    key={tag}
                    href={`/articles?tag=${encodeURIComponent(tag.trim())}`}
                    style={{ color: "#49b1f5", marginRight: "0.3rem" }}
                  >
                    #{tag.trim()}
                  </Link>
                ))}
              </span>
            )}
          </div>
        </div>

        {/* 文章内容 */}
        <div className="card-widget" style={{ padding: "2rem" }}>
          <div id="article-container">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {article.content}
            </ReactMarkdown>
          </div>
        </div>

        {/* 评论 */}
        <div className="card-widget" style={{ padding: "2rem", marginTop: "1.5rem" }}>
          <CommentSection articleId={article.id} />
        </div>
      </div>
    </div>
  );
}
