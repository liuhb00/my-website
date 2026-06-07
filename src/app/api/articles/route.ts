import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { slugify } from "@/lib/utils";
import { NextRequest } from "next/server";

export async function GET() {
  const articles = await prisma.article.findMany({
    where: { published: true },
    include: { author: { select: { name: true } } },
    orderBy: { createdAt: "desc" },
  });
  return Response.json(articles);
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return Response.json({ error: "没有权限" }, { status: 403 });
  }

  const { title, content, excerpt } = await req.json();

  let slug = slugify(title);
  const existing = await prisma.article.findUnique({ where: { slug } });
  if (existing) {
    slug = `${slug}-${Date.now().toString(36)}`;
  }

  const article = await prisma.article.create({
    data: {
      title,
      slug,
      content,
      excerpt: excerpt || null,
      published: true,
      authorId: session.userId,
    },
  });

  return Response.json(article);
}
