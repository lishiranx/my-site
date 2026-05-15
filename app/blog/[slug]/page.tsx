import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug, renderMarkdown } from "@/lib/posts";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "404" };
  return { title: post.title };
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const html = await renderMarkdown(post.content);

  return (
    <div className="max-w-3xl mx-auto px-6 py-16 sm:py-24">
      <Link
        href="/blog"
        className="text-sm text-gray-400 hover:text-gray-600 transition-colors mb-8 inline-block"
      >
        ← 返回博客
      </Link>

      <article>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
          {post.title}
        </h1>
        <time className="text-sm text-gray-400">{post.date}</time>

        <div
          className="prose mt-10"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </article>

      <hr className="mt-16 mb-8 border-gray-100" />

      <Link
        href="/blog"
        className="text-sm text-gray-400 hover:text-gray-600 transition-colors"
      >
        ← 返回博客
      </Link>
    </div>
  );
}
