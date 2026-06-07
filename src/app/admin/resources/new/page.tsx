import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { ResourceForm } from "./ResourceForm";

export const metadata = { title: "添加资源" };

export default async function NewResource() {
  const session = await getSession();
  if (!session) redirect("/auth/login");

  async function createResource(formData: FormData) {
    "use server";

    const { getSession } = await import("@/lib/auth");
    const sess = await getSession();
    if (!sess) redirect("/auth/login");

    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const url = formData.get("url") as string;
    const type = formData.get("type") as string;

    await prisma.resource.create({
      data: {
        title,
        description: description || null,
        url,
        type,
        authorId: sess.userId,
      },
    });

    redirect("/admin/resources");
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">添加资源</h1>
      <ResourceForm onSave={createResource} />
    </div>
  );
}
