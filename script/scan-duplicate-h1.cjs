/**
 * 找出"补的 H1 与原有 H1 重复"的文件：
 * 判定条件：正文开头第一个 H1 与第二个 H1 在同一层级（都等于文件名或语义重复），
 * 且第二个 H1 出现在文档很靠前的位置（前 3 个 H1 内）。
 * 输出候选清单供人工确认。
 */
const fs = require('fs');
const path = require('path');

const SKIP_DIRS = new Set([
  '.git', 'node_modules', '.vuepress', '.obsidian', 'dist', 'script',
  'Xmind', 'ebook', 'diagram', 'code-source',
]);

function getH1WithPos(content) {
  let body = content;
  if (/^---\r?\n/.test(content)) {
    const end = content.indexOf('\n---', 3);
    if (end > 0) body = content.slice(end + 4);
  }
  const out = [];
  let inFence = false;
  const lines = body.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].replace(/\r$/, '');
    if (/^\s*(```|~~~)/.test(line)) { inFence = !inFence; continue; }
    if (inFence) continue;
    const m = line.match(/^#\s+(.+)$/);
    if (m) out.push({ text: m[1].trim(), line: i });
  }
  return out;
}

const candidates = [];

function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (!SKIP_DIRS.has(e.name)) walk(full);
    } else if (e.name.endsWith('.md') && !full.includes('.assets')) {
      const content = fs.readFileSync(full, 'utf8');
      const h1 = getH1WithPos(content);
      if (h1.length < 2) continue;
      const base = path.basename(full, '.md');
      const first = h1[0].text;
      // 第一个 H1 等于文件名（说明是我补的）
      if (first !== base) continue;
      // 第二个 H1 紧跟第一个（间隔 < 15 行），或语义相同（去空格后相等）
      const second = h1[1];
      const close = second.line - h1[0].line < 15;
      const sameish = second.text.replace(/\s+/g, '') === first.replace(/\s+/g, '')
        || second.text.toLowerCase() === first.toLowerCase();
      if (close || sameish) {
        candidates.push({ file: full, first, second: second.text, gap: second.line - h1[0].line });
      }
    }
  }
}
walk(process.cwd());
console.log('候选重复 H1 文件数:', candidates.length);
for (const c of candidates) {
  console.log(`  ${c.file}`);
  console.log(`    "# ${c.first}" (补)  vs  "# ${c.second}" (原有), 间隔 ${c.gap} 行`);
}
