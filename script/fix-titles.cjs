/**
 * 把刚补充的 frontmatter title 统一改成文件名（更准确、更有辨识度）
 * 只改由 add-frontmatter.cjs 生成的文件（frontmatter 只有 title 一行）
 */
const fs = require('fs');
const path = require('path');

const SKIP_DIRS = new Set([
  '.git', 'node_modules', '.vuepress', '.obsidian', '.cache', '.temp', 'dist',
  'script', 'Xmind', 'ebook', 'diagram', 'code-source', '.assets',
]);
const SKIP_FILES = new Set(['README.md', 'index.md', 'About.md']);

let changed = 0;

function processFile(file) {
  const content = fs.readFileSync(file, 'utf8');
  // 仅处理形如 ---\ntitle: xxx\n--- 的简单 frontmatter
  const m = content.match(/^---\r?\ntitle:\s*(.+)\r?\n---\r?\n\r?\n/);
  if (!m) return; // 复杂 frontmatter 不动（site 分支的丰富配置）

  const base = path.basename(file, '.md');
  const safeTitle = /[:#\[\]{}&*!|>'"%@`]/.test(base) || base.startsWith('-')
    ? `"${base.replace(/"/g, '\\"')}"`
    : base;

  const out = content.replace(
    /^---\r?\ntitle:\s*.+\r?\n---/,
    `---\ntitle: ${safeTitle}\n---`
  );
  if (out !== content) {
    fs.writeFileSync(file, out, 'utf8');
    changed++;
  }
}

function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (!SKIP_DIRS.has(e.name)) walk(full);
    } else if (e.name.endsWith('.md') && !SKIP_FILES.has(e.name) && !full.includes('.assets')) {
      processFile(full);
    }
  }
}
walk(process.cwd());
console.log(`完成：统一 title 为文件名，修改 ${changed} 个文件`);
