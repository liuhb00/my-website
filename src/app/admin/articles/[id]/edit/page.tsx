import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { notFound, redirect } from "next/navigation";
import { MDEditor } from "@/components/admin/MDEditor";
import { slugify } from "@/lib/utils";

export const metadata = { title: "编辑文章" };

export default async function EditArticle(props: { params: Promise<{ id: string }> }) {
  const { id } = await props.params;
  const session = await getSession();
  if (!session) redirect("/auth/login");

  const article = await prisma.article.findUnique({
    where: { id },
    include: { category: true },
  });
  if (!article) notFound();

  const categories = await prisma.category.findMany({ orderBy: { name: "asc" } });

  async function updateArticle(formData: FormData) {
    "use server";

    const { getSession } = await import("@/lib/auth");
    const sess = await getSession();
    if (!sess) redirect("/auth/login");

    const title = formData.get("title") as string;
    const content = formData.get("content") as string;
    const excerpt = formData.get("excerpt") as string;
    const tags = formData.get("tags") as string;
    const categorySlug = formData.get("category") as string;

    const data: Record<string, unknown> = {
      title, content,
      excerpt: excerpt || null,
      tags: tags || "",
      slug: slugify(title),
    };

    if (categorySlug) {
      let category = await prisma.category.findUnique({ where: { slug: categorySlug } });
      if (!category) {
        category = await prisma.category.create({ data: { name: categorySlug, slug: categorySlug } });
      }
      data.categoryId = category.id;
    } else {
      data.categoryId = null;
    }

    const updated = await prisma.article.update({
      where: { id },
      data: data as never,
    });

    redirect(`/articles/${updated.slug}`);
  }

  return (
    <div>
      <div style={{ marginBottom: "1.5rem" }}>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--text-highlight-color)", marginBottom: "0.2rem" }}>
          编辑文章
        </h1>
        <p style={{ fontSize: "0.85rem", color: "var(--card-meta)" }}>{article.title}</p>
      </div>
      <MDEditor
        initialContent={article.content}
        initialTitle={article.title}
        initialExcerpt={article.excerpt || ""}
        initialTags={article.tags || ""}
        initialCategory={article.category?.name || ""}
        categories={categories.map((c) => c.name)}
        onSave={updateArticle}
        submitLabel="更新文章"
      />
    </div>
  );
}
