/**
 * 规范化行内 $$...$$ 公式为 $...$
 * 规则：一行中 $$ 成对出现，且该行还包含其他正文文字（非独占公式行），
 *       则把这一行的 $$...$$ 改为 $...$（行内公式）。
 * 独占一行的 $$...$$ 保持不变（合法块级公式）。
 * Makefile 中的 $$$$ 等 shell 变量不动。
 */
const fs = require('fs');
const path = require('path');

const TARGETS = ['机器学习.md']; // 扫描确认过的文件
let totalChanged = 0;

for (const file of TARGETS) {
  if (!fs.existsSync(file)) continue;
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  let changed = 0;

  const out = lines.map((raw, idx) => {
    const line = raw.replace(/\r$/, '');
    const eol = raw.endsWith('\r') ? '\r' : '';

    // 排除 Makefile shell 变量 $$$$
    if (line.includes('$$$$')) return raw;

    const parts = line.split('$$');
    // 必须有偶数个 $$（成对），且至少一对
    if (parts.length < 3 || parts.length % 2 !== 1) return raw;

    const trimmed = line.trim();
    // 独占公式行：以 $$ 开头且以 $$ 结尾、且只有一对 → 合法块级，保留
    if (parts.length === 3 && trimmed.startsWith('$$') && trimmed.endsWith('$$')) return raw;

    // 其余：把所有 $$ 改为 $（每对变成行内公式）
    const fixed = parts.join('$');
    changed++;
    console.log(`  L${idx + 1}: ${line.trim().slice(0, 70)}`);
    return fixed + eol;
  });

  if (changed > 0) {
    fs.writeFileSync(file, out.join('\n'), 'utf8');
    totalChanged += changed;
    console.log(`${file}: 修改 ${changed} 处\n`);
  }
}
console.log(`完成：共修改 ${totalChanged} 处行内公式`);
