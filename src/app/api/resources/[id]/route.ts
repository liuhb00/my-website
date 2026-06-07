import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return Response.json({ error: "没有权限" }, { status: 403 });
  }

  const { id } = await params;
  await prisma.resource.delete({ where: { id } });
  return Response.json({ success: true });
}
