/**
 * 统一标题层级：
 * 每个 Markdown 文档只保留一个一级标题（H1），
 * 其余 H1 降级为 H2，使层级统一为 H1 → H2 → H3。
 *
 * 注意：只处理代码块外的标题；已有 frontmatter 的文档，
 * 第一个 H1 保留（通常是补的文件名标题），后续 H1 全部降级。
 */
const fs = require('fs');
const path = require('path');

const SKIP_DIRS = new Set([
  '.git', 'node_modules', '.vuepress', '.obsidian', 'dist', 'script',
  'Xmind', 'ebook', 'diagram', 'code-source',
]);

let filesChanged = 0;
let headingsChanged = 0;

function processFile(file) {
  const content = fs.readFileSync(file, 'utf8');
  const lines = content.split('\n');
  let h1Seen = 0;
  let inFence = false;
  let changed = 0;

  const out = lines.map((raw) => {
    const line = raw.replace(/\r$/, '');

    // 代码块围栏
    if (/^\s*(```|~~~)/.test(line)) {
      inFence = !inFence;
      return raw;
    }
    if (inFence) return raw;

    // 跳过 frontmatter 区域（以 --- 包裹的开头部分）
    const m = line.match(/^(#{1})\s+(.+)$/);
    if (!m) return raw;

    h1Seen++;
    if (h1Seen === 1) return raw; // 保留第一个 H1

    // 其余 H1 降级为 H2
    const eol = raw.endsWith('\r') ? '\r' : '';
    changed++;
    return `## ${m[2]}${eol}`;
  });

  if (changed > 0) {
    if (!process.env.DRY_RUN) fs.writeFileSync(file, out.join('\n'), 'utf8');
    filesChanged++;
    headingsChanged += changed;
    console.log(`${file}: ${changed} 个 H1 降级为 H2`);
  }
}

function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (!SKIP_DIRS.has(e.name)) walk(full);
    } else if (e.name.endsWith('.md') && !full.includes('.assets')) {
      processFile(full);
    }
  }
}
walk(process.cwd());
console.log(`\n完成：${filesChanged} 个文件，${headingsChanged} 个标题降级`);
