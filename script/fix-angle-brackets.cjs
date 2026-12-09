/**
 * 批量转义 Markdown 中代码块外的裸尖括号占位符
 * 例如 <tagname> -> &lt;tagname&gt;
 * 避免 VuePress 将其误认为 HTML 标签导致构建失败
 */
const fs = require('fs');
const path = require('path');

// 合法 HTML 标签白名单（这些不转义）
const HTML_TAGS = new Set(`
a abbr address article aside audio b base bdi bdo blockquote body br button canvas caption cite code col colgroup
data datalist dd del details dfn dialog div dl dt em embed fieldset figcaption figure footer form h1 h2 h3 h4 h5 h6
head header hgroup hr html i iframe img input ins kbd label legend li link main map mark math menu meta meter nav
noscript object ol optgroup option output p param picture pre progress q rp rt ruby s samp script section select slot
small source span strong style sub summary sup svg table tbody td template textarea tfoot th thead time title tr track
u ul var video wbr path rect circle line polygon polyline ellipse text defs marker g use symbol linearGradient stop
`.trim().split(/\s+/));

const SKIP_DIRS = new Set(['.git', 'node_modules', '.vuepress', '.obsidian', '.cache', '.temp', 'dist']);

let totalFiles = 0;
let totalReplacements = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) walk(full);
    } else if (entry.name.endsWith('.md')) {
      processFile(full);
    }
  }
}

function processFile(file) {
  const content = fs.readFileSync(file, 'utf8');
  const lines = content.split('\n');
  let inFence = false;
  let changed = 0;

  const out = lines.map((line) => {
    // 围栏代码块切换
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      return line;
    }
    // 代码块内、缩进代码块内：跳过
    if (inFence || /^\s{4,}/.test(line)) return line;

    // 先保护行内代码和已有实体（用占位符替换）
    const protectedParts = [];
    let masked = line
      .replace(/`[^`]*`/g, (m) => {
        protectedParts.push(m);
        return `\u0000${protectedParts.length - 1}\u0000`;
      })
      .replace(/&lt;|&gt;/g, (m) => {
        protectedParts.push(m);
        return `\u0000${protectedParts.length - 1}\u0000`;
      });

    // 转义 <word>，但白名单内的合法 HTML 标签保留
    masked = masked.replace(/<\/?([a-zA-Z][a-zA-Z0-9_-]*)>/g, (match, name) => {
      if (HTML_TAGS.has(name.toLowerCase())) return match;
      changed++;
      return `&lt;${name}&gt;`;
    });

    // 还原保护内容
    return masked.replace(/\u0000(\d+)\u0000/g, (_, idx) => protectedParts[Number(idx)]);
  });

  if (changed > 0) {
    fs.writeFileSync(file, out.join('\n'), 'utf8');
    totalFiles++;
    totalReplacements += changed;
    console.log(`${file}: ${changed}`);
  }
}

walk(process.cwd());
console.log(`\n完成：修改 ${totalFiles} 个文件，转义 ${totalReplacements} 处`);
