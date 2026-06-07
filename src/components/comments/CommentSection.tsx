export function CommentSection({ articleId }: { articleId: string }) {
  return (
    <section>
      <h3 className="text-lg font-bold mb-4" style={{ color: "var(--text-highlight-color)" }}>
        💬 评论
      </h3>
      <div className="mb-6">
        <CommentForm articleId={articleId} />
      </div>
      <CommentList articleId={articleId} />
    </section>
  );
}

import { CommentForm } from "./CommentForm";
import { CommentList } from "./CommentList";
