---
title: Agent 项目目录结构管理与数据资产沉淀方案
category:
  - AI与数据
tag:
  - AI数据
  - Agent 项目目录结构管理与数据资产沉淀方案
---

# Agent 项目目录结构管理与数据资产沉淀方案

# Agent 项目目录结构管理与数据资产沉淀方案

> 适用范围：以 AI Agent（Codex、WorkBuddy、Claude Code、Cursor 等）为核心开发/生产工具的团队与个人项目。 目标读者：Agent 重度用户、工程效率团队、知识管理负责人。 版本：v1.0（2026-10）

---

## 目录

1.  背景与设计目标
    
2.  项目目录结构设计
    
3.  数据资产沉淀
    
4.  多工具协同（Codex / WorkBuddy / Claude Code）
    
5.  版本管理（Git 集成）
    
6.  上下文加载机制
    
7.  规范约定（AGENT.md / .agents/ 与行业实践）
    
8.  落地检查清单与快速起步
    

---

## 一、背景与设计目标

Agent 工具（Codex CLI、WorkBuddy、Claude Code 等）在日常使用中会产生大量"过程性资产"：提示词、技能包、工具脚本、MCP 连接配置、会话记忆、任务计划、中间产物。这些资产如果散落在各工具的私有目录中，会带来三类问题：

*   **复用率低**：同一个 prompt 在 Claude Code 里打磨好了，Codex 却用不上；
    
*   **记忆断裂**：多轮对话之间、多个工具之间上下文无法延续，每次都"从零开始"；
    
*   **不可追溯**：资产无版本管理，误删、覆盖后无法回滚。
    

本方案的设计目标：

| 目标 | 说明 |
| --- | --- |
| 结构统一 | 一套目录结构同时服务多个 Agent 工具，工具私有目录只做"薄适配" |
| 资产沉淀 | skill / tool / prompt / MCP / 记忆全部落盘为可版本化文件 |
| 跨工具协同 | 中间产物与记忆通过共享目录 + 规范文件交换，而非依赖单一工具 |
| 可控上下文 | 分层加载，按需注入，避免上下文爆炸 |
| 可追溯 | Git 管理全部文本资产，敏感信息隔离，大文件走外部存储 |

---

## 二、项目目录结构设计

### 2.1 设计原则

1.  **约定优于配置**：目录名固定，Agent 规范文件（AGENTS.md）里声明一次，所有工具照办。
    
2.  **文本优先**：一切资产尽量以 Markdown / JSON / YAML 等纯文本形态落盘，天然可 diff、可版本化。
    
3.  **工具私有目录最小化**：各工具自己的缓存/会话目录（如 .claude/、.codex/）只放工具强制的私有内容，业务资产一律进共享目录。
    
4.  **读写分离**：assets/（沉淀资产，长期）与 runs/（过程产物，短期）严格分开。
    
5.  **单仓优先**：个人/小团队用一个 Git 仓库管理全部资产；团队级资产可拆独立仓库。
    

### 2.2 推荐目录树（单项目视角）

```text
my-agent-project/
├── AGENTS.md                  # ★ 全局规范文件：项目说明、约定、目录地图（多工具通用入口）
├── CLAUDE.md                  # Claude Code 适配层（@AGENTS.md 引入公共约定）
├── README.md                  # 人类读者入口
├── .mcp.json                  # 项目级 MCP 服务器清单（团队共享，不含密钥）
├── .gitignore                 # 忽略规则（见 5.4）
├── .gitattributes             # LFS / 换行符策略
│
├── assets/                    # ★ 数据资产沉淀区（长期、可复用、强版本管理）
│   ├── skills/                #   技能包：一个目录一个技能，含 SKILL.md
│   │   ├── pdf-report/
│   │   │   ├── SKILL.md       #     技能说明书（触发词、流程、约束）
│   │   │   ├── templates/     #     技能私有模板
│   │   │   └── scripts/       #     技能私有脚本
│   │   └── data-validation/
│   ├── tools/                 #   自定义工具/脚本（CLI、Python 函数、HTTP 封装）
│   │   ├── ozon_price_tool.py
│   │   └── sheet_exporter/
│   ├── prompts/               #   提示词库：按领域分子目录，一个 prompt 一个 md
│   │   ├── coding/
│   │   │   ├── code-review.md
│   │   │   └── refactor-plan.md
│   │   ├── ops/
│   │   └── writing/
│   ├── mcp/                   #   MCP 连接档案：server 登记表 + 连接示例
│   │   ├── registry.md        #     服务端点、能力、负责人、申请方式
│   │   └── examples/          #     各工具的 mcp 配置片段
│   └── reference/             #   领域知识：术语表、业务规则、API 摘要
│       ├── glossary.md
│       └── api-notes/
│
├── .agents/                   # ★ 跨工具协同区（中间产物、任务状态、共享记忆）
│   ├── memory/                #   共享长期记忆（各工具共同读写）
│   │   ├── MEMORY.md          #     精炼结论（控制体量）
│   │   └── daily/2026-10-14.md  #   每日工作日志（append-only）
│   ├── sessions/              #   会话交接档案：每轮对话结束落一份摘要
│   │   └── 2026-10-14-codex-refactor.md
│   ├── plans/                 #   计划/方案文档（plan mode 产物）
│   │   └── 2026-10-payment-flow.md
│   ├── tasks/                 #   任务清单（TODO/进度，结构化）
│   │   └── backlog.md
│   └── handoff/               #   工具间交接单：A 工具产出 → B 工具消费
│       └── TO-CODEX.md
│
├── docs/                      # 人类正式文档（设计文档、SOP、决策记录）
│   ├── adr/                   #   Architecture Decision Records
│   └── sop/
│
├── runs/                      # 过程产物区（短期，gitignore 可选）
│   ├── 2026-10-14-report/     #   一次任务运行的输出（图表、导出文件）
│   └── exports/
│
├── src/                       # 项目业务代码（如果项目本身是应用）
├── tests/
├── data/                      # 本地数据（大文件走 LFS 或对象存储，见 5.5）
│
├── .claude/                   # 工具私有目录（仅放工具强制内容，gitignore 视策略）
├── .codex/                    # Codex 私有配置
├── .workbuddy/                # WorkBuddy 项目级数据（skills 可软链到 assets/skills）
└── .cursor/                   # Cursor 规则（.cursor/rules 引用 AGENTS.md 摘要）
```

### 2.3 各目录职责一览

| 目录 | 职责 | 生命周期 | 进 Git？ |
| --- | --- | --- | --- |
| AGENTS.md | 项目级规范入口，所有工具共同遵守的"宪法" | 长期 | ✅ |
| assets/skills/ | 技能包沉淀，跨工具复用 | 长期 | ✅ |
| assets/tools/ | 自定义工具与脚本 | 长期 | ✅ |
| assets/prompts/ | 提示词版本化管理 | 长期 | ✅ |
| assets/mcp/ | MCP 连接档案（不含密钥） | 长期 | ✅ |
| .agents/memory/ | 跨工具共享记忆 | 长期（滚动精炼） | ✅（不含敏感内容） |
| .agents/sessions/ | 会话摘要与交接 | 中期（按季度归档） | ✅ |
| .agents/ 下 plans、tasks、handoff | 过程协作状态 | 中期 | ✅ |
| runs/ | 单次任务输出产物 | 短期 | ❌ 或 LFS |
| data/ | 本地数据集 | 视体量 | 大文件 ❌ |
| .claude/ .codex/ 等工具私有目录 | 工具缓存、会话历史 | 短期 | ❌ |

### 2.4 命名约定

*   **目录**：全小写 + 中划线（kebab-case），如 pdf-report/；禁止空格与中文（避免跨平台与 shell 转义问题）。
    
*   **文件**：Markdown 用 kebab-case；日期前缀文件用 YYYY-MM-DD-主题.md，天然按时间排序。
    
*   **技能目录**：动词/动宾结构，体现"做什么"，如 daily-checkin/、data-validation/。
    
*   **prompt 文件**：领域子目录 + 动作命名，如 coding/code-review.md。
    
*   **会话档案**：日期-工具-主题.md，如 2026-10-14-codex-refactor.md。
    
*   **版本后缀**：不用 v2.md，交给 Git；确需快照时用 xxx@2026-10.md。
    

---

## 三、数据资产沉淀

### 3.1 资产分类数据模型

```text
┌─────────────────────────────────────────────────────────────────┐
│                        Asset（数据资产）                          │
│  通用字段：id / name / owner / version / tags / updated_at       │
├──────────────┬──────────────┬──────────────┬────────────────────┤
│    Skill     │     Tool     │    Prompt    │   MCP Connection   │
│  技能包       │  工具/脚本    │  提示词       │  MCP 连接          │
├──────────────┼──────────────┼──────────────┼────────────────────┤
│ SKILL.md     │ 入口文件      │ 正文 md      │ server 定义         │
│ 触发条件      │ 依赖声明      │ 变量占位符    │ transport(stdio/   │
│ 执行流程      │ 参数契约      │ 输入/输出示例 │  http/sse)         │
│ 约束与反例    │ 用例/测试     │ 适用场景     │ 所需 scope         │
│ 私有资源      │ README       │ 效果评级     │ 密钥引用(≠密钥本体) │
├──────────────┴──────────────┴──────────────┴────────────────────┤
│ 复用层级（scope）：personal < project < team < org               │
│ 存放位置：个人级 ~/agent-assets；项目级 assets/；                 │
│          团队级独立 git 仓库（资产库）                            │
└─────────────────────────────────────────────────────────────────┘
```

### 3.2 Skill 的组织形式

一个技能 = 一个自包含目录，核心是 SKILL.md（遵循社区通行的 SKILL.md 标准，Anthropic 与多家工具已兼容）：

```markdown
---
name: pdf-report
description: 把数据表导出为带图表的 PDF 周报
trigger: 生成周报 / 导出 PDF / 汇总报表
tags: [report, pdf, automation]
---

# PDF 周报生成技能

## 何时使用
- 用户要求"生成周报 / 导出 PDF 报表"时

## 执行流程
1. 用 sheet 工具读取数据源（见 assets/tools/sheet_exporter）
2. 套用 templates/weekly.md 模板
3. 渲染图表并合成 PDF 至 runs/<date>-report/

## 约束
- 单文件 ≤ 20MB；失败时不要静默降级
```

**沉淀规则**：

*   技能从"一次对话中打磨成功的流程"提炼而来；第三次重复同类操作时，必须沉淀为技能。
    
*   技能目录内 scripts/、templates/ 私有资源随技能走，不外置，保证可整体拷贝复用。
    
*   WorkBuddy 项目级技能放 .workbuddy/skills/，可采用软链/复制与 assets/skills/ 单一事实源同步。
    

### 3.3 Tool 的组织形式

```text
assets/tools/
├── sheet_exporter/
│   ├── README.md        # 用途、输入输出契约、负责人
│   ├── export.py        # 入口：python export.py <sheet_url> --out x.xlsx
│   └── requirements.txt
└── ozon_price_tool.py   # 单文件小工具：函数签名即契约
```

*   每个工具必须有 **README**（三行以上：做什么、怎么调用、依赖什么）。
    
*   工具只做原子能力，编排逻辑放在 skill/prompt 层，便于组合复用。
    
*   参数契约写进 docstring，Agent 读文件即可正确调用。
    

### 3.4 Prompt 的组织形式

assets/prompts/coding/code-review.md 示例：

```markdown
---
name: code-review
version: 3
inputs: diff_path, project_context
---

# 角色
你是资深评审……（正文）

## 输入变量
- {{diff_path}}：待评审 diff
- {{project_context}}：来自 AGENTS.md 的项目约定摘要

## 输出格式
按 [严重/建议/nit] 三级输出列表……
```

*   prompt 头部 frontmatter 声明版本与输入变量，正文用 {{占位符}}，调用方替换。
    
*   修改 prompt = 修改代码，走 Git 提交流程，禁止在对话里"顺手改了不留痕"。
    

### 3.5 MCP 连接的沉淀

*   **项目级清单** .mcp.json（进 Git，密钥用环境变量引用）：
    

```json
{
  "mcpServers": {
    "mysql-readonly": {
      "command": "npx",
      "args": ["-y", "@benborla29/mcp-server-mysql"],
      "env": {
        "MYSQL_HOST": "${MYSQL_HOST}",
        "MYSQL_READONLY": "true"
      }
    },
    "sheet-agent": {
      "url": "https://mcp.example.com/sheet",
      "headers": { "Authorization": "Bearer ${MCP_SHEET_TOKEN}" }
    }
  }
}
```

*   **登记表** assets/mcp/registry.md：每个 server 记录能力清单、负责人、申请/续期方式、风险等级（读/写/删）。
    
*   **密钥永不入库**：.mcp.json 只写 ${VAR} 引用，真实值放 .env.local（gitignore）或密钥管理器。
    
*   各工具的 MCP 配置格式差异，通过 assets/mcp/examples/ 提供对应片段（claude 格式 / codex 格式 / workbuddy 的 ~/.workbuddy/mcp.json 格式）。
    

### 3.6 复用的三级组织

```text
 个人级（~，跨项目）      项目级（repo 内 assets/）      团队级（独立资产仓库）
 skills 通用习惯     →    skills 项目绑定技能       →    skills 团队规范技能
 prompts 个人风格    →    prompts 项目话术          →    prompts 审核过的标准 prompt
 mcp 个人连接        →    .mcp.json 项目连接        →    registry 团队服务目录
        └────────── 晋升路径：好用 → 提 PR → 评审 → 升级到上一级 ──────────┘
```

## 资产沿"个人 → 项目 → 团队"单向晋升，避免团队库被个人草稿污染；每次晋升走 PR 评审。

## 四、多工具协同（Codex + WorkBuddy + Claude Code）

### 4.1 协同的核心问题

| 问题 | 说明 |
| --- | --- |
| 规范不同步 | Claude 读 CLAUDE.md，Codex 读 AGENTS.md，WorkBuddy 读自己的记忆体系 |
| 产物不互通 | Claude Code 生成的计划文档，Codex 默认找不到、也不认识格式 |
| 记忆各自为政 | 每个工具一份私有记忆，结论互相矛盾 |
| 重复劳动 | 同一任务在两个工具里各做一遍探索 |

### 4.2 解法：单一事实源 + 薄适配层

**原则：约定写一份，其余文件只做引用。**

```text
                    ┌──────────────── AGENTS.md ────────────────┐
                    │  单一事实源：目录地图、规范、命名约定        │
                    └──────┬──────────┬──────────┬──────────────┘
                           │ @引用     │ 引用      │ 注入/摘要
                    ┌──────▼───┐ ┌────▼─────┐ ┌──▼───────────┐
                    │CLAUDE.md │ │.cursor/  │ │WorkBuddy 记忆 │
                    │一行适配:  │ │rules 引用 │ │MEMORY.md 记录 │
                    │@AGENTS.md│ │规范摘要   │ │"遵循AGENTS.md"│
                    └──────────┘ └──────────┘ └──────────────┘
```

CLAUDE.md 内容可以只有三行：

```markdown
@AGENTS.md
本项目的所有约定见 AGENTS.md；资产目录见 assets/；会话交接见 .agents/。
```

### 4.3 中间产物交换区：.agents/

.agents/ 是所有工具共读共写的"工作台"：

*   **memory/MEMORY.md**：跨工具长期记忆。任何工具得出稳定结论（架构决策、踩坑修复、用户偏好）都写这里，且注明来源工具与日期。
    
*   **memory/daily/YYYY-MM-DD.md**：当日流水（append-only），季度后精炼进 MEMORY.md。
    
*   **sessions/**：每轮有价值的对话结束时，让 Agent 落一份"会话档案"：目标、做了什么、关键决定、未完成事项、建议下一步。
    
*   **handoff/**：工具间交接单。典型流程：
    

```text
Claude Code 做完方案设计
   → 写 .agents/handoff/TO-CODEX.md（含方案摘要 + 文件指针 + 验收标准）
   → 用户开 Codex：请读 .agents/handoff/TO-CODEX.md 并执行
   → Codex 完成后写 .agents/handoff/TO-REVIEW.md 回执
```

交接单模板：

```markdown
# TO-CODEX：支付流重构实施
- 背景：见 .agents/plans/2026-10-payment-flow.md（Claude Code 产出）
- 任务：按方案 §3 实施，勿改动 §5 列出的公共接口
- 验收：tests/test_payment.py 全绿 + .agents/tasks/backlog.md 勾选 P-12
- 完成后：在本目录写 TO-REVIEW.md 回执，注明偏离方案的决策及原因
```

### 4.4 多轮对话的记忆关联与迭代机制

```text
 会话 N ──结束──▶ sessions/N-摘要.md ──┐
 会话 N+1 启动时：                     │
   1. 读 AGENTS.md（规范）              ▼
   2. 读 memory/MEMORY.md（长期结论）  精炼
   3. 检索 sessions/ 最近 2~3 份摘要    │
   4. （可选）工具自有 resume/继续会话   ▼
   5. 工作中追加 daily 日记 ──────▶ MEMORY.md 滚动更新
```

**迭代规则**：

*   **摘要进、原文弃**：会话原文（工具私有 transcript）不迁移；只沉淀"结论 + 指针"。
    
*   **MEMORY.md 有预算**：超过上限（建议 3~4K 字）必须精炼合并，旧条目归档到 daily 日志，保持"热记忆"高信噪比。
    
*   **冲突仲裁**：新旧结论冲突时，以时间新者为准，但在 MEMORY.md 标注（修订 2026-10-14：旧做法 X 已废弃，原因 Y），保留决策线索。
    
*   **检索兜底**：记不清历史时，按日期倒序扫 daily 日志，或用工具的会话检索能力（如 WorkBuddy 的 conversation\_search）。
    

### 4.5 多工具协同数据流总览

```text
┌───────────┐   读规范/记忆    ┌──────────────────────────┐
│ Claude    │ ◀──────────────▶ │  AGENTS.md + .agents/    │
│ Code      │  写会话/产物     │  （共享协同层）            │
└─────┬─────┘                 └───────────▲──────────────┘
      │ 读交接单 TO-CODEX.md                │ 读/写
      ▼                                    │
┌───────────┐   写回执 TO-REVIEW.md   ┌────┴─────┐
│ Codex     │ ◀────────────────────▶ │ WorkBuddy │
└─────┬─────┘                        └────┬─────┘
      │ 共同消费                           │
      ▼                                   ▼
┌────────────────────────────────────────────────┐
│ assets/（skill/tool/prompt/mcp 单一事实源）      │
└────────────────────────────────────────────────┘
```
---

## 五、版本管理（Git 集成）

### 5.1 仓库策略

*   **个人 / 小团队**：单仓（monorepo）管理项目代码 + 全部资产，简单直接。
    
*   **团队资产库**：agent-assets 独立仓库，存放团队级 skills / prompts / mcp 登记表；各项目以 submodule 或定期 sync 引用。
    
*   **切记**：runs/、工具私有目录、密钥文件不入库（见 5.4）。
    

### 5.2 分支策略（轻量 trunk-based）

```text
main        受保护：永远可用，所有资产经 PR/评审合入
  ├─ feat/<issue>-<slug>    新技能/新工具开发
  ├─ fix/<slug>             修复
  └─ exp/<slug>             实验性 prompt/流程（可长期不合并）
```

*   个人项目可以退化为主干直接提交，但 prompt/skill 变更仍建议走一次自审 commit。
    
*   团队库：main 保护，PR 至少一人评审；exp/\* 分支允许脏，合并前必须整理。
    

### 5.3 提交规范（Conventional Commits）

```text
feat(skill): 新增 pdf-report 技能
fix(tool): sheet_exporter 处理空表崩溃
docs(agents): 更新目录地图，新增 runs/ 说明
chore(mcp): 注册 mysql-readonly server（只读）
prompt(review): code-review v3：增加严重度分级输出
```

*   type 集合：feat / fix / docs / prompt / skill / tool / chore / refactor。
    
*   scope 用目录名；prompt 变更独立 type，便于统计提示词演进。
    
*   提交信息里写"为什么改"，正文写"改了什么、验证方式"。
    

### 5.4 忽略规则（.gitignore 模板）

```gitignore
# 工具私有目录与会话缓存
.claude/settings.local.json
.claude/cache/
.codex/sessions/
.workbuddy/cache/

# 密钥与环境
.env
.env.local

* .pem

secrets/

# 过程产物（保留目录占位）
runs/*
!runs/.gitkeep

# 大数据与二进制（改走 LFS 或对象存储）
data/raw/

* .parquet


* .zip


# 系统
.DS_Store
Thumbs.db
```

### 5.5 大文件与敏感配置

| 场景 | 方案 | 要点 |
| --- | --- | --- |
| 大数据集/模型/媒体 | Git LFS（git lfs track "\*.parquet"）或对象存储 + 登记表 | 仓库只留 data/registry.md 指针（URL、大小、校验和） |
| API 密钥 / token | .env.local（ignore）+ .env.example（入库，仅变量名）；或 sops / git-crypt 加密入库 | 任何配置文件只允许 ${VAR} 引用 |
| 一次性导出报表 | runs/（ignore） | 需要留档的移动到 docs/ 或云盘并在 registry 登记 |
| 会话历史 | 不入库 | 结论沉淀到 .agents/，原文留在工具私有空间 |

**红线检查**：CI 或 pre-commit 加 gitleaks 扫描，任何 commit 出现 sk-、AKIA、Bearer 开头字符串直接拒绝。

---

## 六、上下文加载机制

### 6.1 各工具上下文加载点对比

| 加载点 | Claude Code | Codex CLI | WorkBuddy | Cursor |
| --- | --- | --- | --- | --- |
| 项目规范文件 | CLAUDE.md（支持 @file 引用） | AGENTS.md | 项目记忆 / .workbuddy/ | .cursor/rules/\*.mdc |
| 用户级全局 | ~/.claude/CLAUDE.md | ~/.codex/AGENTS.md | 云端画像 + ~/.workbuddy/ | 全局 rules |
| 记忆机制 | auto memory / # 记忆命令 | 会话续接（resume） | 三层记忆（云端画像 / 用户级 MEMORY.md / 项目日志） | Memories |
| 按需加载 | Read/Glob/Grep 按需读文件 | 同左 + plan 模式 | conversation\_search 历史检索 | @codebase 索引 |

### 6.2 分层加载与优先级

上下文是稀缺资源，按"**规范 → 记忆 → 档案 → 原文**"四层递进，越靠后越按需：

```text
P0 常驻（每轮必载，<2K 字）
 └─ AGENTS.md 精简版：目录地图 + 硬约束 + 指针
P1 常驻精简（<4K 字）
 └─ .agents/memory/MEMORY.md 长期结论
P2 按需注入（任务相关才读）
 └─ sessions/ 最近摘要、plans/ 相关方案、skill 的 SKILL.md
P3 检索式（明确需要才读）
 └─ daily 日志、源代码、数据文件
```

**控制手段**：

*   AGENTS.md 控制在 2000 字内，详细内容拆到 docs/，正文用相对链接；
    
*   MEMORY.md 设上限并滚动精炼（见 4.4）；
    
*   技能只靠 SKILL.md 的 description 触发，正文 P2 加载，避免全量技能常驻；
    
*   长文档先读大纲（标题列表）再定位章节，禁止动辄全文进上下文；
    
*   工具会话过长时主动"结算"：落一份 session 摘要 + 新开会话，等于上下文 GC。
    

### 6.3 AGENTS.md 中的加载声明示例

```markdown
## 上下文加载约定
1. 启动即读：本文件 + .agents/memory/MEMORY.md
2. 涉及历史任务：按日期倒序读 .agents/sessions/ 最近 3 份，不读原文
3. 涉及技能：只读对应 assets/skills/<name>/SKILL.md，再按需读其正文
4. 涉及数据：先读 data/registry.md 索引，再取实际文件
5. 禁止一次性读取 runs/ 全目录
```
---

## 七、规范约定（AGENT.md / .agents/ 目录与行业实践）

### 7.1 AGENTS.md 的作用与编写要点

**作用**：AGENTS.md 是事实上的跨工具项目规范标准——OpenAI Codex 原生读取，Cursor、多家 CLI 及 Agent 框架均已跟进兼容（agents.md 社区规范）。它是 Agent 进入项目后读到的"第一份文件"，等于给所有工具下发的同一份员工手册。

**编写要点**（建议结构）：

```markdown
# AGENTS.md —— <项目名>

## 项目是什么（3 行以内）
## 目录地图（2.2 目录树的精简版 + 各目录一句话）
## 硬约束（必须遵守）
- 密钥只允许 ${VAR} 引用，禁止写明文
- 修改 assets/ 必须单独 commit，type 用 skill/tool/prompt
## 工作流约定
- 会话结束：写 .agents/sessions/ 摘要
- 跨工具交接：走 .agents/handoff/
- 第三次重复的操作必须沉淀为 skill
## 上下文加载约定（见 6.3）
## 常见坑（top 3 即可，多了没人看）
```

**要点总结**：

*   **短**：全文 ≤ 2000 字，细节外链；
    
*   **可执行**：写"做什么/不做什么"，不写愿景；
    
*   **带指针**：每个主题给出文件路径，让 Agent 顺藤摸瓜；
    
*   **版本化**：随代码一起 PR 评审，修订要留 commit 记录。
    

### 7.2 .agents/ 目录的使用方式

*   定位：**跨工具协同的工作台**，非任何单一工具私有（区别于 .claude/、.codex/）。
    
*   读写规则：所有工具均遵循"写摘要、不写原文；写结论、注明来源与日期"。
    
*   生命周期：memory/ 长期滚动；sessions/、plans/、handoff/ 季度归档到 docs/archive/ 或删除。
    
*   若多个项目需要共享记忆，可在各自 AGENTS.md 里声明"同时读 ~/agent-assets/shared-memory/"。
    

### 7.3 已有的行业约定与社区实践

| 约定 / 实践 | 出处 | 与本方案的关系 |
| --- | --- | --- |
| AGENTS.md 规范 | OpenAI Codex 采用，agents.md 社区推广；Cursor、Gemini CLI、多家框架兼容 | 作为项目规范单一事实源；CLAUDE.md 等做一行适配引用 |
| CLAUDE.md | Anthropic Claude Code | CLAUDE.md 首行 @AGENTS.md 引入公共约定 |
| SKILL.md 技能标准 | Anthropic Agent Skills（目录 + SKILL.md：name/description/正文），已被多工具采纳 | assets/skills/ 直接按此标准组织 |
| MCP（Model Context Protocol） | Anthropic 开放协议，各大工具均支持 | .mcp.json 项目级清单 + assets/mcp/registry.md 登记表 |
| .cursor/rules | Cursor 的 .mdc 规则文件（支持 always/auto-attach 等） | 规则正文引用 AGENTS.md 摘要，避免双份维护 |
| Conventional Commits | 社区通用提交规范 | 扩展 skill/tool/prompt type（见 5.3） |
| ADR（决策记录） | 架构决策记录实践 | docs/adr/ 沉淀重要架构/流程决策 |
| GEMINI.md / 通用 .md | Gemini CLI 等 | 同 CLAUDE.md 思路：薄适配层引用单一事实源 |
| 记忆分层实践 | 各工具记忆功能（WorkBuddy 三层记忆、Claude auto-memory 等） | 本方案以 .agents/memory/ 统一为跨工具共享层 |

---

## 八、落地检查清单与快速起步

### 8.1 检查清单

*   [ ] 仓库根有 AGENTS.md（≤2000 字，含目录地图与硬约束）
    
*   [ ] CLAUDE.md / .cursor/rules 等均只做引用，无双份规范
    
*   [ ] assets/ 四类资产目录齐备，每个 skill 有 SKILL.md，每个 tool 有 README
    
*   [ ] .mcp.json 无明文密钥，assets/mcp/registry.md 已登记全部 server
    
*   [ ] .agents/ 协同区就绪：memory / sessions / plans / tasks / handoff
    
*   [ ] .gitignore 覆盖密钥、runs/、工具私有缓存
    
*   [ ] pre-commit / CI 接入 gitleaks 密钥扫描
    
*   [ ] 大文件走 LFS 或对象存储，data/registry.md 有索引
    
*   [ ] 团队约定：会话结束写摘要、跨工具走 handoff、三次重复即沉淀 skill
    

### 8.2 最小起步路径（第一周）

1.  git init → 建目录骨架（空目录放 .gitkeep）；
    
2.  写 500 字版 AGENTS.md（只有目录地图 + 3 条硬约束）；
    
3.  把手头最常用的 3 个 prompt、1 个技能搬进 assets/；
    
4.  用一周，每天收工时让 Agent 写 .agents/memory/daily/ 日记；
    
5.  周末精炼 daily → MEMORY.md，把重复了 3 次的流程沉淀成第一个 skill，提交 PR。
    

> 核心心法：**结构先行、薄规范、勤沉淀、只写一份**。目录和约定是给 Agent 的路标，资产库是复利的本金，Git 是这一切的保险。