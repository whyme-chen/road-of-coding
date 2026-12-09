/**
 * 为站点 Markdown 文件补充 YAML frontmatter（title）
 * - 已有 frontmatter 的文件跳过
 * - 有 H1 的文件：用 H1 文本作为 title
 * - 无 H1 的文件：先根据文件名补一个 H1，再生成 title
 * 只处理参与站点构建的 md，跳过配置/脚本/资源目录
 */
const fs = require('fs');
const path = require('path');

const SKIP_DIRS = new Set([
  '.git', 'node_modules', '.vuepress', '.obsidian', '.cache', '.temp', 'dist',
  'script', 'Xmind', 'ebook', 'diagram', 'code-source', '.assets',
]);
const SKIP_FILES = new Set(['README.md']);

let added = 0, h1Added = 0, skipped = 0;

// 清理 H1 文本作为 title
function cleanTitle(s) {
  return s
    .replace(/[#*`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function processFile(file) {
  let content = fs.readFileSync(file, 'utf8');

  // 已有 frontmatter 则跳过
  if (/^---\r?\n/.test(content)) { skipped++; return; }

  const base = path.basename(file, '.md');

  // 在非代码块区域查找 H1
  function findH1(text) {
    let inFence = false;
    for (const line of text.split('\n')) {
      if (/^\s*(```|~~~)/.test(line)) { inFence = !inFence; continue; }
      if (inFence) continue;
      const m = line.match(/^#\s+(.+)$/);
      if (m) return m[1];
    }
    return null;
  }

  const h1Text = findH1(content);

  if (!h1Text) {
    // 无 H1：在内容开头补一个
    const h1 = `# ${base}\n\n`;
    content = h1 + content;
    h1Added++;
  }

  const title = cleanTitle(findH1(content) || base) || base;

  // YAML 中含特殊字符时用引号包裹
  const safeTitle = /[:#\[\]{}&*!|>'"%@`]/.test(title) || title.startsWith('-')
    ? `"${title.replace(/"/g, '\\"')}"`
    : title;

  const fm = `---\ntitle: ${safeTitle}\n---\n\n`;
  fs.writeFileSync(file, fm + content, 'utf8');
  added++;
  console.log(`${file} -> title: ${title}${h1Text ? '' : ' (补了H1)'}`);
}

function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (!SKIP_DIRS.has(e.name)) walk(full);
    } else if (e.name.endsWith('.md') && !SKIP_FILES.has(e.name)) {
      // 跳过 *.assets 目录内的文件（已由 SKIP_DIRS 处理）
      if (!full.includes('.assets')) processFile(full);
    }
  }
}

walk(process.cwd());
console.log(`\n完成：补充 frontmatter ${added} 个文件，其中补 H1 ${h1Added} 个，跳过已有 ${skipped} 个`);
