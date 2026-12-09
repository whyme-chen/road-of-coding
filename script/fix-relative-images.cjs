/**
 * 给 Markdown 中不带头 ./ 的本地图片路径加 ./ 前缀
 * 避免 VuePress/Vite 将其当作模块别名解析失败
 */
const fs = require('fs');
const path = require('path');

const SKIP_DIRS = new Set(['.git', 'node_modules', '.vuepress', '.obsidian', '.cache', '.temp', 'dist']);
let totalFiles = 0;
let totalCount = 0;

function processFile(file) {
  const content = fs.readFileSync(file, 'utf8');
  let changed = 0;

  // 匹配 ![alt](assets/...) —— 仅处理 assets/ 开头且非 http 的路径
  const out = content.replace(/(!\[[^\]]*\]\()assets\//g, (m, prefix) => {
    changed++;
    return prefix + './assets/';
  });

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
console.log(`\n完成：修改 ${totalFiles} 个文件，${totalCount} 处`);
