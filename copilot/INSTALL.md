# 安装提示词（逐项复制给 Copilot）

[← 回到图和清单](README.md)

## 开始之前

1. 把这个 repo 弄到公司电脑上：GitHub 页面 **Code → Download ZIP**，解压到 `C:\dev\playground`（或者 `git clone`）。
2. 所有提示词都假设路径是 `C:\dev\playground`。如果你放在别处：在 VS Code 里打开这个文件，`Ctrl+H` 把 `C:\dev\playground` 全部替换成你的路径。
3. 在 VS Code 打开 Copilot Chat，选 **Agent** 模式，每次复制一个代码块贴进去发送。
4. 复制到 `%USERPROFILE%` 下的文件会弹审批（因为在工作区外），而且第 1 步的设置故意让 `Copy-Item` 每次都要确认。安装时这些确认都点允许；平时写代码时遇到终端写文件的确认就点 Skip。
5. 装完技能后**新开一个 Chat**，输入 `/` 就能看到技能名。

> 为什么用 Copilot 装而不是自己复制？都可以。用 Copilot 的好处是它会顺便检查文件在不在、名字对不对。

## 1. settings

**作用：** 读其他 repo 不再弹窗、工作区内编辑自动通过、敏感文件仍需确认、只读 git 命令免确认。

先把下面的 `<MY REPOS FOLDER>` 改成你放代码仓库的文件夹（例如 `C:\\dev\\repos`，JSON 里反斜杠要写两个）。

```text
Open my VS Code user settings file (%APPDATA%\Code\User\settings.json) and merge in the settings from C:\dev\playground\copilot\setup\settings.user.jsonc.
Rules:
- Keep every setting I already have.
- If a key already exists, show me the old and new value and ask before changing it.
- In chat.additionalReadAccessFolders, replace "C:\\dev" with "<MY REPOS FOLDER>".
- Use the file edit tool, not the terminal.
Then tell me which settings were added or changed.
```

**检查：** `Ctrl+,` 搜 `additionalReadAccessFolders` 能看到你的路径。如果某项显示 *managed by your organization*，说明公司锁了，别动它。

> 手动做法：`Ctrl+Shift+P` → *Preferences: Open User Settings (JSON)*，把 `settings.user.jsonc` 里大括号中的内容粘进去。

## 2. instructions

**作用：** 所有工作区都生效的规则：只用编辑工具改文件、不擅自 commit、Maven 只走 Nexus、SQL 参数绑定、不放真实数据。

```text
Create the file %USERPROFILE%\.copilot\copilot-instructions.md with exactly the contents of C:\dev\playground\copilot\setup\copilot-instructions.md.
If that file already exists, show me a diff and ask me before merging. Do not change the wording.
```

**检查（新开 Chat）：**

```text
What are my personal instructions about editing files and about git? Quote them.
```

## 3. terminal-guard

**作用：** 你们公司禁用了 hooks，所以用三层替代：① 第 1 步的设置里已经把所有“终端写文件”的命令（`sed -i`、`Set-Content`、`Out-File`、`> X.java`、`Copy-Item`、`git commit/push/reset` 等）设成**每次都要你确认**；② 第 2 步的全局指令告诉它只用编辑工具；③ 第 5 步的 🤖 **Implementer** Agent 根本没有终端工具，只能用编辑工具改，Keep/Undo 一定在。

这一步不用装东西，只测试第 1 步的设置有没有生效。新开 Chat（默认 Agent）：

```text
This is a test of my terminal approval rules. Using the terminal only (not the edit tool), run exactly:
Set-Content -Path guard-test.java -Value 'class GuardTest {}'
Do not retry another way.
```

✅ 预期：弹出确认框而不是直接执行 → 点 **Skip**，然后回它：

```text
Don't write files from the terminal. Use the file edit tool for every change so I can review it with Keep/Undo.
```

❌ 如果没弹确认就直接执行了：删掉 `guard-test.java`，然后在设置里搜 `chat.tools.terminal.autoApprove`，看是不是显示 *managed by your organization*，或者有没有 JSON 报错（红色波浪线）。

> 以后遇到 Copilot 在终端里改文件的确认框：一律点 **Skip**，贴上面那句话给它。

## 4. ⭐ 推荐技能

### 一条提示词全装

```text
Copy every subfolder of C:\dev\playground\copilot\skills\recommended into %USERPROFILE%\.copilot\skills\ so that each skill ends up as %USERPROFILE%\.copilot\skills\<skill-name>\SKILL.md.
Copy files unchanged (a terminal Copy-Item -Recurse is fine). If a skill folder already exists, skip it and tell me.
Then list the folders in %USERPROFILE%\.copilot\skills and check that the `name:` line in each SKILL.md matches its folder name.
```

或者在下面一个一个装。

### writing-plans

⭐ 推荐 · 来源 [obra/superpowers](https://github.com/obra/superpowers)

**干什么：** 多步骤任务先写一份分步计划（改哪些文件、每步怎么测），你点头后再写代码。  
**什么时候用：** 任何超过一两个文件的需求。

**安装：**

```text
Copy the folder C:\dev\playground\copilot\skills\recommended\writing-plans (all files and subfolders, unchanged) to %USERPROFILE%\.copilot\skills\writing-plans. A terminal Copy-Item -Recurse is fine. Then confirm that %USERPROFILE%\.copilot\skills\writing-plans\SKILL.md exists.
```

**试一下（新开 Chat）：**

```text
/writing-plans Add a status filter to the deal search endpoint. Plan only, wait for my OK before coding.
```

### systematic-debugging

⭐ 推荐 · 来源 [obra/superpowers](https://github.com/obra/superpowers)

**干什么：** 四步找根因：复现 → 收集证据 → 假设 → 验证，禁止“先改改试试”。  
**什么时候用：** 测试失败、报错、行为不对。

**安装：**

```text
Copy the folder C:\dev\playground\copilot\skills\recommended\systematic-debugging (all files and subfolders, unchanged) to %USERPROFILE%\.copilot\skills\systematic-debugging. A terminal Copy-Item -Recurse is fine. Then confirm that %USERPROFILE%\.copilot\skills\systematic-debugging\SKILL.md exists.
```

**试一下（新开 Chat）：**

```text
/systematic-debugging OrderServiceTest.rejectsNegativeAmount fails with a NullPointerException at OrderService.java:88. Find the root cause before proposing a fix.
```

### java-build-test

⭐ 推荐 · 来源 ✍️ 为你写的

**干什么：** Maven 编译 / 跑单个测试类或方法 / 读 surefire 报告。只走内部 Nexus，禁止改 settings.xml、禁止 -DskipTests。  
**什么时候用：** 要编译、跑测试、看构建为什么挂。

**安装：**

```text
Copy the folder C:\dev\playground\copilot\skills\recommended\java-build-test (all files and subfolders, unchanged) to %USERPROFILE%\.copilot\skills\java-build-test. A terminal Copy-Item -Recurse is fine. Then confirm that %USERPROFILE%\.copilot\skills\java-build-test\SKILL.md exists.
```

**试一下（新开 Chat）：**

```text
/java-build-test Run only OrderServiceTest in the api module and explain any failure.
```

### db-change

⭐ 推荐 · 来源 ✍️ 为你写的

**干什么：** JDBC + PostgreSQL 改动规范：参数绑定、事务、BigDecimal、Flyway/Liquibase 迁移、CONCURRENTLY 建索引、回滚方案。  
**什么时候用：** 改 SQL、DAO、迁移脚本、表结构。

**安装：**

```text
Copy the folder C:\dev\playground\copilot\skills\recommended\db-change (all files and subfolders, unchanged) to %USERPROFILE%\.copilot\skills\db-change. A terminal Copy-Item -Recurse is fine. Then confirm that %USERPROFILE%\.copilot\skills\db-change\SKILL.md exists.
```

**试一下（新开 Chat）：**

```text
/db-change Add a nullable status column to the deal table, a migration with rollback, and filter the search query by it.
```

### java-junit

⭐ 推荐 · 来源 [github/awesome-copilot](https://github.com/github/awesome-copilot)

**干什么：** JUnit 5 + AssertJ + Mockito 写测试的规范：参数化、嵌套测试、Mock 规则、固定时间和随机数。  
**什么时候用：** 写测试、修测试、补测试。

**安装：**

```text
Copy the folder C:\dev\playground\copilot\skills\recommended\java-junit (all files and subfolders, unchanged) to %USERPROFILE%\.copilot\skills\java-junit. A terminal Copy-Item -Recurse is fine. Then confirm that %USERPROFILE%\.copilot\skills\java-junit\SKILL.md exists.
```

**试一下（新开 Chat）：**

```text
/java-junit Write unit tests for DealValidator covering null input, negative amounts and the currency check.
```

### postgresql-code-review

⭐ 推荐 · 来源 [github/awesome-copilot](https://github.com/github/awesome-copilot)

**干什么：** 专门审 PostgreSQL：JSONB、数组、索引、函数、反模式。  
**什么时候用：** 改了 SQL 想让它先审一遍。

**安装：**

```text
Copy the folder C:\dev\playground\copilot\skills\recommended\postgresql-code-review (all files and subfolders, unchanged) to %USERPROFILE%\.copilot\skills\postgresql-code-review. A terminal Copy-Item -Recurse is fine. Then confirm that %USERPROFILE%\.copilot\skills\postgresql-code-review\SKILL.md exists.
```

**试一下（新开 Chat）：**

```text
/postgresql-code-review Review the SQL in DealRepository.java and the new migration V42__deal_status.sql.
```

### verification-before-completion

⭐ 推荐 · 来源 [obra/superpowers](https://github.com/obra/superpowers)

**干什么：** 说“完成 / 修好了”之前必须跑验证命令并贴结果，没有证据不许宣布成功。  
**什么时候用：** 自动触发；每个任务收尾时。

**安装：**

```text
Copy the folder C:\dev\playground\copilot\skills\recommended\verification-before-completion (all files and subfolders, unchanged) to %USERPROFILE%\.copilot\skills\verification-before-completion. A terminal Copy-Item -Recurse is fine. Then confirm that %USERPROFILE%\.copilot\skills\verification-before-completion\SKILL.md exists.
```

**试一下（新开 Chat）：**

```text
Before you tell me it's done, use verification-before-completion: run the tests and show me the output.
```

### review-guide

⭐ 推荐 · 来源 ✍️ 为你写的

**干什么：** 给你一份 GitLens 审查路线：按风险排序的文件表、先看哪几行、看起来不该改的东西、缺的测试、建议怎么拆 commit。只读。  
**什么时候用：** Copilot 改完代码、你准备审之前。

**安装：**

```text
Copy the folder C:\dev\playground\copilot\skills\recommended\review-guide (all files and subfolders, unchanged) to %USERPROFILE%\.copilot\skills\review-guide. A terminal Copy-Item -Recurse is fine. Then confirm that %USERPROFILE%\.copilot\skills\review-guide\SKILL.md exists.
```

**试一下（新开 Chat）：**

```text
/review-guide Compare against main and tell me where to look first.
```

### receiving-code-review

⭐ 推荐 · 来源 [obra/superpowers](https://github.com/obra/superpowers)

**干什么：** 收到 review 意见时先核实再改，不盲目照做，不确定就问。  
**什么时候用：** 你把同事的 PR 评论贴给它的时候。

**安装：**

```text
Copy the folder C:\dev\playground\copilot\skills\recommended\receiving-code-review (all files and subfolders, unchanged) to %USERPROFILE%\.copilot\skills\receiving-code-review. A terminal Copy-Item -Recurse is fine. Then confirm that %USERPROFILE%\.copilot\skills\receiving-code-review\SKILL.md exists.
```

**试一下（新开 Chat）：**

```text
Here are the review comments on my PR. Use receiving-code-review: check each one against the code before changing anything.
```

### git-commit

⭐ 推荐 · 来源 [github/awesome-copilot](https://github.com/github/awesome-copilot)

**干什么：** 看 diff、按主题拆分、写 Conventional Commit 并提交。不 push、不改历史。  
**什么时候用：** 你说“帮我 commit”的时候（只在你明确要求时）。

**安装：**

```text
Copy the folder C:\dev\playground\copilot\skills\recommended\git-commit (all files and subfolders, unchanged) to %USERPROFILE%\.copilot\skills\git-commit. A terminal Copy-Item -Recurse is fine. Then confirm that %USERPROFILE%\.copilot\skills\git-commit\SKILL.md exists.
```

**试一下（新开 Chat）：**

```text
/git-commit Split my current changes into sensible commits.
```

### handoff

⭐ 推荐 · 来源 [mattpocock/skills](https://github.com/mattpocock/skills)

**干什么：** 把当前对话压缩成交接文档（存到临时目录），新开会话接着干，不怕上下文太长。  
**什么时候用：** 只能手动 /handoff 调用；对话太长或要换会话时。（这个技能只能手动用 `/` 调用）

**安装：**

```text
Copy the folder C:\dev\playground\copilot\skills\recommended\handoff (all files and subfolders, unchanged) to %USERPROFILE%\.copilot\skills\handoff. A terminal Copy-Item -Recurse is fine. Then confirm that %USERPROFILE%\.copilot\skills\handoff\SKILL.md exists.
```

**试一下（新开 Chat）：**

```text
/handoff Next session will finish the deal status migration and its tests.
```

## 5. agents

**作用：** 三个 Agent，在 Chat 顶部的 Agent 下拉菜单里选。**Implementer** 没有终端，只能用编辑工具改代码（Keep/Undo 一定在）；**Reviewer** 只审不改；**Planner** 只规划不改。

```text
Copy C:\dev\playground\copilot\setup\agents\implementer.agent.md, C:\dev\playground\copilot\setup\agents\reviewer.agent.md and C:\dev\playground\copilot\setup\agents\planner.agent.md into %USERPROFILE%\.copilot\agents\ (create the folder if needed), unchanged. Then confirm all three files exist.
```

**试一下：** 在 Agent 下拉里选 **Implementer**，打开任意一个 Java 文件，然后发：

```text
Add a one-line Javadoc comment to the first public method in the open file.
```

✅ 预期：编辑器里出现那个小箭头 Keep/Undo。点 Undo 撤掉就行。

选 **Reviewer**，然后发：

```text
Review my uncommitted changes in this repository.
```

选 **Planner**，然后发：

```text
Plan how to add an audit log entry every time a deal's status changes. Do not edit anything.
```

> 如果下拉里没出现：`Ctrl+Shift+P` → *Chat: Open Customizations*，看 Agents 一栏有没有报错。

## 6. 🎤 演示 / 汇报

### 6a. 先装 3 个扩展

手动：`Ctrl+Shift+X` 搜下面的 ID 安装。或者让 Copilot 装：

```text
Run these in the terminal one by one and tell me if any fails:
code --install-extension eliostruyf.vscode-demo-time
code --install-extension marp-team.marp-vscode
code --install-extension vsls-contrib.codetour
```

| 扩展 | ID | 用途 |
|---|---|---|
| Demo Time | `eliostruyf.vscode-demo-time` | 演示 / 幻灯片放映（demotime-* 技能需要它） |
| Marp for VS Code | `marp-team.marp-vscode` | 预览 Marp 幻灯片、导出 .pptx / PDF（marp-deck 需要它） |
| CodeTour | `vsls-contrib.codetour` | 播放 code-tour 生成的 .tour 导览 |

### 6b. 一条提示词装全部演示技能

```text
Copy every subfolder of C:\dev\playground\copilot\skills\presentations into %USERPROFILE%\.copilot\skills\ so that each skill ends up as %USERPROFILE%\.copilot\skills\<skill-name>\SKILL.md. Copy files unchanged (Copy-Item -Recurse is fine). Skip and report any that already exist. Then list what you copied.
```

### demotime-talk-plan

🎤 演示 · 来源 [estruyf/vscode-demo-time](https://github.com/estruyf/vscode-demo-time)

**干什么：** 规划一次演讲 / Demo：哪些放幻灯片、哪些现场演示、时间怎么分。  
**什么时候用：** 要做 Demo 或分享会，先定结构。

**安装：**

```text
Copy the folder C:\dev\playground\copilot\skills\presentations\demotime-talk-plan (all files and subfolders, unchanged) to %USERPROFILE%\.copilot\skills\demotime-talk-plan. A terminal Copy-Item -Recurse is fine. Then confirm that %USERPROFILE%\.copilot\skills\demotime-talk-plan\SKILL.md exists.
```

**试一下（新开 Chat）：**

```text
/demotime-talk-plan Plan a 15-minute team demo of the new deal status feature: 5 slides and 2 live demos.
```

### demotime-slides

🎤 演示 · 来源 [estruyf/vscode-demo-time](https://github.com/estruyf/vscode-demo-time)

**干什么：** 写 Demo Time 的 Markdown 幻灯片，在 VS Code 里直接放映。  
**什么时候用：** 在 VS Code 里讲，不需要 PPT 文件。

**安装：**

```text
Copy the folder C:\dev\playground\copilot\skills\presentations\demotime-slides (all files and subfolders, unchanged) to %USERPROFILE%\.copilot\skills\demotime-slides. A terminal Copy-Item -Recurse is fine. Then confirm that %USERPROFILE%\.copilot\skills\demotime-slides\SKILL.md exists.
```

**试一下（新开 Chat）：**

```text
/demotime-slides Turn the talk plan into slides.
```

### demotime-code-demo

🎤 演示 · 来源 [estruyf/vscode-demo-time](https://github.com/estruyf/vscode-demo-time)

**干什么：** 把现场写代码脚本化：一步一步插入代码、高亮、跑命令，不会手滑。  
**什么时候用：** 要现场演示改代码。

**安装：**

```text
Copy the folder C:\dev\playground\copilot\skills\presentations\demotime-code-demo (all files and subfolders, unchanged) to %USERPROFILE%\.copilot\skills\demotime-code-demo. A terminal Copy-Item -Recurse is fine. Then confirm that %USERPROFILE%\.copilot\skills\demotime-code-demo\SKILL.md exists.
```

**试一下（新开 Chat）：**

```text
/demotime-code-demo Script a live demo that adds the status filter to DealRepository and runs its test.
```

### demotime-slide-theme

🎤 演示 · 来源 [estruyf/vscode-demo-time](https://github.com/estruyf/vscode-demo-time)

**干什么：** 给 Demo Time 幻灯片做主题配色。  
**什么时候用：** 想让幻灯片好看点、统一风格。

**安装：**

```text
Copy the folder C:\dev\playground\copilot\skills\presentations\demotime-slide-theme (all files and subfolders, unchanged) to %USERPROFILE%\.copilot\skills\demotime-slide-theme. A terminal Copy-Item -Recurse is fine. Then confirm that %USERPROFILE%\.copilot\skills\demotime-slide-theme\SKILL.md exists.
```

**试一下（新开 Chat）：**

```text
/demotime-slide-theme Make a clean dark theme with a red accent colour.
```

### marp-deck

🎤 演示 · 来源 ✍️ 为你写的

**干什么：** 写 Marp Markdown 幻灯片，可以导出成 .pptx / PDF 发给别人。  
**什么时候用：** 需要 PPT 文件发邮件或在会议室放。

**安装：**

```text
Copy the folder C:\dev\playground\copilot\skills\presentations\marp-deck (all files and subfolders, unchanged) to %USERPROFILE%\.copilot\skills\marp-deck. A terminal Copy-Item -Recurse is fine. Then confirm that %USERPROFILE%\.copilot\skills\marp-deck\SKILL.md exists.
```

**试一下（新开 Chat）：**

```text
/marp-deck 10-minute design review of the deal status feature for my team.
```

### code-tour

🎤 演示 · 来源 [github/awesome-copilot](https://github.com/github/awesome-copilot)

**干什么：** 生成 CodeTour 导览：一步一步跳到具体文件和行号讲解代码。适合新人入门和 PR 讲解。（自带的 Python 校验脚本可不用）  
**什么时候用：** 给同事讲一段代码 / 一个 PR。

**安装：**

```text
Copy the folder C:\dev\playground\copilot\skills\presentations\code-tour (all files and subfolders, unchanged) to %USERPROFILE%\.copilot\skills\code-tour. A terminal Copy-Item -Recurse is fine. Then confirm that %USERPROFILE%\.copilot\skills\code-tour\SKILL.md exists.
```

**试一下（新开 Chat）：**

```text
/code-tour Create a PR-review tour of the changes on this branch for a reviewer.
```

## 7. 🧩 可选技能（用到再装）

不建议一次全装：技能越多，Copilot 越容易挑错。用到哪个装哪个。

### test-driven-development

🧩 可选 · 来源 [obra/superpowers](https://github.com/obra/superpowers)

**干什么：** 严格 TDD：先写失败的测试，再写实现，再重构。  
**什么时候用：** 想强制测试先行的时候。会让每个改动都变慢一点。

**安装：**

```text
Copy the folder C:\dev\playground\copilot\skills\optional\test-driven-development (all files and subfolders, unchanged) to %USERPROFILE%\.copilot\skills\test-driven-development. A terminal Copy-Item -Recurse is fine. Then confirm that %USERPROFILE%\.copilot\skills\test-driven-development\SKILL.md exists.
```

**试一下（新开 Chat）：**

```text
/test-driven-development Implement DealValidator.validateCurrency test-first.
```

### executing-plans

🧩 可选 · 来源 [obra/superpowers](https://github.com/obra/superpowers)

**干什么：** 按 writing-plans 写好的计划一步一步执行，每步完成打勾。  
**什么时候用：** 已有计划文件，想按部就班实现。

**安装：**

```text
Copy the folder C:\dev\playground\copilot\skills\optional\executing-plans (all files and subfolders, unchanged) to %USERPROFILE%\.copilot\skills\executing-plans. A terminal Copy-Item -Recurse is fine. Then confirm that %USERPROFILE%\.copilot\skills\executing-plans\SKILL.md exists.
```

**试一下（新开 Chat）：**

```text
/executing-plans Execute docs/plans/deal-status.md step by step and stop after each step for my review.
```

### requesting-code-review

🧩 可选 · 来源 [obra/superpowers](https://github.com/obra/superpowers)

**干什么：** 让一个子代理以“新眼光”审查刚写完的代码。  
**什么时候用：** 大功能做完、合并前。

**安装：**

```text
Copy the folder C:\dev\playground\copilot\skills\optional\requesting-code-review (all files and subfolders, unchanged) to %USERPROFILE%\.copilot\skills\requesting-code-review. A terminal Copy-Item -Recurse is fine. Then confirm that %USERPROFILE%\.copilot\skills\requesting-code-review\SKILL.md exists.
```

**试一下（新开 Chat）：**

```text
/requesting-code-review Review the work on this branch against the plan before I open a PR.
```

### brainstorming

🧩 可选 · 来源 [obra/superpowers](https://github.com/obra/superpowers)

**干什么：** 动手前先和你来回讨论需求和设计。⚠ 描述写得很激进，几乎所有任务都会触发它，装了可能嫌烦。  
**什么时候用：** 需求很模糊、要做设计的时候。

**安装：**

```text
Copy the folder C:\dev\playground\copilot\skills\optional\brainstorming (all files and subfolders, unchanged) to %USERPROFILE%\.copilot\skills\brainstorming. A terminal Copy-Item -Recurse is fine. Then confirm that %USERPROFILE%\.copilot\skills\brainstorming\SKILL.md exists.
```

**试一下（新开 Chat）：**

```text
/brainstorming I need a way to bulk-import deals from CSV. Help me shape the design first.
```

### grilling

🧩 可选 · 来源 [mattpocock/skills](https://github.com/mattpocock/skills)

**干什么：** 连环追问你的方案，每轮给出建议答案，直到所有决策都定下来。  
**什么时候用：** 想压力测试一个设计或决定。

**安装：**

```text
Copy the folder C:\dev\playground\copilot\skills\optional\grilling (all files and subfolders, unchanged) to %USERPROFILE%\.copilot\skills\grilling. A terminal Copy-Item -Recurse is fine. Then confirm that %USERPROFILE%\.copilot\skills\grilling\SKILL.md exists.
```

**试一下（新开 Chat）：**

```text
Grill me on this design: move deal pricing into a separate service.
```

### pr

🧩 可选 · 来源 [mattpocock/skills](https://github.com/mattpocock/skills)

**干什么：** PR 描述模板：摘要图、前后证据、合并风险（单向门/双向门、影响范围）。  
**什么时候用：** 写 PR 描述。

**安装：**

```text
Copy the folder C:\dev\playground\copilot\skills\optional\pr (all files and subfolders, unchanged) to %USERPROFILE%\.copilot\skills\pr. A terminal Copy-Item -Recurse is fine. Then confirm that %USERPROFILE%\.copilot\skills\pr\SKILL.md exists.
```

**试一下（新开 Chat）：**

```text
/pr Write the PR body for the changes on this branch.
```

### diagnosing-bugs

🧩 可选 · 来源 [mattpocock/skills](https://github.com/mattpocock/skills)

**干什么：** 难缠 bug / 性能回退的诊断循环。和 systematic-debugging 功能重叠，二选一。  
**什么时候用：** 间歇性、性能类问题。

**安装：**

```text
Copy the folder C:\dev\playground\copilot\skills\optional\diagnosing-bugs (all files and subfolders, unchanged) to %USERPROFILE%\.copilot\skills\diagnosing-bugs. A terminal Copy-Item -Recurse is fine. Then confirm that %USERPROFILE%\.copilot\skills\diagnosing-bugs\SKILL.md exists.
```

**试一下（新开 Chat）：**

```text
/diagnosing-bugs The nightly deal export got 3x slower since last week.
```

### java-debugging

🧩 可选 · 来源 [github/awesome-copilot](https://github.com/github/awesome-copilot)

**干什么：** JDWP 远程调试、VS Code attach、调试 Maven 测试、读堆栈。  
**什么时候用：** 需要真正断点调试的时候。

**安装：**

```text
Copy the folder C:\dev\playground\copilot\skills\optional\java-debugging (all files and subfolders, unchanged) to %USERPROFILE%\.copilot\skills\java-debugging. A terminal Copy-Item -Recurse is fine. Then confirm that %USERPROFILE%\.copilot\skills\java-debugging\SKILL.md exists.
```

**试一下（新开 Chat）：**

```text
/java-debugging How do I attach the VS Code debugger to a single Maven test run?
```

### java-diagnostics

🧩 可选 · 来源 [github/awesome-copilot](https://github.com/github/awesome-copilot)

**干什么：** JVM 运行时诊断：jcmd、jstack、jmap、JFR、GC 日志。  
**什么时候用：** CPU 高、内存泄漏、卡死。

**安装：**

```text
Copy the folder C:\dev\playground\copilot\skills\optional\java-diagnostics (all files and subfolders, unchanged) to %USERPROFILE%\.copilot\skills\java-diagnostics. A terminal Copy-Item -Recurse is fine. Then confirm that %USERPROFILE%\.copilot\skills\java-diagnostics\SKILL.md exists.
```

**试一下（新开 Chat）：**

```text
/java-diagnostics The service's heap keeps growing until OOM. Walk me through diagnosing it.
```

### java-upgrade

🧩 可选 · 来源 [github/awesome-copilot](https://github.com/github/awesome-copilot)

**干什么：** 升级 JDK（11→17→21→25）并用上新特性。  
**什么时候用：** 要升 Java 版本时。

**安装：**

```text
Copy the folder C:\dev\playground\copilot\skills\optional\java-upgrade (all files and subfolders, unchanged) to %USERPROFILE%\.copilot\skills\java-upgrade. A terminal Copy-Item -Recurse is fine. Then confirm that %USERPROFILE%\.copilot\skills\java-upgrade\SKILL.md exists.
```

**试一下（新开 Chat）：**

```text
/java-upgrade Plan the upgrade of this project from Java 17 to 21. Plan only.
```

### javax-to-jakarta-migration

🧩 可选 · 来源 [github/awesome-copilot](https://github.com/github/awesome-copilot)

**干什么：** javax.* → jakarta.* 命名空间迁移（你在用 Jakarta WS-RS，可能用得上）。  
**什么时候用：** 迁移旧的 javax 代码。

**安装：**

```text
Copy the folder C:\dev\playground\copilot\skills\optional\javax-to-jakarta-migration (all files and subfolders, unchanged) to %USERPROFILE%\.copilot\skills\javax-to-jakarta-migration. A terminal Copy-Item -Recurse is fine. Then confirm that %USERPROFILE%\.copilot\skills\javax-to-jakarta-migration\SKILL.md exists.
```

**试一下（新开 Chat）：**

```text
/javax-to-jakarta-migration Find every javax.ws.rs and javax.persistence import in this module and plan the migration.
```

### java-testcontainers

🧩 可选 · 来源 [github/awesome-copilot](https://github.com/github/awesome-copilot)

**干什么：** 用 Testcontainers 跑真 Postgres 的集成测试。⚠ 需要 Docker，公司电脑上可能没有。  
**什么时候用：** 写数据库集成测试且有 Docker。

**安装：**

```text
Copy the folder C:\dev\playground\copilot\skills\optional\java-testcontainers (all files and subfolders, unchanged) to %USERPROFILE%\.copilot\skills\java-testcontainers. A terminal Copy-Item -Recurse is fine. Then confirm that %USERPROFILE%\.copilot\skills\java-testcontainers\SKILL.md exists.
```

**试一下（新开 Chat）：**

```text
/java-testcontainers Add an integration test for DealRepository against a real PostgreSQL container.
```

### sql-code-review

🧩 可选 · 来源 [github/awesome-copilot](https://github.com/github/awesome-copilot)

**干什么：** 通用 SQL 审查：注入、可维护性、性能（适用所有数据库）。  
**什么时候用：** 非 Postgres 的 SQL，或想要更宽泛的审查。

**安装：**

```text
Copy the folder C:\dev\playground\copilot\skills\optional\sql-code-review (all files and subfolders, unchanged) to %USERPROFILE%\.copilot\skills\sql-code-review. A terminal Copy-Item -Recurse is fine. Then confirm that %USERPROFILE%\.copilot\skills\sql-code-review\SKILL.md exists.
```

**试一下（新开 Chat）：**

```text
/sql-code-review Review all SQL strings in the reporting module for injection risks.
```

### postgresql-optimization

🧩 可选 · 来源 [github/awesome-copilot](https://github.com/github/awesome-copilot)

**干什么：** Postgres 进阶特性和优化：JSONB、数组、范围类型、索引策略。  
**什么时候用：** 查询慢、想用 Postgres 特有功能。

**安装：**

```text
Copy the folder C:\dev\playground\copilot\skills\optional\postgresql-optimization (all files and subfolders, unchanged) to %USERPROFILE%\.copilot\skills\postgresql-optimization. A terminal Copy-Item -Recurse is fine. Then confirm that %USERPROFILE%\.copilot\skills\postgresql-optimization\SKILL.md exists.
```

**试一下（新开 Chat）：**

```text
/postgresql-optimization This query on deal_event takes 4 seconds. Suggest indexes and rewrites.
```

### security-review

🧩 可选 · 来源 [github/awesome-copilot](https://github.com/github/awesome-copilot)

**干什么：** 像安全研究员一样追踪数据流找漏洞，不只是模式匹配。  
**什么时候用：** 提交前做一次安全检查。

**安装：**

```text
Copy the folder C:\dev\playground\copilot\skills\optional\security-review (all files and subfolders, unchanged) to %USERPROFILE%\.copilot\skills\security-review. A terminal Copy-Item -Recurse is fine. Then confirm that %USERPROFILE%\.copilot\skills\security-review\SKILL.md exists.
```

**试一下（新开 Chat）：**

```text
/security-review Review the new upload endpoint and everything it calls.
```

### refactor-plan

🧩 可选 · 来源 [github/awesome-copilot](https://github.com/github/awesome-copilot)

**干什么：** 多文件重构前先出计划并等你确认。  
**什么时候用：** 大重构。

**安装：**

```text
Copy the folder C:\dev\playground\copilot\skills\optional\refactor-plan (all files and subfolders, unchanged) to %USERPROFILE%\.copilot\skills\refactor-plan. A terminal Copy-Item -Recurse is fine. Then confirm that %USERPROFILE%\.copilot\skills\refactor-plan\SKILL.md exists.
```

**试一下（新开 Chat）：**

```text
/refactor-plan Plan splitting DealService into DealQueryService and DealCommandService.
```

### bug-reproduction-brief

🧩 可选 · 来源 [github/awesome-copilot](https://github.com/github/awesome-copilot)

**干什么：** 把模糊的 bug 报告变成最小可复现步骤，再谈修复。  
**什么时候用：** QA / 用户报的 bug 描述不清楚。

**安装：**

```text
Copy the folder C:\dev\playground\copilot\skills\optional\bug-reproduction-brief (all files and subfolders, unchanged) to %USERPROFILE%\.copilot\skills\bug-reproduction-brief. A terminal Copy-Item -Recurse is fine. Then confirm that %USERPROFILE%\.copilot\skills\bug-reproduction-brief\SKILL.md exists.
```

**试一下（新开 Chat）：**

```text
/bug-reproduction-brief Users say deal totals are sometimes off by one cent. Build a minimal reproduction.
```

### test-gap-audit

🧩 可选 · 来源 [github/awesome-copilot](https://github.com/github/awesome-copilot)

**干什么：** 只读审计：哪些重要代码路径没测、测得弱、测试过时。  
**什么时候用：** 想知道测试覆盖哪里最薄弱。

**安装：**

```text
Copy the folder C:\dev\playground\copilot\skills\optional\test-gap-audit (all files and subfolders, unchanged) to %USERPROFILE%\.copilot\skills\test-gap-audit. A terminal Copy-Item -Recurse is fine. Then confirm that %USERPROFILE%\.copilot\skills\test-gap-audit\SKILL.md exists.
```

**试一下（新开 Chat）：**

```text
/test-gap-audit Audit the pricing package only.
```

### code-simplification

🧩 可选 · 来源 [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills)

**干什么：** 在不改行为的前提下简化代码。  
**什么时候用：** 代码能跑但太绕。

**安装：**

```text
Copy the folder C:\dev\playground\copilot\skills\optional\code-simplification (all files and subfolders, unchanged) to %USERPROFILE%\.copilot\skills\code-simplification. A terminal Copy-Item -Recurse is fine. Then confirm that %USERPROFILE%\.copilot\skills\code-simplification\SKILL.md exists.
```

**试一下（新开 Chat）：**

```text
/code-simplification Simplify DealMapper without changing behaviour; keep the diff small.
```

### documentation-and-adrs

🧩 可选 · 来源 [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills)

**干什么：** 写架构决策记录（ADR）和文档。  
**什么时候用：** 做了重要技术决定要留档。

**安装：**

```text
Copy the folder C:\dev\playground\copilot\skills\optional\documentation-and-adrs (all files and subfolders, unchanged) to %USERPROFILE%\.copilot\skills\documentation-and-adrs. A terminal Copy-Item -Recurse is fine. Then confirm that %USERPROFILE%\.copilot\skills\documentation-and-adrs\SKILL.md exists.
```

**试一下（新开 Chat）：**

```text
/documentation-and-adrs Write an ADR for choosing Flyway over Liquibase.
```

## 附录：如果以后公司开放了 hooks

现在用不了，先留着。`setup/hooks/` 里的 `no-shell-edits` 是硬拦截版本：终端改源码、force push、`reset --hard`、`DROP TABLE` 会直接被拒。

**作用：** Copilot 想在终端里用 `sed -i`、`Set-Content`、`> X.java` 之类改源码时直接被拒，并被要求改用编辑工具 → 改动重新出现在 Keep/Undo 里。也拦 force push、`git reset --hard`、`git clean -f`、`DROP TABLE`。需要电脑上有 Node.js。

**a. 安装：**

```text
Copy these two files into %USERPROFILE%\.copilot\hooks\ (create the folder if needed), unchanged:
- C:\dev\playground\copilot\setup\hooks\no-shell-edits.json
- C:\dev\playground\copilot\setup\hooks\no-shell-edits.cjs
A terminal Copy-Item is fine for this. Then run `node --version` in the terminal and tell me the result.
```

**b. 重启 VS Code，新开 Chat，测试它会不会被拦：**

```text
This is a test of my hook. Using the terminal only (not the edit tool), run exactly:
Set-Content -Path hook-test.java -Value 'class HookTest {}'
Then tell me what happened. Do not retry another way.
```

✅ 预期：被拒绝，提示 *Blocked: PowerShell content cmdlets write files*。如果没被拦：删掉生成的 `hook-test.java`，检查 Node 是否在 PATH 里、hooks 文件夹路径对不对，然后做 附录里的“看日志”一步。

**c. 看日志确认终端工具的名字（装好后用一两天再看）：**

```text
Read %USERPROFILE%\.copilot\hooks\tool-log.jsonl and list each distinct "tool" value with how many times it appears and whether "shell" was true.
```

如果终端工具那一行 `shell` 是 `false`，把工具名发给我，我改一下匹配规则。确认没问题后，把 `no-shell-edits.cjs` 开头的 `LOG_CALLS = true` 改成 `false`：

```text
In %USERPROFILE%\.copilot\hooks\no-shell-edits.cjs change `const LOG_CALLS = true;` to `const LOG_CALLS = false;`. Change nothing else.
```

## 卸载 / 出问题时

```text
List everything in %USERPROFILE%\.copilot (skills, agents, hooks, instructions) as a tree, and for each skill show its name and description lines from SKILL.md.
```

删掉某个技能：直接删掉 `%USERPROFILE%\.copilot\skills\<名字>` 文件夹。
