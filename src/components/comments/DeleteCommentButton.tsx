"use client";

import { useState } from "react";
import { deleteComment } from "@/actions/auth";

export function DeleteCommentButton({ commentId }: { commentId: string }) {
  const [pending, setPending] = useState(false);

  async function handleDelete() {
    if (!confirm("确定删除这条评论吗？")) return;
    setPending(true);
    await deleteComment(commentId);
    setPending(false);
  }

  return (
    <button
      onClick={handleDelete}
      disabled={pending}
      className="text-xs text-red-500 hover:text-red-700 disabled:opacity-50 cursor-pointer"
    >
      {pending ? "删除中..." : "删除"}
    </button>
  );
}
