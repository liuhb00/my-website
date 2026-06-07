import { getCurrentUser } from "@/lib/auth";
import { CommentFormClient } from "./CommentFormClient";

export async function CommentForm({ articleId }: { articleId: string }) {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <div className="bg-gray-50 border rounded-lg p-4 text-center text-gray-500 text-sm">
        请先
        <a href="/auth/login" className="text-blue-600 hover:underline mx-1">
          登录
        </a>
        后再评论
      </div>
    );
  }

  return <CommentFormClient articleId={articleId} userName={user.name} />;
}
