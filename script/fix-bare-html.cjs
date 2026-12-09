/**
 * 给 Markdown 中不在代码围栏内的裸 HTML 块自动加围栏
 * 避免 VuePress 将 <script>/<style> 等标签当作 Vue 组件编译而报错
 */
const fs = require('fs');
const path = require('path');

const TARGETS = ['Front-end.md', 'Java.md', 'path.join'] // 占位，下面动态扫描

const SKIP_DIRS = new Set(['.git', 'node_modules', '.vuepress', '.obsidian', '.cache', '.temp', 'dist']);

let totalBlocks = 0;

function isFence(line) {
  return /^\s*(```|~~~)/.test(line);
}

function isHtmlBlockStart(line) {
  return /^\s*(<!DOCTYPE html>|<html[\s>]|<head[\s>]|<script[\s>])/i.test(line);
}

function processFile(file) {
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  const out = [];
  let inFence = false;
  let changed = 0;
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (isFence(line)) {
      inFence = !inFence;
      out.push(line);
      i++;
      continue;
    }

    // 只在代码块外，且遇到 HTML 块起始行时处理
    if (!inFence && isHtmlBlockStart(line)) {
      // 收集连续的 HTML 行，直到遇到空行后跟非 HTML 内容，或遇到围栏/标题
      const block = [];
      let j = i;
      while (j < lines.length) {
        const cur = lines[j];
        if (isFence(cur)) break;
        if (/^#{1,6}\s/.test(cur)) break;
        // 空行：如果下一行仍是 HTML 相关内容则继续，否则停止
        if (cur.trim() === '') {
          const next = lines[j + 1] || '';
          if (!isHtmlBlockStart(next) && !/^\s*<\//.test(next) && !/^\s*<[a-zA-Z]/.test(next)) break;
          block.push(cur);
          j++;
          continue;
        }
        // 只接纳以标签开头的行（允许 Tab/空格缩进）
        if (/^\s*</.test(cur)) {
          block.push(cur);
          j++;
        } else {
          break;
        }
      }

      if (block.length >= 2) {
        out.push('~~~html');
        out.push(...block);
        out.push('~~~');
        changed++;
        i = j;
        continue;
      }
    }

    out.push(line);
    i++;
  }

  if (changed > 0) {
    fs.writeFileSync(file, out.join('\n'), 'utf8');
    totalBlocks += changed;
    console.log(`${file}: 加围栏 ${changed} 处`);
  }
}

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

walk(process.cwd());
console.log(`\n完成：自动加围栏 ${totalBlocks} 处`);
