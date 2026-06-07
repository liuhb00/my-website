import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const article = await prisma.article.findUnique({
    where: { id },
    include: { author: { select: { name: true } } },
  });
  if (!article) return Response.json({ error: "Not found" }, { status: 404 });
  return Response.json(article);
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return Response.json({ error: "没有权限" }, { status: 403 });
  }

  const { id } = await params;
  const { title, content, excerpt, published } = await req.json();

  const article = await prisma.article.update({
    where: { id },
    data: { title, content, excerpt, published },
  });

  return Response.json(article);
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return Response.json({ error: "没有权限" }, { status: 403 });
  }

  const { id } = await params;
  await prisma.article.delete({ where: { id } });
  return Response.json({ success: true });
}
