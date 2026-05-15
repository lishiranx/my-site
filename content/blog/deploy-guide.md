---
title: "个人网站部署全流程"
date: "2026-05-14"
excerpt: "从购买域名到部署上线的完整步骤，Next.js + Vercel 方案。"
---

## 准备工作

1. **GitHub 账号** — 托管代码
2. **Vercel 账号** — 用 GitHub 登录即可
3. **域名** — Namecheap / Namesilo / Cloudflare 都可以，几十块一年

## 部署步骤

### 1. 代码推送到 GitHub

```bash
git init
git add .
git commit -m "first commit"
git remote add origin git@github.com:username/my-site.git
git push -u origin main
```

### 2. Vercel 导入项目

在 Vercel 控制台点击 **New Project**，选择 GitHub 仓库，Vercel 自动识别 Next.js 项目。

### 3. 绑定自定义域名

在 Vercel 项目 Settings → Domains 中添加你的域名，然后去域名提供商后台配置 DNS：

- 添加一条 CNAME 记录指向 `cname.vercel-dns.com`

### 4. 自动部署

之后每次 `git push`，Vercel 会自动重新部署，全程零配置。

## 总结

全套流程下来，本地开发环境搭好之后，部署上线只需要十几分钟。
