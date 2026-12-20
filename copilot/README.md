# Copilot 工具箱（公司电脑版）

给公司电脑上的 **VS Code + GitHub Copilot**（Copilot harness，Assisted 审批，没有 MCP）挑好的技能、设置和护栏。不是整个 repo 搬过来，而是一个个挑出来、分好类，每一项都有可以直接贴给 Copilot 的安装提示词。

> **怎么用这份文档：** 先看下面 4 张图，再看清单表挑你要的，然后打开 **[INSTALL.md](INSTALL.md)** 一项一项复制提示词给 Copilot。

| 图例 | 意思 |
|---|---|
| ⭐ | 推荐，建议都装 |
| 🧩 | 可选，按需装 |
| 🎤 | 演示 / 汇报用 |
| 🛠 | 设置和护栏 |
| 🤖 | 自定义 Agent（在 Chat 顶部下拉选） |
| ✍️ | 我为你写的（不是从别处复制的） |

## 1. 东西装到哪里

```mermaid
flowchart LR
  subgraph GH["📦 GitHub：playground/copilot"]
    A1["🛠 setup/settings.user.jsonc"]
    A2["🛠 setup/copilot-instructions.md"]
    A4["🤖 setup/agents/"]
    A5["⭐🧩🎤 skills/"]
  end
  subgraph PC["💻 公司电脑（C:\Users\你）"]
    B1["VS Code 用户 settings.json"]
    B2[".copilot\copilot-instructions.md"]
    B4[".copilot\agents\"]
    B5[".copilot\skills\技能名\"]
  end
  A1 -->|合并| B1
  A2 -->|复制| B2
  A4 -->|复制| B4
  A5 -->|挑着复制| B5
```

全部放在你的**用户目录**，不会进公司代码仓库，也不用每个 repo 配一遍。

## 2. 安装顺序

```mermaid
flowchart TD
  S0["0️⃣ 把这个 repo 下载 / 解压到 C:\dev\playground"] --> S1["1️⃣ 🛠 合并设置：少弹窗"]
  S1 --> S2["2️⃣ 🛠 全局指令：只用编辑工具改文件"]
  S2 --> S3["3️⃣ 🛠 测试：终端写文件会弹确认<br/>（hooks 被公司禁用，用这个替代）"]
  S3 --> S4["4️⃣ ⭐ 推荐技能：一条提示词全装"]
  S4 --> S5["5️⃣ 🤖 Implementer / Reviewer / Planner"]
  S5 --> S6["6️⃣ 🎤 装 3 个扩展 + 演示技能"]
  S6 --> S7["7️⃣ 🧩 可选技能：用到再装"]
  S7 --> S8(["✅ 新开 Chat，输入 / 能看到技能名"])
```

## 3. 日常开发怎么串起来

```mermaid
flowchart TD
  T(["📝 新任务"]) --> P{"改动超过 1-2 个文件？"}
  P -- 是 --> WP["⭐ writing-plans<br/>或 🤖 Planner"]
  P -- 否 --> IMP
  WP --> IMP["🤖 Implementer 改代码<br/>没有终端，只能用编辑工具<br/>→ Keep/Undo 箭头一直在"]
  IMP --> DB{"动了 SQL / 表结构？"}
  DB -- 是 --> DBC["⭐ db-change<br/>⭐ postgresql-code-review"]
  DB -- 否 --> TEST
  DBC --> TEST["切回默认 Agent 跑测试<br/>⭐ java-build-test<br/>⭐ java-junit<br/>（终端写文件会弹确认 → 点 Skip）"]
  TEST --> OK{"测试通过？"}
  OK -- 否 --> DBG["⭐ systematic-debugging"]
  DBG --> IMP
  OK -- 是 --> VER["⭐ verification-before-completion"]
  VER --> RG["⭐ review-guide<br/>或 🤖 Reviewer"]
  RG --> GL["👀 你在 GitLens 里按风险顺序审"]
  GL -- 要改 --> IMP
  GL -- 满意 --> GC["⭐ git-commit"]
  GC --> HO["⭐ /handoff<br/>（对话太长、要换会话时）"]
```

## 4. 演示 / 汇报怎么做

```mermaid
flowchart TD
  S(["🎤 要做 Demo / 分享 / 汇报"]) --> TP["🎤 demotime-talk-plan<br/>定结构和时间"]
  TP --> Q{"观众在哪看？"}
  Q -- "我在 VS Code 里现场讲" --> SL["🎤 demotime-slides"]
  SL --> CD["🎤 demotime-code-demo<br/>脚本化现场写代码"]
  CD --> TH["🎤 demotime-slide-theme（可选）"]
  TH --> RUN["▶️ Demo Time 扩展放映"]
  Q -- "要发 PPT / PDF" --> MD["🎤 marp-deck"]
  MD --> EX["▶️ Marp 扩展导出 .pptx"]
  Q -- "带人读代码 / 讲 PR" --> CT["🎤 code-tour"]
  CT --> CTX["▶️ CodeTour 扩展播放"]
```

## 5. 全部清单一览

```mermaid
mindmap
  root((Copilot 工具箱))
    🛠 设置
      settings 少弹窗
      全局指令
      终端写文件要确认
      🤖 Implementer
      🤖 Reviewer
      🤖 Planner
    ⭐ 推荐
      writing-plans
      systematic-debugging
      java-build-test
      db-change
      java-junit
      postgresql-code-review
      verification-before-completion
      review-guide
      receiving-code-review
      git-commit
      handoff
    🧩 可选
      test-driven-development
      executing-plans
      requesting-code-review
      brainstorming
      grilling
      pr
      diagnosing-bugs
      java-debugging
      java-diagnostics
      java-upgrade
      javax-to-jakarta-migration
      java-testcontainers
      sql-code-review
      postgresql-optimization
      security-review
      refactor-plan
      bug-reproduction-brief
      test-gap-audit
      code-simplification
      documentation-and-adrs
    🎤 演示
      demotime-talk-plan
      demotime-slides
      demotime-code-demo
      demotime-slide-theme
      marp-deck
      code-tour
```

## 6. 详细表

点技能名直接跳到 INSTALL.md 里它的安装提示词。

### 🛠 设置和护栏（先装）

| 项目 | 干什么 | 解决你哪个问题 | 文件 |
|---|---|---|---|
| [设置](INSTALL.md#1-settings) | 读其他 repo 不再弹窗；工作区内编辑自动通过，`.env` / 配置文件仍要确认；`git status` 等只读命令免确认；**终端写文件（`sed -i`、`Set-Content`、`> X.java`、`git commit/push`…）每次都要你确认** | 弹窗太多；Keep/Undo 消失 | `setup/settings.user.jsonc` |
| [全局指令](INSTALL.md#2-instructions) | 告诉 Copilot：只用编辑工具改文件、不擅自 commit、Maven 只走 Nexus、SQL 必须参数绑定 | Keep/Undo 消失；乱改 | `setup/copilot-instructions.md` |
| [终端写文件测试](INSTALL.md#3-terminal-guard) | 验证上面的设置生效：终端写文件会弹确认，你点 Skip 让它改用编辑工具 | 代替被禁用的 hook | — |
| [🤖 Implementer](INSTALL.md#5-agents) | **没有终端工具**的写代码 Agent，只能用编辑工具改 → 每个改动都在 Keep/Undo 里。跑测试时切回默认 Agent | Keep/Undo 消失（根治） | `setup/agents/implementer.agent.md` |
| ~~no-shell-edits hook~~ | ⛔ 你们公司禁用了 hooks。文件留着，以后开放了再用（见 INSTALL 附录） | — | `setup/hooks/` |
| [🤖 Reviewer](INSTALL.md#5-agents) | 只读审查 Agent：按严重程度列问题，告诉你 GitLens 里先看哪 | 代码审查 | `setup/agents/reviewer.agent.md` |
| [🤖 Planner](INSTALL.md#5-agents) | 只读规划 Agent：调研代码后出计划，不动文件 | 大任务先规划 | `setup/agents/planner.agent.md` |

### ⭐ 推荐技能（日常开发）

| 技能 | 干什么 | 什么时候用 | 来源 |
|---|---|---|---|
| [`writing-plans`](INSTALL.md#writing-plans) | 多步骤任务先写一份分步计划（改哪些文件、每步怎么测），你点头后再写代码。 | 任何超过一两个文件的需求。 | [obra/superpowers](https://github.com/obra/superpowers) |
| [`systematic-debugging`](INSTALL.md#systematic-debugging) | 四步找根因：复现 → 收集证据 → 假设 → 验证，禁止“先改改试试”。 | 测试失败、报错、行为不对。 | [obra/superpowers](https://github.com/obra/superpowers) |
| [`java-build-test`](INSTALL.md#java-build-test) | Maven 编译 / 跑单个测试类或方法 / 读 surefire 报告。只走内部 Nexus，禁止改 settings.xml、禁止 -DskipTests。 | 要编译、跑测试、看构建为什么挂。 | ✍️ 为你写的 |
| [`db-change`](INSTALL.md#db-change) | JDBC + PostgreSQL 改动规范：参数绑定、事务、BigDecimal、Flyway/Liquibase 迁移、CONCURRENTLY 建索引、回滚方案。 | 改 SQL、DAO、迁移脚本、表结构。 | ✍️ 为你写的 |
| [`java-junit`](INSTALL.md#java-junit) | JUnit 5 + AssertJ + Mockito 写测试的规范：参数化、嵌套测试、Mock 规则、固定时间和随机数。 | 写测试、修测试、补测试。 | [github/awesome-copilot](https://github.com/github/awesome-copilot) |
| [`postgresql-code-review`](INSTALL.md#postgresql-code-review) | 专门审 PostgreSQL：JSONB、数组、索引、函数、反模式。 | 改了 SQL 想让它先审一遍。 | [github/awesome-copilot](https://github.com/github/awesome-copilot) |
| [`verification-before-completion`](INSTALL.md#verification-before-completion) | 说“完成 / 修好了”之前必须跑验证命令并贴结果，没有证据不许宣布成功。 | 自动触发；每个任务收尾时。 | [obra/superpowers](https://github.com/obra/superpowers) |
| [`review-guide`](INSTALL.md#review-guide) | 给你一份 GitLens 审查路线：按风险排序的文件表、先看哪几行、看起来不该改的东西、缺的测试、建议怎么拆 commit。只读。 | Copilot 改完代码、你准备审之前。 | ✍️ 为你写的 |
| [`receiving-code-review`](INSTALL.md#receiving-code-review) | 收到 review 意见时先核实再改，不盲目照做，不确定就问。 | 你把同事的 PR 评论贴给它的时候。 | [obra/superpowers](https://github.com/obra/superpowers) |
| [`git-commit`](INSTALL.md#git-commit) | 看 diff、按主题拆分、写 Conventional Commit 并提交。不 push、不改历史。 | 你说“帮我 commit”的时候（只在你明确要求时）。 | [github/awesome-copilot](https://github.com/github/awesome-copilot) |
| [`handoff`](INSTALL.md#handoff) | 把当前对话压缩成交接文档（存到临时目录），新开会话接着干，不怕上下文太长。 | 只能手动 /handoff 调用；对话太长或要换会话时。（只能手动 `/` 调用） | [mattpocock/skills](https://github.com/mattpocock/skills) |

### 🧩 可选技能（按需）

| 技能 | 干什么 | 什么时候用 | 来源 |
|---|---|---|---|
| [`test-driven-development`](INSTALL.md#test-driven-development) | 严格 TDD：先写失败的测试，再写实现，再重构。 | 想强制测试先行的时候。会让每个改动都变慢一点。 | [obra/superpowers](https://github.com/obra/superpowers) |
| [`executing-plans`](INSTALL.md#executing-plans) | 按 writing-plans 写好的计划一步一步执行，每步完成打勾。 | 已有计划文件，想按部就班实现。 | [obra/superpowers](https://github.com/obra/superpowers) |
| [`requesting-code-review`](INSTALL.md#requesting-code-review) | 让一个子代理以“新眼光”审查刚写完的代码。 | 大功能做完、合并前。 | [obra/superpowers](https://github.com/obra/superpowers) |
| [`brainstorming`](INSTALL.md#brainstorming) | 动手前先和你来回讨论需求和设计。⚠ 描述写得很激进，几乎所有任务都会触发它，装了可能嫌烦。 | 需求很模糊、要做设计的时候。 | [obra/superpowers](https://github.com/obra/superpowers) |
| [`grilling`](INSTALL.md#grilling) | 连环追问你的方案，每轮给出建议答案，直到所有决策都定下来。 | 想压力测试一个设计或决定。 | [mattpocock/skills](https://github.com/mattpocock/skills) |
| [`pr`](INSTALL.md#pr) | PR 描述模板：摘要图、前后证据、合并风险（单向门/双向门、影响范围）。 | 写 PR 描述。 | [mattpocock/skills](https://github.com/mattpocock/skills) |
| [`diagnosing-bugs`](INSTALL.md#diagnosing-bugs) | 难缠 bug / 性能回退的诊断循环。和 systematic-debugging 功能重叠，二选一。 | 间歇性、性能类问题。 | [mattpocock/skills](https://github.com/mattpocock/skills) |
| [`java-debugging`](INSTALL.md#java-debugging) | JDWP 远程调试、VS Code attach、调试 Maven 测试、读堆栈。 | 需要真正断点调试的时候。 | [github/awesome-copilot](https://github.com/github/awesome-copilot) |
| [`java-diagnostics`](INSTALL.md#java-diagnostics) | JVM 运行时诊断：jcmd、jstack、jmap、JFR、GC 日志。 | CPU 高、内存泄漏、卡死。 | [github/awesome-copilot](https://github.com/github/awesome-copilot) |
| [`java-upgrade`](INSTALL.md#java-upgrade) | 升级 JDK（11→17→21→25）并用上新特性。 | 要升 Java 版本时。 | [github/awesome-copilot](https://github.com/github/awesome-copilot) |
| [`javax-to-jakarta-migration`](INSTALL.md#javax-to-jakarta-migration) | javax.* → jakarta.* 命名空间迁移（你在用 Jakarta WS-RS，可能用得上）。 | 迁移旧的 javax 代码。 | [github/awesome-copilot](https://github.com/github/awesome-copilot) |
| [`java-testcontainers`](INSTALL.md#java-testcontainers) | 用 Testcontainers 跑真 Postgres 的集成测试。⚠ 需要 Docker，公司电脑上可能没有。 | 写数据库集成测试且有 Docker。 | [github/awesome-copilot](https://github.com/github/awesome-copilot) |
| [`sql-code-review`](INSTALL.md#sql-code-review) | 通用 SQL 审查：注入、可维护性、性能（适用所有数据库）。 | 非 Postgres 的 SQL，或想要更宽泛的审查。 | [github/awesome-copilot](https://github.com/github/awesome-copilot) |
| [`postgresql-optimization`](INSTALL.md#postgresql-optimization) | Postgres 进阶特性和优化：JSONB、数组、范围类型、索引策略。 | 查询慢、想用 Postgres 特有功能。 | [github/awesome-copilot](https://github.com/github/awesome-copilot) |
| [`security-review`](INSTALL.md#security-review) | 像安全研究员一样追踪数据流找漏洞，不只是模式匹配。 | 提交前做一次安全检查。 | [github/awesome-copilot](https://github.com/github/awesome-copilot) |
| [`refactor-plan`](INSTALL.md#refactor-plan) | 多文件重构前先出计划并等你确认。 | 大重构。 | [github/awesome-copilot](https://github.com/github/awesome-copilot) |
| [`bug-reproduction-brief`](INSTALL.md#bug-reproduction-brief) | 把模糊的 bug 报告变成最小可复现步骤，再谈修复。 | QA / 用户报的 bug 描述不清楚。 | [github/awesome-copilot](https://github.com/github/awesome-copilot) |
| [`test-gap-audit`](INSTALL.md#test-gap-audit) | 只读审计：哪些重要代码路径没测、测得弱、测试过时。 | 想知道测试覆盖哪里最薄弱。 | [github/awesome-copilot](https://github.com/github/awesome-copilot) |
| [`code-simplification`](INSTALL.md#code-simplification) | 在不改行为的前提下简化代码。 | 代码能跑但太绕。 | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) |
| [`documentation-and-adrs`](INSTALL.md#documentation-and-adrs) | 写架构决策记录（ADR）和文档。 | 做了重要技术决定要留档。 | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) |

### 🎤 演示 / 汇报技能

| 技能 | 干什么 | 什么时候用 | 来源 |
|---|---|---|---|
| [`demotime-talk-plan`](INSTALL.md#demotime-talk-plan) | 规划一次演讲 / Demo：哪些放幻灯片、哪些现场演示、时间怎么分。 | 要做 Demo 或分享会，先定结构。 | [estruyf/vscode-demo-time](https://github.com/estruyf/vscode-demo-time) |
| [`demotime-slides`](INSTALL.md#demotime-slides) | 写 Demo Time 的 Markdown 幻灯片，在 VS Code 里直接放映。 | 在 VS Code 里讲，不需要 PPT 文件。 | [estruyf/vscode-demo-time](https://github.com/estruyf/vscode-demo-time) |
| [`demotime-code-demo`](INSTALL.md#demotime-code-demo) | 把现场写代码脚本化：一步一步插入代码、高亮、跑命令，不会手滑。 | 要现场演示改代码。 | [estruyf/vscode-demo-time](https://github.com/estruyf/vscode-demo-time) |
| [`demotime-slide-theme`](INSTALL.md#demotime-slide-theme) | 给 Demo Time 幻灯片做主题配色。 | 想让幻灯片好看点、统一风格。 | [estruyf/vscode-demo-time](https://github.com/estruyf/vscode-demo-time) |
| [`marp-deck`](INSTALL.md#marp-deck) | 写 Marp Markdown 幻灯片，可以导出成 .pptx / PDF 发给别人。 | 需要 PPT 文件发邮件或在会议室放。 | ✍️ 为你写的 |
| [`code-tour`](INSTALL.md#code-tour) | 生成 CodeTour 导览：一步一步跳到具体文件和行号讲解代码。适合新人入门和 PR 讲解。（自带的 Python 校验脚本可不用） | 给同事讲一段代码 / 一个 PR。 | [github/awesome-copilot](https://github.com/github/awesome-copilot) |

### 🎤 需要装的 VS Code 扩展

| 扩展 | ID | 用途 |
|---|---|---|
| Demo Time | `eliostruyf.vscode-demo-time` | 演示 / 幻灯片放映（demotime-* 技能需要它） |
| Marp for VS Code | `marp-team.marp-vscode` | 预览 Marp 幻灯片、导出 .pptx / PDF（marp-deck 需要它） |
| CodeTour | `vsls-contrib.codetour` | 播放 code-tour 生成的 .tour 导览 |

> 如果公司电脑的扩展市场被锁，先问 IT 能不能装这 3 个，再装演示类技能。

## 7. 没挑进来的，为什么

| 东西 | 原因 |
|---|---|
| Anthropic pptx / docx / xlsx 技能 | 许可证是专有的，只限 Anthropic 自家产品里用，不能拿到公司 Copilot 里。 |
| mattpocock code-review | 依赖他自己的 issue-tracker 初始化（/setup-matt-pocock-skills），独立用不了。 |
| mattpocock git-guardrails-claude-code | 只适用于 Claude Code 的 hook 格式；而且你们公司禁用了 hooks。 |
| awesome-copilot tool-guardian hook | 你们公司禁用了 hooks；而且它是纯 bash 脚本，Windows 上跑不了。 |
| superpowers 的 subagent / worktree 类技能 | 依赖子代理并行和 git worktree，在你的环境里收益低、坑多。 |
| 整套 awesome-copilot（477 个技能） | 装太多相互重叠的技能会让模型乱选；只挑了和 Java / Postgres / 审查 / 演示相关的。 |

## 8. 来源和许可证

每个复制来的技能文件夹里都有 `LICENSE.txt`（原许可证）和 `SOURCE.md`（原地址和 commit），内容未修改。

| 来源 | 许可证 | 用了哪些 |
|---|---|---|
| [obra/superpowers](https://github.com/obra/superpowers) | MIT | `writing-plans`, `systematic-debugging`, `verification-before-completion`, `receiving-code-review`, `test-driven-development`, `executing-plans`, `requesting-code-review`, `brainstorming` |
| [mattpocock/skills](https://github.com/mattpocock/skills) | MIT | `handoff`, `grilling`, `pr`, `diagnosing-bugs` |
| [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | MIT | `code-simplification`, `documentation-and-adrs` |
| [github/awesome-copilot](https://github.com/github/awesome-copilot) | MIT | `java-junit`, `postgresql-code-review`, `git-commit`, `java-debugging`, `java-diagnostics`, `java-upgrade`, `javax-to-jakarta-migration`, `java-testcontainers`, `sql-code-review`, `postgresql-optimization`, `security-review`, `refactor-plan`, `bug-reproduction-brief`, `test-gap-audit`, `code-tour` |
| [estruyf/vscode-demo-time](https://github.com/estruyf/vscode-demo-time) | Apache-2.0 | `demotime-talk-plan`, `demotime-slides`, `demotime-code-demo`, `demotime-slide-theme` |

## 文件夹结构

```text
copilot/
├── README.md            ← 你在看的这份（图 + 表）
├── INSTALL.md           ← 每一项的 Copilot 提示词
├── setup/
│   ├── settings.user.jsonc
│   ├── copilot-instructions.md
│   ├── hooks/           ⛔ 公司禁用 hooks，先不用（INSTALL 附录）
│   └── agents/          implementer / reviewer / planner
└── skills/
    ├── recommended/     ⭐ 11 个
    ├── optional/        🧩 20 个
    └── presentations/   🎤 6 个
```
