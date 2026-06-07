import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { NextRequest } from "next/server";

export async function GET() {
  const resources = await prisma.resource.findMany({
    include: { author: { select: { name: true } } },
    orderBy: { createdAt: "desc" },
  });
  return Response.json(resources);
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return Response.json({ error: "没有权限" }, { status: 403 });
  }

  const { title, description, url, type } = await req.json();

  const resource = await prisma.resource.create({
    data: {
      title,
      description,
      url,
      type,
      authorId: session.userId,
    },
  });

  return Response.json(resource);
}
