"use client";

import { logout } from "@/actions/auth";

export function LogoutButton() {
  return (
    <form action={logout}>
      <button
        type="submit"
        className="text-gray-500 hover:text-red-600 transition-colors cursor-pointer"
      >
        退出
      </button>
    </form>
  );
}
