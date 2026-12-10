/**
 * 修复上次补 H1 造成的重复一级标题：
 * 若文档第一个 H1 等于文件名（上次脚本补的），且紧随其后（间隔 <= 3 行）
 * 有第二个 H1，则删除第一个 H1（补的那个），保留原文档已有的标题结构。
 *
 * 这样 Lua.md 从 "# Lua / # Lua" 恢复为 "# Lua"；
 * 原有并列章节 H1（如 AI.md 的多个章节）不受影响。
 */
const fs = require('fs');
const path = require('path');

const SKIP_DIRS = new Set([
  '.git', 'node_modules', '.vuepress', '.obsidian', 'dist', 'script',
  'Xmind', 'ebook', 'diagram', 'code-source',
]);

let filesChanged = 0;

function processFile(file) {
  const content = fs.readFileSync(file, 'utf8');
  const rawLines = content.split('\n');
  const lines = rawLines.map(l => l.replace(/\r$/, ''));
  const base = path.basename(file, '.md');

  // 找前两个代码块外的 H1 位置
  const h1Pos = [];
  let inFence = false;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^\s*(```|~~~)/.test(line)) { inFence = !inFence; continue; }
    if (inFence) continue;
    const m = line.match(/^#\s+(.+)$/);
    if (m) h1Pos.push({ i, text: m[1].trim() });
    if (h1Pos.length >= 2) break;
  }

  if (h1Pos.length < 2) return;
  const first = h1Pos[0];
  const second = h1Pos[1];

  // 第一个 H1 必须是上次补的（等于文件名），且第二个紧跟（<=3 行）
  if (first.text !== base) return;
  if (second.i - first.i > 3) return;

  // 删除第一个 H1 及其后紧邻的空行
  const out = [...rawLines];
  let deleteCount = 1;
  if (lines[first.i + 1]?.trim() === '') deleteCount = 2;
  out.splice(first.i, deleteCount);

  if (!process.env.DRY_RUN) fs.writeFileSync(file, out.join('\n'), 'utf8');
  filesChanged++;
  console.log(`${file}: 删除补的 "# ${first.text}"，保留 "# ${second.text}"`);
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
console.log(`\n${process.env.DRY_RUN ? '[DRY RUN] ' : ''}完成：${filesChanged} 个文件`);
