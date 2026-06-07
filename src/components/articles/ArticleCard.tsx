import Link from "next/link";
import { formatDate } from "@/lib/utils";
import type { Article, User } from "@prisma/client";

type ArticleWithAuthor = Article & { author: Pick<User, "name"> };

export function ArticleCard({ article }: { article: ArticleWithAuthor }) {
  return (
    <article className="bg-white rounded-lg shadow-sm border p-5 hover:shadow-md transition-shadow">
      <Link href={`/articles/${article.slug}`}>
        <h2 className="text-lg font-semibold text-gray-900 mb-1 hover:text-blue-600 transition-colors">
          {article.title}
        </h2>
      </Link>
      {article.excerpt && (
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{article.excerpt}</p>
      )}
      <div className="flex items-center gap-2 text-xs text-gray-400">
        <span>{article.author.name}</span>
        <span>·</span>
        <time>{formatDate(article.createdAt)}</time>
      </div>
    </article>
  );
}
