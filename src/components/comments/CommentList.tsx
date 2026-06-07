import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { formatDate } from "@/lib/utils";
import { DeleteCommentButton } from "./DeleteCommentButton";

export async function CommentList({ articleId }: { articleId: string }) {
  const session = await getSession();
  const comments = await prisma.comment.findMany({
    where: { articleId },
    include: { user: { select: { id: true, name: true } } },
    orderBy: { createdAt: "desc" },
  });

  if (comments.length === 0) {
    return (
      <p className="text-sm text-center py-8" style={{ color: "var(--card-meta)" }}>
        暂无评论，来发表第一条吧
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {comments.map((comment) => (
        <div
          key={comment.id}
          className="rounded-lg p-4"
          style={{ background: "var(--sidebar-bg)" }}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold"
                style={{ background: "#49b1f5" }}
              >
                {comment.user.name.charAt(0)}
              </div>
              <span
                className="text-sm font-semibold"
                style={{ color: "var(--text-highlight-color)" }}
              >
                {comment.user.name}
              </span>
              <span style={{ color: "var(--card-meta)" }}>·</span>
              <time className="text-xs" style={{ color: "var(--card-meta)" }}>
                {formatDate(comment.createdAt)}
              </time>
            </div>
            {session?.role === "ADMIN" && (
              <DeleteCommentButton commentId={comment.id} />
            )}
          </div>
          <p className="text-sm whitespace-pre-wrap" style={{ color: "var(--font-color)" }}>
            {comment.content}
          </p>
        </div>
      ))}
    </div>
  );
}
