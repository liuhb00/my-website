import { LoginForm } from "./LoginForm";
import Link from "next/link";

export const metadata = { title: "登录" };

export default function LoginPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4" style={{ paddingTop: "4rem" }}>
      <div className="w-full max-w-sm">
        <h1 className="text-2xl font-bold text-center mb-8" style={{ color: "var(--text-highlight-color)" }}>
          登录
        </h1>
        <div className="card-widget p-6">
          <LoginForm />
        </div>
        <p className="text-center text-sm mt-4" style={{ color: "var(--card-meta)" }}>
          还没有账号？
          <Link href="/auth/register" className="font-medium ml-1" style={{ color: "#49b1f5" }}>
            立即注册
          </Link>
        </p>
      </div>
    </div>
  );
}
