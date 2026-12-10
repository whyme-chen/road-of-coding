import { defineUserConfig } from "vuepress";
import { hopeTheme } from 'vuepress-theme-hope';

export default defineUserConfig({
  // 站点基础配置
  title: "Whymechen的编码之路",
  description: "专注编程学习，记录从入门到实战的技术笔记与最佳实践",
  lang: "zh-CN",
  // GitHub Pages 项目站点路径（仓库名）
  base: "/road-of-coding/",
  head: [
    ['meta', { name: 'keywords', content: '编程,技术笔记,AI,前端,后端' }],
    ['meta', { name: 'author', content: 'Whymechen' }],
    ['link', { rel: 'icon', href: '/road-of-coding/favicon.ico' }],
  ],
  public: "./.vuepress/public",

  // 为目录页(catalog)提供标题元信息，避免子条目显示 Unknown
  extendsPage: (page) => {
    page.routeMeta = {
      ...page.routeMeta,
      title: page.title,
    };
  },

  // 将 assets/xxx 这类非标准相对路径按相对路径处理，避免被误判为别名
  markdown: {
    assets: {
      aliasSupport: false,
    },
  },

  // 页面匹配模式 - 用于排除不需要打包部署的目录或文件
  // 默认模式: ['**/*.md', '!.vuepress', '!node_modules']
  // 使用 ! 前缀排除特定目录或文件
  pagePatterns: [
    '**/*.md',
    '!.vuepress',
    '!node_modules',
    // === 排除非站点内容 ===
    '!README.md',        // 排除所有 README.md：根目录的会抢占首页路由，子目录目录页改用 目录.md
    '!script/**',        // 排除 script 目录
    '!.vuepress/**',     // 排除 .vuepress 配置目录
    '!.obsidian/**',     // 排除 Obsidian 配置目录
    '!.git/**',          // 排除 Git 目录
    '!Xmind/**',         // 排除 Xmind 目录
    '!ebook/**',         // 排除电子书目录
    '!diagram/**',       // 排除图表目录
    '!code-source/**',   // 排除代码源码目录
    '!**/*.assets/**',   // 排除图片资源目录
    '!**/dist*/**',      // 排除所有构建产物目录（dist、dist-v2 等）
    '!**/.temp*/**',     // 排除所有临时目录
    '!**/.cache*/**',    // 排除所有缓存目录
  ],

  // 主题配置
  theme: hopeTheme({
    hostname: "https://whyme-chen.github.io/road-of-coding/",
    author: "Whymechen",
    hotReload: true,

    lastUpdated: false,
    contributors: false,

    // 开启文章页右侧章节目录（TOC）
    // 注意：toc 只接受 boolean；标题深度由 headerDepth 控制
    toc: true,
    headerDepth: 6,

    // 导航栏：按知识领域划分，替代原有的"文章/标签"入口
    navbar: [
      { text: "首页", link: "/", icon: "home" },
      {
        text: "技术栈",
        icon: "code",
        children: [
          { text: "编程语言", link: "/category/编程语言/", icon: "code" },
          { text: "框架与中间件", link: "/category/框架与中间件/", icon: "puzzle-piece" },
          { text: "云原生与运维", link: "/category/云原生与运维/", icon: "server" },
        ],
      },
      {
        text: "计算机基础",
        icon: "book-open",
        children: [
          { text: "计算机基础", link: "/category/计算机基础/", icon: "book" },
          { text: "架构与设计", link: "/category/架构与设计/", icon: "drafting-compass" },
        ],
      },
      {
        text: "AI 与数据",
        icon: "brain",
        children: [
          { text: "AI与数据", link: "/category/AI与数据/", icon: "microchip" },
          { text: "项目与实践", link: "/category/项目与实践/", icon: "folder-open" },
        ],
      },
      { text: "职业发展", link: "/category/职业发展/", icon: "briefcase" },
      { text: "关于", link: "/About.html", icon: "info" },
    ],

    // 侧边栏配置
    // 侧边栏配置
    sidebar: false,

    // 博客风格增强
    blog: {
      name: "Whymechen",
      avatar: "/avatar.png", // 主题会自动加 base 前缀
      description: "记录编程知识与实践经验",
      intro: "/About.html",
      roundAvatar: true,
      medias: {
        GitHub: "https://github.com/whyme-chen",
        Email: "mailto:wenjian-chen@foxmail.com",
        BiliBili: "https://space.bilibili.com/453959679",
      },
    },


    // 页脚
    displayFooter: true,

    // 其他配置
    darkmode: "auto",
    plugins: {
      blog: true,
      // 排除部分目录的自动生成目录页（改由手动 目录.md 提供，避免 Unknown 条目）
      autoCatalog: {
        exclude: [/^\/interview\/$/, /^\/业务场景设计\/$/],
      },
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
      // 启用 LaTeX 公式渲染（$$...$$ 与 $...$）
      mdEnhance: {
        katex: true,
      },
      components: {
        components: [
        ]
      },
    },
  }),
});