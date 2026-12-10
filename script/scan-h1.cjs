/**
 * 扫描 Markdown 文件中重复的一级标题（H1）
 * 排除代码块内的 # 注释
 */
const fs = require('fs');
const path = require('path');

const SKIP_DIRS = new Set([
  '.git', 'node_modules', '.vuepress', '.obsidian', 'dist', 'script',
  'Xmind', 'ebook', 'diagram', 'code-source',
]);

const dups = [];

function findH1(content) {
  // 去掉 frontmatter
  let body = content;
  if (/^---\r?\n/.test(content)) {
    const end = content.indexOf('\n---', 3);
    if (end > 0) body = content.slice(end + 4);
  }
  const h1 = [];
  let inFence = false;
  for (const raw of body.split('\n')) {
    const line = raw.replace(/\r$/, '');
    if (/^\s*(```|~~~)/.test(line)) { inFence = !inFence; continue; }
    if (inFence) continue;
    const m = line.match(/^#\s+(.+)$/);
    if (m) h1.push(m[1].trim());
  }
  return h1;
}

function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (!SKIP_DIRS.has(e.name)) walk(full);
    } else if (e.name.endsWith('.md') && !full.includes('.assets')) {
      const h1 = findH1(fs.readFileSync(full, 'utf8'));
      if (h1.length > 1) dups.push([full, h1]);
    }
  }
}
walk(process.cwd());
console.log('重复 H1 文件数:', dups.length);
for (const [p, h] of dups) console.log(`  ${p}: ${JSON.stringify(h)}`);
