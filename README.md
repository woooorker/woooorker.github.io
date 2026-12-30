# woooorker · 技术笔记（Hugo + Stack）

在线博客：**https://woooorker.github.io/**

本仓库使用 **Hugo（v0.171.2）+ Stack 主题（v4.0.4）** 构建，替代了早期的 Hexo 博客，通过 **GitHub Actions** 自动部署到 GitHub Pages。

## 日常发文

1. 在 `content/post/` 下新建一个英文目录，如 `content/post/my-new-post/`。
2. 新建 `index.md`，头部填写 Front Matter（参考现有文章），正文使用 Markdown 编写。
3. 封面图命名为 `cover.jpg` 放在同一目录，并在 Front Matter 中写 `image: "cover.jpg"`。
4. 提交并推送到 `master` 分支，GitHub Actions 会自动构建并上线。

## 本地开发

需要 Hugo Extended `0.171.2` 和 Dart Sass `1.108.2`：

```bash
git clone --recurse-submodules https://github.com/woooorker/woooorker.github.io.git
cd woooorker.github.io
hugo server -D
```

## 历史版本备份

重构前的版本已保存在 Git 标签 `backup-before-hugo` 中，可随时查看或恢复。

## 封面图致谢

部分初始封面图来自 Hugo Stack 主题示例站中附带的 Unsplash 摄影作品（Unsplash License）。
