import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-24 sm:py-32">
      <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
        你好，我是...
      </h1>
      <p className="text-xl text-gray-500 leading-relaxed mb-4 max-w-lg">
        一个热爱技术的开发者，在这里记录学习和思考的过程。
      </p>
      <p className="text-gray-500 leading-relaxed mb-8 max-w-lg">
        目前专注于 Web 开发，熟悉前后端技术。正在探索如何做出好用的 C 端产品。
      </p>

      <div className="flex gap-3 flex-wrap">
        <Link
          href="/blog"
          className="inline-flex px-5 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors"
        >
          阅读博客
        </Link>
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex px-5 py-2.5 border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
        >
          GitHub
        </a>
      </div>
    </div>
  );
}
