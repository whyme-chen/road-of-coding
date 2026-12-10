/**
 * 将 Markdown 中的 +++ 分割线改为标准 ---
 * +++ 是 Obsidian 等方言的分割线写法，VuePress 不识别
 */
const fs = require('fs');
const path = require('path');

const SKIP_DIRS = new Set([
  '.git', 'node_modules', '.vuepress', '.obsidian', 'dist', 'script',
  'Xmind', 'ebook', 'diagram', 'code-source',
]);

let filesChanged = 0;
let linesChanged = 0;

function processFile(file) {
  const content = fs.readFileSync(file, 'utf8');
  const lines = content.split('\n');
  let changed = 0;

  const out = lines.map((raw) => {
    const line = raw.replace(/\r$/, '');
    // 整行是 +++（允许前导空格），转为标准分割线 ---
    // 缩进的 +++ 去掉缩进，确保被识别为 hr 而非段落文本
    if (/^\s*\+\+\+\s*$/.test(line)) {
      changed++;
      return raw.endsWith('\r') ? '---\r' : '---';
    }
    return raw;
  });

  if (changed > 0) {
    fs.writeFileSync(file, out.join('\n'), 'utf8');
    filesChanged++;
    linesChanged += changed;
    console.log(`${file}: ${changed} 处`);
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
console.log(`\n完成：${filesChanged} 个文件，${linesChanged} 处 +++ → ---`);
