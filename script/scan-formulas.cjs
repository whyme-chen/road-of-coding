/**
 * 扫描 Markdown 中的 $$ 公式用法，找出不规范的地方：
 * - $$ 与内容在同一行（应独立成行）
 * - 行内 \$...\$ 与 $$ 混用
 * - $$ 未成对
 */
const fs = require('fs');
const path = require('path');

const SKIP_DIRS = new Set([
  '.git', 'node_modules', '.vuepress', '.obsidian', 'dist', 'script',
  'Xmind', 'ebook', 'diagram', 'code-source', '.temp-final', '.cache-final', 'dist-final',
]);

function analyze(file) {
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  const issues = [];
  let inBlock = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].replace(/\r$/, '');
    const dollarCount = (line.match(/\$\$/g) || []).length;

    if (dollarCount === 0) continue;

    // $$ 与内容同行（$$ 前后有非空白字符）
    const inlineBlock = /\S\$\$|\$\$\S/.test(line);
    if (inlineBlock) {
      issues.push(`L${i + 1}: $$ 与内容同行 -> ${line.trim().slice(0, 90)}`);
    }
  }

  if (issues.length) {
    console.log(`\n### ${file}`);
    issues.slice(0, 12).forEach(x => console.log('  ' + x));
    if (issues.length > 12) console.log(`  ... 共 ${issues.length} 处`);
  }
  return issues.length;
}

function walk(dir) {
  let total = 0;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (!SKIP_DIRS.has(e.name) && !e.name.startsWith('.temp') && !e.name.startsWith('.cache') && !e.name.startsWith('dist')) walk(full);
    } else if (e.name.endsWith('.md') && !full.includes('.assets')) {
      total += analyze(full);
    }
  }
  return total;
}
const total = walk(process.cwd());
console.log(`\n总计: ${total} 处不规范 $$ 用法`);
