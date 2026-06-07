import { MDEditor } from "@/components/admin/MDEditor";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { slugify } from "@/lib/utils";

export const metadata = { title: "新建文章" };

export default async function NewArticle() {
  const session = await getSession();
  if (!session) redirect("/auth/login");

  const categories = await prisma.category.findMany({ orderBy: { name: "asc" } });

  async function createArticle(formData: FormData) {
    "use server";

    const { getSession } = await import("@/lib/auth");
    const sess = await getSession();
    if (!sess) redirect("/auth/login");

    const title = formData.get("title") as string;
    const content = formData.get("content") as string;
    const excerpt = formData.get("excerpt") as string;
    const tags = formData.get("tags") as string;
    const categorySlug = formData.get("category") as string;

    let slug = slugify(title);
    const existing = await prisma.article.findUnique({ where: { slug } });
    if (existing) slug = `${slug}-${Date.now().toString(36)}`;

    const data: Record<string, unknown> = {
      title, slug, content,
      excerpt: excerpt || null,
      tags: tags || "",
      published: true,
      authorId: sess.userId,
    };

    if (categorySlug) {
      let category = await prisma.category.findUnique({ where: { slug: categorySlug } });
      if (!category) {
        category = await prisma.category.create({
          data: { name: categorySlug, slug: categorySlug },
        });
      }
      data.categoryId = category.id;
    }

    const article = await prisma.article.create({ data: data as never });
    redirect(`/articles/${article.slug}`);
  }

  return (
    <div>
      <div style={{ marginBottom: "1.5rem" }}>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--text-highlight-color)", marginBottom: "0.2rem" }}>
          新建文章
        </h1>
        <p style={{ fontSize: "0.85rem", color: "var(--card-meta)" }}>用 Markdown 书写内容，右侧实时预览</p>
      </div>
      <MDEditor onSave={createArticle} submitLabel="发布文章" categories={categories.map((c) => c.name)} />
    </div>
  );
}
