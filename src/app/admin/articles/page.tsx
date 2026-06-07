import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { formatDate } from "@/lib/utils";
import { DeleteArticleButton } from "./DeleteArticleButton";

export const metadata = { title: "文章管理" };

export default async function AdminArticles() {
  const articles = await prisma.article.findMany({
    include: { author: { select: { name: true } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">文章管理</h1>
          <p className="text-sm text-gray-500">管理所有文章</p>
        </div>
        <Link
          href="/admin/articles/new"
          className="btn-primary text-white px-5 py-2.5 rounded-xl font-medium text-sm"
        >
          + 新建文章
        </Link>
      </div>

      {articles.length > 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left px-6 py-4 font-semibold text-gray-500 text-xs uppercase tracking-wider">
                  标题
                </th>
                <th className="text-left px-6 py-4 font-semibold text-gray-500 text-xs uppercase tracking-wider">
                  状态
                </th>
                <th className="text-left px-6 py-4 font-semibold text-gray-500 text-xs uppercase tracking-wider hidden sm:table-cell">
                  日期
                </th>
                <th className="text-left px-6 py-4 font-semibold text-gray-500 text-xs uppercase tracking-wider">
                  操作
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {articles.map((a) => (
                <tr key={a.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-semibold text-gray-900">{a.title}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{a.author.name}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex text-xs font-medium px-2.5 py-1 rounded-full ${
                        a.published
                          ? "bg-emerald-50 text-emerald-600"
                          : "bg-amber-50 text-amber-600"
                      }`}
                    >
                      {a.published ? "已发布" : "草稿"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-500 hidden sm:table-cell">
                    {formatDate(a.createdAt)}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Link
                        href={`/admin/articles/${a.id}/edit`}
                        className="text-indigo-600 hover:text-indigo-700 font-medium text-xs"
                      >
                        编辑
                      </Link>
                      <DeleteArticleButton articleId={a.id} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
          <div className="text-5xl mb-4">📝</div>
          <p className="text-gray-400">还没有文章，创建第一篇吧</p>
        </div>
      )}
    </div>
  );
}
