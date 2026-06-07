"use client";

import { useState } from "react";

export function DeleteArticleButton({ articleId }: { articleId: string }) {
  const [pending, setPending] = useState(false);

  async function handleDelete() {
    if (!confirm("确定删除这篇文章吗？")) return;
    setPending(true);
    const res = await fetch(`/api/articles/${articleId}`, { method: "DELETE" });
    if (res.ok) {
      window.location.reload();
    } else {
      alert("删除失败");
    }
    setPending(false);
  }

  return (
    <button
      onClick={handleDelete}
      disabled={pending}
      className="text-red-500 hover:underline text-sm cursor-pointer"
    >
      {pending ? "删除中..." : "删除"}
    </button>
  );
}
