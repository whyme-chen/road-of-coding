/**
 * 转义 Markdown 正文（代码块外）中 Vue 编译会报错的裸 HTML 标签
 * 保留 SVG 图形相关标签，保留已有的围栏代码块
 */
const fs = require('fs');
const path = require('path');

const SKIP_DIRS = new Set(['.git', 'node_modules', '.vuepress', '.obsidian', '.cache', '.temp', 'dist']);

// SVG 相关标签保留（图表需要），title 仅在 SVG 内保留由上下文判断
const SVG_TAGS = new Set([
  'svg', 'path', 'rect', 'circle', 'line', 'polygon', 'polyline', 'ellipse',
  'text', 'defs', 'marker', 'g', 'use', 'symbol', 'lineargradient', 'stop',
  'desc', 'title',
]);

let totalFiles = 0;
let totalCount = 0;

function isFence(line) { return /^\s*(```|~~~)/.test(line); }

function processFile(file) {
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  let inFence = false;
  let inSvg = false;
  let changed = 0;

  const out = lines.map((line) => {
    if (isFence(line)) { inFence = !inFence; return line; }
    if (inFence) return line;

    // 跟踪 SVG 块：块内所有标签都保留
    if (/<svg[\s>]/i.test(line)) inSvg = true;
    if (inSvg) {
      if (/<\/svg>/i.test(line)) inSvg = false;
      return line;
    }

    // 不再跳过缩进行：项目里的缩进多为列表正文，其中的标签同样需要转义
    // 真正的代码块已由围栏处理

    // 保护行内代码
    const parts = [];
    let masked = line.replace(/`[^`]*`/g, (m) => {
      parts.push(m); return `\u0000${parts.length - 1}\u0000`;
    });

    // 转义所有标签（SVG 块已整体跳过）
    masked = masked.replace(/<\/?([a-zA-Z][a-zA-Z0-9-]*)([^<>]*)>/g, (m) => {
      changed++;
      return m.replace(/</g, '&lt;').replace(/>/g, '&gt;');
    });

    return masked.replace(/\u0000(\d+)\u0000/g, (_, i) => parts[Number(i)]);
  });

  if (changed > 0) {
    fs.writeFileSync(file, out.join('\n'), 'utf8');
    totalFiles++; totalCount += changed;
    console.log(`${file}: ${changed}`);
  }
}

function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) { if (!SKIP_DIRS.has(e.name)) walk(full); }
    else if (e.name.endsWith('.md')) processFile(full);
  }
}
walk(process.cwd());
console.log(`\n完成：修改 ${totalFiles} 个文件，转义 ${totalCount} 处`);
