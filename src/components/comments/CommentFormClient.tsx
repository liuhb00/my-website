"use client";

import { useState, useRef } from "react";
import { postComment } from "@/actions/auth";

export function CommentFormClient({
  articleId,
  userName,
}: {
  articleId: string;
  userName: string;
}) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const ref = useRef<HTMLFormElement>(null);

  async function handleSubmit(formData: FormData) {
    setPending(true);
    setError("");
    const content = formData.get("content") as string;
    const result = await postComment(articleId, content);
    if (result?.error) {
      setError(result.error);
    } else {
      ref.current?.reset();
    }
    setPending(false);
  }

  return (
    <form ref={ref} action={handleSubmit} className="space-y-3">
      <div className="flex items-center gap-2 text-sm">
        <div
          className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold"
          style={{ background: "#49b1f5" }}
        >
          {userName.charAt(0)}
        </div>
        <span style={{ color: "var(--text-highlight-color)" }}>{userName}</span>
      </div>
      <textarea
        name="content"
        rows={3}
        required
        placeholder="写下你的想法..."
        className="w-full border rounded-lg p-3 text-sm focus:outline-none focus:ring-2 resize-y transition-all"
        style={{
          borderColor: "var(--light-grey)",
          background: "var(--sidebar-bg)",
          color: "var(--font-color)",
        }}
      />
      {error && (
        <p className="text-red-500 text-sm bg-red-50 dark:bg-red-900/20 rounded-lg px-3 py-2">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="text-white px-5 py-2 rounded-lg text-sm font-medium disabled:opacity-60 transition-all cursor-pointer"
        style={{ background: pending ? "#7cc5f7" : "#49b1f5" }}
      >
        {pending ? "发送中..." : "发表评论"}
      </button>
    </form>
  );
}
