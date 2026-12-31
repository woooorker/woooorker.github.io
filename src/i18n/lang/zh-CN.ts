import type { UIStrings } from "../types";

export default {
  nav: {
    home: "首页",
    posts: "文章",
    tags: "标签",
    about: "关于",
    archives: "归档",
    search: "搜索",
  },
  post: {
    publishedAt: "发布于",
    updatedAt: "更新于",
    sharePostIntro: "分享这篇文章：",
    sharePostOn: "分享到 {{platform}}",
    sharePostViaEmail: "通过邮件分享",
    tagLabel: "标签",
    backToTop: "返回顶部",
    tableOfContents: "目录",
    goBack: "返回",
    editPage: "编辑页面",
    previousPost: "上一篇",
    nextPost: "下一篇",
  },
  pagination: {
    prev: "上一页",
    next: "下一页",
    page: "第",
  },
  home: {
    socialLinks: "社交链接",
    featured: "精选文章",
    recentPosts: "最近发布",
    allPosts: "全部文章",
  },
  footer: {
    copyright: "版权所有",
    allRightsReserved: "保留所有权利。",
  },
  pages: {
    tagTitle: "标签",
    tagDesc: "包含标签的文章：",

    tagsTitle: "标签索引",
    tagsDesc: "博客中所有文章使用的标签。",

    postsTitle: "全部文章",
    postsDesc: "所有已发布的技术笔记与文章。",

    archivesTitle: "文章归档",
    archivesDesc: "按时间顺序归档的全部文章。",

    searchTitle: "全文搜索",
    searchDesc: "搜索文章标题、正文或关键词……",
  },
  a11y: {
    skipToContent: "跳转到正文",
    skipTableOfContents: "跳过目录",
    openMenu: "打开菜单",
    closeMenu: "关闭菜单",
    toggleTheme: "切换深浅色主题",
    searchPlaceholder: "搜索文章……",
    noResults: "未找到相关结果",
    goToPreviousPage: "上一页",
    goToNextPage: "下一页",
  },
  notFound: {
    title: "404 页面未找到",
    message: "抱歉，你访问的页面不存在或已被移动",
    goHome: "返回首页",
  },
} satisfies UIStrings;
