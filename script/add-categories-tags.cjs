/**
 * 为所有站点文章补充 category 与 tag frontmatter
 * 按知识领域划分 8 个大类，标签从分类与文件名派生
 */
const fs = require('fs');
const path = require('path');

const SKIP_DIRS = new Set([
  '.git', 'node_modules', '.vuepress', '.obsidian', 'dist', 'script',
  'Xmind', 'ebook', 'diagram', 'code-source', '.temp-final', '.cache-final', 'dist-final',
]);

// 分类映射：文件名（相对路径） -> { category, tags }
const RULES = [
  // 编程语言
  { cat: '编程语言', files: ['Java.md','Java实用开发.md','JVM.md','python.md','Groovy.md','Kotlin.md','Lua.md','TypeScript.md','Front-end.md','并发编程.md','数据结构与算法.md'] },
  // 框架与中间件
  { cat: '框架与中间件', files: ['Spring.md','Mybatis.md','Quarkus.md','GraphQL.md','Redis.md','RocketMQ.md','MongoDB.md','MySQL.md','SQLite.md','PostgreSQL.md'] },
  // 计算机基础
  { cat: '计算机基础', files: ['操作系统.md','计算机组成原理.md','计算机网络.md','设计模式.md','软件工程.md','数据库系统.md','软件测试及其自动化.md','信息&网络安全.md'] },
  // 云原生与运维
  { cat: '云原生与运维', files: ['Docker.md','Kubernetes.md','DevOps.md','Nginx.md','Linux.md','Windows.md','云计算.md','IT信息化运维.md','BuildTools.md','Git.md','IDE.md'] },
  // AI 与数据
  { cat: 'AI与数据', files: ['AI.md','AI大模型.md','机器学习.md','深度学习.md','大数据技术.md','数据分析.md','ComfyUI.md','AI实践/*.md'] },
  // 架构与设计
  { cat: '架构与设计', files: ['系统架构设计/*.md','分布式&微服务技术.md','业务场景设计/*.md','嵌入式.md','IoT.md','AutoCAD.md'] },
  // 职业发展
  { cat: '职业发展', files: ['interview/*.md','发展规划.md','方法论.md','知识产权&法律法规.md','个人建站.md','Favorite List.md'] },
  // 项目与实践
  { cat: '项目与实践', files: ['项目Idea文档/*.md','问题踩坑记录/*.md'] },
];

// 特殊标签映射（覆盖默认）
const TAG_OVERRIDES = {
  'Java.md': ['Java', '后端', '基础'],
  'AI大模型.md': ['AI', '大模型', 'LLM'],
  '机器学习.md': ['AI', '机器学习', '数学基础'],
  '深度学习.md': ['AI', '深度学习', '神经网络'],
  '个人建站.md': ['建站', 'VuePress', 'GitHub Pages'],
  'DevOps.md': ['DevOps', 'CI/CD', '运维'],
  'Docker.md': ['Docker', '容器', '云原生'],
  'Kubernetes.md': ['Kubernetes', 'K8s', '云原生'],
};

function matchRule(rel) {
  for (const r of RULES) {
    for (const f of r.files) {
      if (f.includes('*')) {
        const prefix = f.replace('*.md', '');
        if (rel.startsWith(prefix) && rel.endsWith('.md')) return r.cat;
      } else if (rel === f) return r.cat;
    }
  }
  return null;
}

function addToFrontmatter(content, category, tags) {
  // 找 frontmatter 结束位置
  if (!/^---\r?\n/.test(content)) return null;
  const lines = content.split('\n');
  let end = -1;
  for (let i = 1; i < lines.length; i++) {
    if (/^---\r?$/.test(lines[i])) { end = i; break; }
  }
  if (end < 0) return null;

  const fm = lines.slice(1, end).map(l => l.replace(/\r$/, ''));
  // 已有 category 则跳过
  if (fm.some(l => /^category:/.test(l))) return null;

  const safe = s => /[:#\[\]{}&*!|>'"%@`]/.test(s) ? `"${s}"` : s;
  const insert = [
    `category:`,
    `  - ${safe(category)}`,
    `tag:`,
    ...tags.map(t => `  - ${safe(t)}`),
  ];

  lines.splice(end, 0, ...insert);
  return lines.join('\n');
}

let changed = 0, skipped = 0;

function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (!SKIP_DIRS.has(e.name) && !e.name.startsWith('.temp') && !e.name.startsWith('.cache') && !e.name.startsWith('dist')) walk(full);
      continue;
    }
    if (!e.name.endsWith('.md') || full.includes('.assets')) continue;
    const rel = path.relative('.', full).replace(/\\/g, '/');
    // 跳过首页、README、About
    if (['index.md', 'README.md', 'About.md', 'interview/README.md', '业务场景设计/README.md'].includes(rel)) continue;

    const cat = matchRule(rel);
    if (!cat) { skipped++; console.log(`  未分类: ${rel}`); continue; }

    const base = path.basename(rel, '.md');
    const tags = TAG_OVERRIDES[rel] || [cat.replace('与', ''), base];

    const content = fs.readFileSync(full, 'utf8');
    const out = addToFrontmatter(content, cat, [...new Set(tags)]);
    if (out) {
      if (!process.env.DRY_RUN) fs.writeFileSync(full, out, 'utf8');
      changed++;
    } else {
      skipped++;
    }
  }
}
walk(process.cwd());
console.log(`\n完成：添加分类标签 ${changed} 个文件，跳过 ${skipped} 个`);
