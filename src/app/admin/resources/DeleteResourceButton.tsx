"use client";

import { useState } from "react";

export function DeleteResourceButton({ resourceId }: { resourceId: string }) {
  const [pending, setPending] = useState(false);

  async function handleDelete() {
    if (!confirm("确定删除这个资源吗？")) return;
    setPending(true);
    const res = await fetch(`/api/resources/${resourceId}`, { method: "DELETE" });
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
