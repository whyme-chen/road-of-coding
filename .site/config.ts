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
  public: "./.site/public",

  // 主题配置
  theme: hopeTheme({
    hostname: "https://whymechen.cn",
    author: "Whymechen",
    hotReload: true,
    // 禁用页面信息
    // pageInfo: false,

    // 导航栏配置
    navbar: [
      { text: "首页", link: "/Home.md", icon: "home" },
      { text: "人工智能", link: "/posts/AI/", icon: "" },
      { text: "后端开发", link: "/posts/backend/", icon: "" },
      { text: "前端开发", link: "/posts/frontend/", icon: "" },
      { text: "关于", link: "/About/", icon: "" },
    ],

    // 侧边栏配置
    // sidebar: {
    //   "/posts/": [
    //     {
    //       text: "AI 大模型",
    //       prefix: "/posts/AI大模型/",
    //       children: ["AI大模型"],
    //     },
    //     {
    //       text: "前端开发",
    //       prefix: "/posts/frontend/",
    //       children: [],
    //     },
    //     {
    //       text: "后端开发",
    //       prefix: "/posts/backend/",
    //       children: [],
    //     },
    //     {
    //       text: "工程化",
    //       prefix: "/posts/engineering/",
    //       children: [],
    //     },
    //   ],
    // },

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
      sidebarDisplay: "always",
    },

    // 页脚
    footer: "感谢你的访问,欢迎订阅与分享!<br/>© 2026 Whymechen. All rights reserved.",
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
          "Catalog",
        ]
      },
    },
  }),
});