"use client";

import { useState } from "react";

export function ResourceForm({
  onSave,
}: {
  onSave: (formData: FormData) => Promise<void>;
}) {
  const [pending, setPending] = useState(false);

  async function handleSubmit(formData: FormData) {
    setPending(true);
    await onSave(formData);
    setPending(false);
  }

  return (
    <form action={handleSubmit} className="max-w-lg space-y-4">
      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1.5">标题</label>
        <input
          name="title"
          type="text"
          required
          className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
          placeholder="资源名称"
        />
      </div>
      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1.5">描述</label>
        <input
          name="description"
          type="text"
          className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
          placeholder="简短描述（可选）"
        />
      </div>
      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1.5">链接</label>
        <input
          name="url"
          type="url"
          required
          className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
          placeholder="https://..."
        />
      </div>
      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1.5">类型</label>
        <select
          name="type"
          required
          className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all bg-white"
          defaultValue=""
        >
          <option value="" disabled>选择类型</option>
          <option value="工具">🔧 工具</option>
          <option value="文章">📄 文章</option>
          <option value="视频">🎬 视频</option>
          <option value="书籍">📚 书籍</option>
          <option value="其他">📌 其他</option>
        </select>
      </div>
      <button
        type="submit"
        disabled={pending}
        className="btn-primary text-white px-6 py-3 rounded-xl font-medium text-sm disabled:opacity-60 cursor-pointer"
      >
        {pending ? "保存中..." : "添加资源"}
      </button>
    </form>
  );
}
