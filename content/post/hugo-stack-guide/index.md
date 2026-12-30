---
title: "博客重构记：从 Hexo 到 Hugo + Stack，基于 GitHub Actions 自动部署"
date: 2026-12-30T18:00:00+08:00
slug: "hugo-stack-guide"
image: "cover.jpg"
draft: false
description: "为什么把博客从 Hexo 迁移到 Hugo + Stack：更轻量的环境、毫秒级构建、卡片式阅读体验，以及以后如何只用一个 Markdown 文件发文章。"
categories: ["工程实践"]
tags: ["Hugo", "Stack", "GitHub Pages", "博客"]
---

博客最早在 2022 年使用 Hexo 搭建。这次我对比了 Astro + AstroPaper、Hugo + PaperMod、Jekyll + Chirpy 和 **Hugo + Stack** 后，最终选择了 Hugo + Stack 对整站进行重构。

## 为什么用 Hugo 替代 Hexo

- **零 Node 依赖**：Hexo 需要维护 npm 依赖和插件版本，时间久了容易遇到依赖冲突；Hugo 只有一个独立的可执行文件，开箱即用。
- **极致构建速度**：全站几十个页面、16 张处理图片，本地完整构建耗时不到 **1 秒**。
- **主题 Stack 设计现代**：左侧个人名片与导航、中间封面文章卡片、右侧搜索/归档/分类/标签组件，支持暗色模式与离线全文搜索。
- **纯 Markdown 写作**：每篇文章就是一个独立的文件夹和 `index.md`，插图、封面直接放在同一目录下，不需要再改 HTML 或 JavaScript。

> 重构前的单文件博客与 Hexo 旧版本均已通过 Git 标签 `backup-before-hugo` 备份，随时可以找回。

## 目录结构一览

~~~text
blog/
├── config/_default/          # Hugo 与 Stack 的配置（站点、菜单、参数）
├── content/
│   ├── post/                 # 博客文章目录（每篇文章一个子文件夹）
│   └── page/                 # 关于我、归档、搜索等特殊页面
├── assets/
│   ├── img/avatar.png        # 侧栏头像
│   └── scss/custom.scss      # 自定义颜色与字体样式
├── themes/stack              # Stack 主题（Git submodule 固定版本）
└── .github/workflows/deploy.yml  # GitHub Actions 自动部署脚本
~~~

## 以后如何写一篇新文章

只需要在 `content/post/` 下新建一个英文目录（如 `my-new-post`），在里面创建 `index.md`：

~~~markdown
---
title: "我的新文章标题"
date: 2026-12-31T10:00:00+08:00
slug: "hugo-stack-guide"
draft: false
description: "一句话摘要，会显示在首页卡片上。"
categories: ["环境配置"]
tags: ["Python", "效率"]
# 如需封面，把 cover.jpg 放到同一目录，并加上：
# image: "cover.jpg"
---

这里是正文，支持标准 Markdown 表格、代码块、引用和公式等语法。
~~~

写好后把文件推送到 GitHub 的 `master` 分支，GitHub Actions 会自动完成 Hugo 构建并发布到 `https://woooorker.github.io/`，全程无需手动上传编译产物。

## 本地实时预览（可选）

如果本地安装了 Hugo Extended（版本 0.171.2）和 Dart Sass，进入仓库目录运行：

~~~bash
git submodule update --init --recursive
hugo server -D --port 1313
~~~

浏览器打开 `http://localhost:1313` 即可实时预览，修改 Markdown 保存后页面会自动刷新。

## 旧链接如何做到不 404

Hexo 原来的默认文章路径是 `/2022/04/20/...` 格式。Hugo 默认链接规则是 `/p/文章名/`，为了兼容以前分享出去的旧链接，我在文章头部直接指定了 `url` 字段：

~~~yaml
url: "/2022/04/20/使用Anaconda配置环境/"
~~~

这样即使仓库里的旧 Hexo 文件夹已经彻底清理，老链接依然会由 Hugo 生成对应的静态页面，并用全新的 Stack 皮肤展示。
