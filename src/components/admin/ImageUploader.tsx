"use client";

import { useState, useRef, useCallback } from "react";

export function ImageUploader({
  onImageUploaded,
}: {
  onImageUploaded: (markdown: string) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [message, setMessage] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const uploadFile = useCallback(
    async (file: File) => {
      if (!file.type.startsWith("image/")) {
        setMessage("只支持图片文件");
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        setMessage("图片不能超过 10MB");
        return;
      }

      setUploading(true);
      setMessage("");

      const formData = new FormData();
      formData.append("file", file);

      try {
        const res = await fetch("/api/upload", { method: "POST", body: formData });
        const data = await res.json();
        if (data.url) {
          const md = `![${file.name}](${data.url})`;
          onImageUploaded(md);
          setMessage("上传成功 ✓");
        } else {
          setMessage(data.error || "上传失败");
        }
      } catch {
        setMessage("上传失败，请重试");
      }

      setUploading(false);
    },
    [onImageUploaded]
  );

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) uploadFile(file);
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) uploadFile(file);
  }

  return (
    <div>
      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        style={{
          border: `2px dashed ${dragOver ? "#49b1f5" : "var(--light-grey)"}`,
          borderRadius: "8px",
          padding: "1.5rem",
          textAlign: "center",
          cursor: "pointer",
          transition: "all 0.3s",
          background: dragOver ? "rgba(73,177,245,0.05)" : "transparent",
        }}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={handleChange}
          style={{ display: "none" }}
        />
        {uploading ? (
          <div style={{ color: "#49b1f5" }}>
            <i className="fas fa-spinner fa-spin" /> 上传中...
          </div>
        ) : (
          <div style={{ color: "var(--card-meta)", fontSize: "0.85rem" }}>
            <div style={{ fontSize: "1.5rem", marginBottom: "0.3rem" }}>🖼️</div>
            拖拽图片到这里，或点击上传
            <div style={{ fontSize: "0.75rem", marginTop: "0.3rem" }}>
              支持 JPG、PNG、GIF，最大 10MB
            </div>
          </div>
        )}
      </div>
      {message && (
        <div
          style={{
            marginTop: "0.5rem",
            fontSize: "0.8rem",
            color: message.includes("成功") ? "#22c55e" : "#ef4444",
          }}
        >
          {message}
        </div>
      )}
    </div>
  );
}
