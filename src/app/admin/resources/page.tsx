import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { formatDate } from "@/lib/utils";
import { DeleteResourceButton } from "./DeleteResourceButton";

export const metadata = { title: "资源管理" };

export default async function AdminResources() {
  const resources = await prisma.resource.findMany({
    include: { author: { select: { name: true } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">资源管理</h1>
          <p className="text-sm text-gray-500">管理所有资源</p>
        </div>
        <Link
          href="/admin/resources/new"
          className="btn-primary text-white px-5 py-2.5 rounded-xl font-medium text-sm"
        >
          + 添加资源
        </Link>
      </div>

      {resources.length > 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left px-6 py-4 font-semibold text-gray-500 text-xs uppercase tracking-wider">
                  标题
                </th>
                <th className="text-left px-6 py-4 font-semibold text-gray-500 text-xs uppercase tracking-wider">
                  类型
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
              {resources.map((r) => (
                <tr key={r.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-semibold text-gray-900">{r.title}</p>
                    {r.description && (
                      <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">
                        {r.description}
                      </p>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex text-xs font-medium bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full">
                      {r.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-500 hidden sm:table-cell">
                    {formatDate(r.createdAt)}
                  </td>
                  <td className="px-6 py-4">
                    <DeleteResourceButton resourceId={r.id} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
          <div className="text-5xl mb-4">📦</div>
          <p className="text-gray-400">还没有资源，添加第一个吧</p>
        </div>
      )}
    </div>
  );
}
