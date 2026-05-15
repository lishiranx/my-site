---
title: "Next.js App Router 入门指南"
date: "2026-05-12"
excerpt: "了解 Next.js App Router 的核心概念：文件路由、布局、服务端组件和客户端组件。"
---

## 文件即路由

Next.js App Router 的核心思想是**文件系统路由**：

```
app/
  page.tsx        → /
  blog/
    page.tsx      → /blog
    [slug]/
      page.tsx    → /blog/hello-world
```

每个 `page.tsx` 就是一个页面，`layout.tsx` 是共享布局。

## 服务端组件 vs 客户端组件

默认情况下，App Router 中的组件都是**服务端组件**：

- 在服务器上运行，可以直接读取文件系统、调用数据库
- 不会被发送到客户端，包体积更小

需要交互（事件、状态、Effect）时，加 `'use client'` 指令。

## 数据获取

服务端组件可以直接 `async/await`：

```tsx
export default async function BlogPage() {
  const posts = getAllPosts(); // 直接读取文件系统
  return <ul>{posts.map(p => <li key={p.slug}>{p.title}</li>)}</ul>;
}
```

不需要 `useEffect` 或 `getServerSideProps`。
