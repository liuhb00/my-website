"use server";

import { prisma } from "@/lib/prisma";
import { createSession, deleteSession } from "@/lib/session";
import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";

export async function signup(
  _prevState: { error?: string } | undefined,
  formData: FormData
) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!name || !email || !password) {
    return { error: "请填写所有字段" };
  }

  if (password.length < 6) {
    return { error: "密码至少 6 个字符" };
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return { error: "该邮箱已被注册" };
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  // 管理员邮箱自动获得 ADMIN 角色
  const adminEmail = process.env.ADMIN_EMAIL;
  const role = adminEmail && email === adminEmail ? "ADMIN" : "USER";

  const user = await prisma.user.create({
    data: { name, email, password: hashedPassword, role },
  });

  await createSession(user.id, user.role);
  redirect("/");
}

export async function login(
  _prevState: { error?: string } | undefined,
  formData: FormData
) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password) {
    return { error: "请填写邮箱和密码" };
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return { error: "邮箱或密码错误" };
  }

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) {
    return { error: "邮箱或密码错误" };
  }

  await createSession(user.id, user.role);
  redirect("/");
}

export async function logout() {
  await deleteSession();
  redirect("/");
}

export async function postComment(articleId: string, content: string) {
  const { getSession } = await import("@/lib/session");
  const session = await getSession();
  if (!session) {
    return { error: "请先登录后再评论" };
  }

  if (!content.trim()) {
    return { error: "评论内容不能为空" };
  }

  await prisma.comment.create({
    data: {
      content,
      articleId,
      userId: session.userId,
    },
  });

  return { success: true };
}

export async function deleteComment(commentId: string) {
  const { getSession } = await import("@/lib/session");
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return { error: "没有权限" };
  }

  await prisma.comment.delete({ where: { id: commentId } });
  return { success: true };
}
