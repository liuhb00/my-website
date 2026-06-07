import { RegisterForm } from "./RegisterForm";
import Link from "next/link";

export const metadata = { title: "注册" };

export default function RegisterPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4" style={{ paddingTop: "4rem" }}>
      <div className="w-full max-w-sm">
        <h1 className="text-2xl font-bold text-center mb-8" style={{ color: "var(--text-highlight-color)" }}>
          注册
        </h1>
        <div className="card-widget p-6">
          <RegisterForm />
        </div>
        <p className="text-center text-sm mt-4" style={{ color: "var(--card-meta)" }}>
          已有账号？
          <Link href="/auth/login" className="font-medium ml-1" style={{ color: "#49b1f5" }}>
            立即登录
          </Link>
        </p>
      </div>
    </div>
  );
}
