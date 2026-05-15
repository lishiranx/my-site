import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export const metadata = {
  title: "博客",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="max-w-3xl mx-auto px-6 py-16 sm:py-24">
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">
        博客
      </h1>
      <p className="text-gray-500 mb-10">
        记录技术学习与思考。
      </p>

      {posts.length === 0 ? (
        <p className="text-gray-400">暂无文章。</p>
      ) : (
        <div className="flex flex-col gap-8">
          {posts.map((post) => (
            <article key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="group block">
                <h2 className="text-xl font-semibold group-hover:text-blue-600 transition-colors mb-1">
                  {post.title}
                </h2>
                <time className="text-sm text-gray-400">{post.date}</time>
                {post.excerpt && (
                  <p className="text-gray-500 mt-2 leading-relaxed">
                    {post.excerpt}
                  </p>
                )}
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
