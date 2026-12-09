/**
 * 清理 Markdown 中指向本机绝对路径的图片引用（Typora 遗留）
 * 这些图片文件不存在，会导致 VuePress 构建失败
 * 替换为 HTML 注释，保留图片名线索
 */
const fs = require('fs');
const path = require('path');

const SKIP_DIRS = new Set(['.git', 'node_modules', '.vuepress', '.obsidian', '.cache', '.temp', 'dist']);
let totalFiles = 0;
let totalCount = 0;

function processFile(file) {
  const content = fs.readFileSync(file, 'utf8');
  let changed = 0;

  // 匹配 ![alt](C:\... 或 ![alt](/Users/... 或 ![alt](/home/...
  const out = content.replace(
    /!\[([^\]]*)\]\(((?:[A-Za-z]:\\|\/Users\/|\/home\/)[^)]*)\)/g,
    (m, alt, p) => {
      changed++;
      const name = path.basename(p.replace(/\\/g, '/')) || p;
      return `<!-- 图片缺失（原本地路径）：${alt || name} -->`;
    }
  );

  if (changed > 0) {
    fs.writeFileSync(file, out, 'utf8');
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
console.log(`\n完成：清理 ${totalFiles} 个文件，${totalCount} 处`);
