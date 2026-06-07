"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ImageUploader } from "./ImageUploader";

export function MDEditor({
  initialContent,
  initialTitle,
  initialExcerpt,
  initialTags,
  initialCategory,
  categories = [],
  onSave,
  submitLabel = "发布",
}: {
  initialContent?: string;
  initialTitle?: string;
  initialExcerpt?: string;
  initialTags?: string;
  initialCategory?: string;
  categories?: string[];
  onSave: (formData: FormData) => Promise<void>;
  submitLabel?: string;
}) {
  const [content, setContent] = useState(initialContent || "");
  const [title, setTitle] = useState(initialTitle || "");
  const [excerpt, setExcerpt] = useState(initialExcerpt || "");
  const [tags, setTags] = useState(initialTags || "");
  const [category, setCategory] = useState(initialCategory || "");
  const [newCategory, setNewCategory] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    const formData = new FormData(e.currentTarget);
    formData.set("content", content);
    // 如果输入了新分类，使用新分类
    if (newCategory.trim()) {
      formData.set("category", newCategory.trim());
    }
    await onSave(formData);
    setPending(false);
  }

  return (
    <div style={{ display: "flex", gap: "1.5rem", flexDirection: "column" }}>
      <form onSubmit={handleSubmit} className="card-widget" style={{ padding: "1.5rem" }}>
        {/* 标题 */}
        <div style={{ marginBottom: "1rem" }}>
          <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "var(--text-highlight-color)", marginBottom: "0.3rem" }}>
            标题
          </label>
          <input
            name="title"
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{
              width: "100%", border: "1px solid var(--light-grey)", borderRadius: "8px",
              padding: "0.6rem 0.8rem", fontSize: "0.9rem", background: "var(--card-bg)",
              color: "var(--font-color)",
            }}
            placeholder="文章标题"
          />
        </div>

        {/* 摘要 */}
        <div style={{ marginBottom: "1rem" }}>
          <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "var(--text-highlight-color)", marginBottom: "0.3rem" }}>
            摘要
          </label>
          <input
            name="excerpt"
            type="text"
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            style={{
              width: "100%", border: "1px solid var(--light-grey)", borderRadius: "8px",
              padding: "0.6rem 0.8rem", fontSize: "0.9rem", background: "var(--card-bg)",
              color: "var(--font-color)",
            }}
            placeholder="简短描述（可选）"
          />
        </div>

        {/* 分类 + 标签 并排 */}
        <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
          <div style={{ flex: 1 }}>
            <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "var(--text-highlight-color)", marginBottom: "0.3rem" }}>
              分类
            </label>
            <select
              name="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{
                width: "100%", border: "1px solid var(--light-grey)", borderRadius: "8px",
                padding: "0.6rem 0.8rem", fontSize: "0.9rem", background: "var(--card-bg)",
                color: "var(--font-color)",
              }}
            >
              <option value="">无分类</option>
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "var(--text-highlight-color)", marginBottom: "0.3rem" }}>
              或新建分类
            </label>
            <input
              type="text"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              style={{
                width: "100%", border: "1px solid var(--light-grey)", borderRadius: "8px",
                padding: "0.6rem 0.8rem", fontSize: "0.9rem", background: "var(--card-bg)",
                color: "var(--font-color)",
              }}
              placeholder="输入新分类名"
            />
          </div>
        </div>

        {/* 标签 */}
        <div style={{ marginBottom: "1rem" }}>
          <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "var(--text-highlight-color)", marginBottom: "0.3rem" }}>
            标签
          </label>
          <input
            name="tags"
            type="text"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            style={{
              width: "100%", border: "1px solid var(--light-grey)", borderRadius: "8px",
              padding: "0.6rem 0.8rem", fontSize: "0.9rem", background: "var(--card-bg)",
              color: "var(--font-color)",
            }}
            placeholder="用逗号分隔，如：JavaScript, React, 教程"
          />
        </div>

        {/* Markdown 编辑 + 预览 并排 */}
        <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem", minHeight: "400px" }}>
          <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
            <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "var(--text-highlight-color)", marginBottom: "0.3rem" }}>
              内容 (Markdown)
            </label>
            <ImageUploader
              onImageUploaded={(md) => {
                setContent((prev) => prev + "\n" + md + "\n");
              }}
            />
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              name="content"
              required
              style={{
                flex: 1, width: "100%", border: "1px solid var(--light-grey)", borderRadius: "8px",
                padding: "0.8rem", fontSize: "0.85rem", fontFamily: "'Fira Code', Consolas, monospace",
                background: "var(--card-bg)", color: "var(--font-color)", resize: "vertical",
                minHeight: "350px",
              }}
              placeholder="写 Markdown 内容..."
            />
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "var(--text-highlight-color)", marginBottom: "0.3rem" }}>
              预览
            </label>
            <div
              id="article-container"
              style={{
                border: "1px solid var(--light-grey)", borderRadius: "8px",
                padding: "1rem", background: "var(--card-bg)",
                minHeight: "350px", maxHeight: "600px", overflowY: "auto",
              }}
            >
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {content || "*输入内容后可预览...*"}
              </ReactMarkdown>
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={pending}
          className="butterfly-btn"
          style={{ fontSize: "0.95rem", padding: "0.6rem 2rem" }}
        >
          {pending ? "保存中..." : submitLabel}
        </button>
      </form>
    </div>
  );
}
