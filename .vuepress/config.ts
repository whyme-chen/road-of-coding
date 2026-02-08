import { defineUserConfig } from "vuepress";
import { hopeTheme } from 'vuepress-theme-hope';

export default defineUserConfig({
  // 站点基础配置
  title: "Whymechen的编码之路",
  description: "专注编程学习，记录从入门到实战的技术笔记与最佳实践",
  lang: "zh-CN",
  head: [
    ['meta', { name: 'keywords', content: '编程,技术笔记,AI,前端,后端' }],
    ['meta', { name: 'author', content: 'Whymechen' }],
    ['link', { rel: 'icon', href: '/favicon.ico' }],
  ],
  public: "./.vuepress/public",

  // 页面匹配模式 - 用于排除不需要打包部署的目录或文件
  // 默认模式: ['**/*.md', '!.vuepress', '!node_modules']
  // 使用 ! 前缀排除特定目录或文件
  pagePatterns: [
    '**/*.md',
    '!.vuepress',
    '!node_modules',
    // === 以下是自定义排除项，可根据需要添加 ===
    '!script/**',        // 排除 script 目录
    '!.vuepress/**',         // 排除 .vuepress 配置目录
    '!.obsidian/**',     // 排除 Obsidian 配置目录
    '!.git/**',          // 排除 Git 目录
    '!Xmind/**',         // 排除 Xmind 目录
    '!ebook/**',         // 排除电子书目录
    '!diagram/**',       // 排除图表目录
    // '!草稿/**',       // 示例：排除草稿目录
    // '!TODO.md',       // 示例：排除特定文件
    '!code-source/**',   // 排除代码源码目录
  ],

  // 主题配置
  theme: hopeTheme({
    hostname: "https://whymechen.cn",
    author: "Whymechen",
    hotReload: true,
    // 禁用页面信息
    // pageInfo: false,

    lastUpdated: false,
    contributors: false,

    // 导航栏配置
    navbar: [
      { text: "首页", link: "/Home.md", icon: "home" },
      { text: "人工智能", link: "/category/AI/", icon: "" },
      { text: "后端开发", link: "/category/后端开发/", icon: "" },
      { text: "前端开发", link: "/category/前端开发/", icon: "" },
      { text: "关于", link: "/About/", icon: "" },
    ],

    // 侧边栏配置
    // 侧边栏配置
    sidebar: false,

    // 博客风格增强
    blog: {
      name: "Whymechen",
      avatar: "/avatar.png", // 需要在 public 目录放置头像
      description: "记录编程知识与实践经验",
      intro: "/about/",
      roundAvatar: true,
      medias: {
        GitHub: "https://github.com/whyme-chen",
        Email: "mailto:wenjian-chen@foxmail.com",
        BiliBili: "https://space.bilibili.com/453959679",
      },
      // sidebarDisplay: "always",
    },


    // 页脚
    // footer: "感谢你的访问,欢迎订阅与分享!<br/>© 2026 Whymechen. All rights reserved.",
    displayFooter: true,
    copyright: false,

    // 其他配置
    darkmode: "auto",
    plugins: {
      blog: true,
      // comment: {
      //   provider: "Giscus",
      //   repo: "whyme-chen/blog",
      //   repoId: "",
      //   category: "Announcements",
      //   categoryId: "",
      // },
      copyCode: {},
      copyright: {
        author: "Mister Hope",
        license: "MIT",
      },
      components: {
        components: [
        ]
      },
    },
  }),
});