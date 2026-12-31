---
author: "woooorker"
pubDatetime: 2026-12-31T10:00:00+08:00
title: "博客第三次进化：从 Hexo 到 Astro + AstroPaper，极简排版与自动化部署"
featured: true
draft: false
tags:
  - "工程实践"
  - "Astro"
  - "AstroPaper"
  - "博客"
description: "记录本次把博客从 Hexo（及中间过渡的 Hugo）重构为 Astro + AstroPaper 的过程，以及以后如何用纯 Markdown 快速发布文章。"
---

在体验了卡片式的 Hugo Stack 之后，我最终把博客定格在了 **Astro + AstroPaper**——极简的排版、等宽字体点缀、几乎零多余 JavaScript 的加载速度，以及原生支持的中文语言包和 Pagefind 离线全文搜索。

## 为什么是 Astro + AstroPaper

- **极简文字流**：首页分为“精选文章”和“最近发布”，没有花哨的装饰，把注意力留给文字本身。
- **现代 Astro 架构**：默认静态输出，按需加载脚本；支持 Markdown / MDX、Shiki 代码高亮、公式和代码块增强。
- **原生 i18n 语言包**：通过主题自带的 `src/i18n/lang/` 语言文件即可中文化全部界面，且 URL 保持干净的前缀省略形式。
- **内置 Pagefind 离线搜索**：搜索索引在构建时生成，托管在纯静态 GitHub Pages 上也能毫秒级全文检索。
- **统一社交分享图**：内置默认 OG 社交分享封面，链接分享更美观稳定。

## 目录结构

~~~text
blog/
├── astro-paper.config.ts      # 站点标题、描述、社交链接、功能开关
├── astro.config.ts            # Astro 与 i18n 语言、字体配置
├── src/
│   ├── content/
│   │   ├── posts/             # 博客文章（.md 文件名即文章 slug）
│   │   └── pages/about.md     # “关于”页面
│   ├── i18n/lang/zh-CN.ts     # 中文界面文案
│   └── pages/                 # 页面路由
├── public/                    # 静态资源（如 favicon、默认 OG 图）
└── .github/workflows/deploy.yml  # GitHub Actions 自动部署
~~~

## 以后如何添加一篇文章

只需在 `src/content/posts/` 目录下新建一个英文 `.md` 文件，例如 `my-new-post.md`，文件顶部写上以下 Front Matter：

~~~markdown
---
author: "woooorker"
pubDatetime: 2026-12-31T12:00:00+08:00
title: "我的新文章标题"
featured: false
draft: false
tags:
  - "Python"
  - "效率工具"
description: "这里写一两句摘要，会显示在文章列表和搜索结果里。"
---

正文从这里开始，支持标准 Markdown、代码块、表格和数学公式。
~~~

- 文件里的 `featured: true` 会把文章放进首页的“精选文章”区；设为 `false` 则出现在“最近发布”。
- 文件名（不含 `.md`）就是文章的 URL 标识，例如 `my-new-post.md` 对应 `/posts/my-new-post`。

## 部署与本地开发

仓库托管在 GitHub 的 `master` 分支，GitHub Pages 使用 **GitHub Actions** 作为发布源。每次推送到 `master`，云端会自动执行 `pnpm install` 和 `pnpm run build`，并发布 `dist` 目录。

本地开发（需 Node.js ≥ 22.23.4 与 pnpm 11）：

~~~bash
pnpm install
pnpm run dev      # 本地开发预览，支持热更新
pnpm run build    # 类型检查 + 生产构建 + 生成 Pagefind 搜索索引
~~~

## 旧链接兼容

2022 年 Hexo 时期的文章链接（如 `/2022/04/20/使用Anaconda配置环境/`）通过静态跳转页保留，老链接打开后会自动进入新排版的文章页面，不会 404。
