"use client";

import { signup } from "@/actions/auth";
import { useActionState } from "react";

export function RegisterForm() {
  const [state, action, pending] = useActionState(signup, undefined);

  return (
    <form action={action} className="space-y-4">
      <div>
        <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--font-color)" }}>
          昵称
        </label>
        <input
          name="name"
          type="text"
          required
          className="w-full border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 transition-all"
          style={{
            borderColor: "var(--light-grey)",
            background: "var(--card-bg)",
            color: "var(--font-color)",
          }}
          placeholder="你的昵称"
        />
      </div>
      <div>
        <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--font-color)" }}>
          邮箱
        </label>
        <input
          name="email"
          type="email"
          required
          className="w-full border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 transition-all"
          style={{
            borderColor: "var(--light-grey)",
            background: "var(--card-bg)",
            color: "var(--font-color)",
          }}
          placeholder="your@email.com"
        />
      </div>
      <div>
        <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--font-color)" }}>
          密码
        </label>
        <input
          name="password"
          type="password"
          required
          minLength={6}
          className="w-full border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 transition-all"
          style={{
            borderColor: "var(--light-grey)",
            background: "var(--card-bg)",
            color: "var(--font-color)",
          }}
          placeholder="至少 6 个字符"
        />
      </div>
      {state?.error && (
        <p className="text-red-500 text-sm bg-red-50 dark:bg-red-900/20 rounded-lg px-3 py-2">
          {state.error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="w-full text-white py-2.5 rounded-lg font-medium text-sm disabled:opacity-60 transition-all cursor-pointer"
        style={{ background: pending ? "#7cc5f7" : "#49b1f5" }}
      >
        {pending ? "注册中..." : "注册"}
      </button>
    </form>
  );
}
