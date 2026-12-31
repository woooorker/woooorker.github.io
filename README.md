# woooorker · 技术笔记（Astro + AstroPaper）

在线博客：**https://woooorker.github.io/**

本站基于 **Astro + AstroPaper** 构建，使用 **pnpm 11** 管理依赖，通过 **GitHub Actions** 自动部署到 GitHub Pages。界面已通过主题原生 i18n 配置为简体中文，内置 Pagefind 离线全文搜索。

## 目录结构

- `astro-paper.config.ts`：站点标题、描述、社交链接、搜索/目录等功能开关
- `astro.config.ts`：Astro、i18n（默认 `zh-CN`）与字体配置
- `src/content/posts/*.md`：博客文章（文件名即文章 URL slug）
- `src/content/pages/about.md`：“关于”页面
- `src/i18n/lang/zh-CN.ts`：中文界面文案
- `public/`：静态资源与旧网址兼容跳转页
- `.github/workflows/deploy.yml`：自动构建与发布流水线

## 新增文章

在 `src/content/posts/` 下新建一个英文 `.md` 文件（例如 `my-new-post.md`），顶部写：

```markdown
---
author: "woooorker"
pubDatetime: 2026-12-31T12:00:00+08:00
title: "我的新文章标题"
featured: false
draft: false
tags:
  - "Python"
description: "一句话摘要。"
---

正文内容……
```

然后推送：

```bash
git add -A
git commit -m "Add new post"
git push origin master
```

推送后 GitHub Actions 会自动执行 `pnpm install --frozen-lockfile` 和 `pnpm run build` 并发布 `dist` 目录。

## 本地开发

需要 Node.js ≥ 22.23.4 和 pnpm 11.3.0：

```bash
pnpm install
pnpm run dev
pnpm run build
```

## 历史备份标签

- `backup-before-hugo`：Hexo 静态文件与单文件版首页
- `backup-before-astropaper`：Hugo + Stack 版本
