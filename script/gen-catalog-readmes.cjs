/**
 * 生成 interview 与 业务场景设计 目录页 README.md
 * 用 Markdown 链接列表替代自动目录页，避免 Unknown 条目
 */
const fs = require('fs');
const path = require('path');

const dirs = [
  { dir: 'interview', title: '面试准备', exclude: [] },
  { dir: '业务场景设计', title: '业务场景设计', exclude: ['敏捷开发系统'] },
];

for (const { dir, title, exclude } of dirs) {
  const files = fs.readdirSync(dir)
    .filter(f => f.endsWith('.md') && f !== 'README.md' && f !== '目录.md' && !exclude.includes(f.replace('.md', '')))
    .sort((a, b) => a.localeCompare(b, 'zh-CN'));

  const links = files.map(f => {
    const name = f.replace(/\.md$/, '');
    // VuePress 直接支持中文文件名，无需 URL 编码
    return `- [${name}](./${name}.md)`;
  }).join('\n');

  const content = `---\ntitle: ${title}\npermalink: /${dir}/\narticle: false\n---\n\n# ${title}\n\n${links}\n`;
  const out = path.join(dir, '目录.md');
  fs.writeFileSync(out, content, 'utf8');
  console.log(`生成 ${out} (${files.length} 篇)`);
}
