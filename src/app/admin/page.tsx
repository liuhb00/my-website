import { prisma } from "@/lib/prisma";
import { StatsCard } from "@/components/admin/StatsCard";

export const metadata = { title: "仪表盘" };

export default async function AdminDashboard() {
  const [articleCount, resourceCount, commentCount, userCount] = await Promise.all([
    prisma.article.count(),
    prisma.resource.count(),
    prisma.comment.count(),
    prisma.user.count(),
  ]);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6" style={{ color: "var(--text-highlight-color)" }}>
        仪表盘
      </h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard label="文章总数" value={articleCount} icon="📝" />
        <StatsCard label="资源总数" value={resourceCount} icon="📦" />
        <StatsCard label="评论总数" value={commentCount} icon="💬" />
        <StatsCard label="用户总数" value={userCount} icon="👥" />
      </div>
    </div>
  );
}
