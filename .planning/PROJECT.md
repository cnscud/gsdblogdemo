# 数据库版本博客

## What This Is

这是一个面向个人作者的博客网站，文章内容以 Markdown 形式创作和存储，并通过网站前台向读者展示。项目同时包含面向读者的博客前台，以及面向作者的后台管理界面，用于登录、分类管理和文章增删改。

## Core Value

作者可以稳定、高效地发布和管理 Markdown 博文，读者可以清晰、顺畅地浏览文章内容。

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] 提供博客首页与文章列表页，支持分页浏览文章
- [ ] 提供文章详情页，展示正文、作者、发布时间、阅读次数与上一篇/下一篇导航
- [ ] 提供分类与年份归档导航，并显示对应文章数量
- [ ] 提供作者后台登录、改密、文章管理与分类管理能力
- [ ] 支持 Markdown 富文本编辑与纯文本编辑两种写作方式
- [ ] 使用数据库持久化文章、分类、阅读次数与站点访问次数

### Out of Scope

- 多作者协作与复杂权限系统 — 当前目标是个人博客，不需要扩展到团队协作
- 评论、点赞、社交分享系统 — 不是当前核心发布/阅读链路的一部分
- 独立移动 App — 先完成 Web 版本，移动端以响应式布局满足访问需求
- AI 写作、推荐、摘要功能 — 当前项目核心是博客系统本身，不引入额外 AI 范围

## Context

- 内容形态来自 Markdown 博文，参考数据可来自 cnscud.github.io 的 `_posts`。
- 页面范围已经比较明确：前台包括首页/列表、详情、导航、页脚、分类与年份归档；后台包括登录、改密、文章与分类管理。
- 架构已经明确为前后端分离：Next.js 负责前台和后台页面，Spring Boot + MyBatis-Plus 提供业务 API。
- 统计需求包含两类计数：文章详情访问累计阅读次数，任意页面访问累计站点访问次数；首版按每次打开即累计，不做去重。
- 数据库存储已经明确改为 MySQL，文章正文保存 Markdown 原文，因此后续建模需要围绕文章、分类、标签、用户、站点统计与阅读统计展开。
- 后台按单管理员模型设计，登录使用 Session；文章首版仅支持已发布状态。
- “关于网站”页面来自普通文章：由作者从文章中选择一篇作为 About 页面。
- 导航中的自定义链接作为站点配置项管理，支持名称、URL 和排序；文章图片首版采用按文章目录组织的本地上传。
- 首版需要支持从现有 Markdown 文件批量导入文章到数据库；slug 或标题冲突时跳过并提示，关键字段缺失时自动补占位值后导入。
- 标签首版在文章列表页和详情页展示，但不做 tag 聚合页。
- 文章发布时间默认取当前时间，同时允许作者手动修改；后台入口使用独立 `/admin` 路径。
- 项目参考原型为 https://blog.cnscud.com/ ，整体方向偏传统内容型个人博客，而非社区产品。

## Constraints

- **Content format**: 文章以 Markdown 为核心格式，并带 frontmatter 元信息 — 需要兼容标题、作者、日期、分类、标签、概述等字段
- **Backend stack**: 服务端使用 Spring Boot + MyBatis-Plus 实现 — 后续接口设计、认证、持久化和部署按 Java Web 应用方式规划
- **Database**: 持久化层使用 MySQL — 后续技术方案、ORM 与部署方式都应围绕 MySQL 设计
- **Scope**: 首版同时覆盖前台阅读与后台管理 — 路线图需要兼顾读者端与作者端最小可用闭环
- **Audience**: 单作者个人博客 — 不为多租户、多角色、复杂审核流设计
- **Navigation model**: 需要支持分类、年份、上一篇/下一篇、About 页面选择与分页 — 数据读取层要优先支持这些查询模式
- **Auth model**: 首版使用单管理员 + Session 登录 — 不按多作者和 JWT 方案设计
- **Storage model**: 文章正文保存 Markdown 原文，图片首版本地上传 — 渲染与编辑链路都应围绕这一事实设计

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| 以个人博客网站而不是通用 CMS 初始化项目 | 当前需求围绕单作者发布与读者浏览展开，产品边界清晰 | — Pending |
| 前后台都纳入 v1 规划 | 只有同时具备内容管理与内容展示，博客才形成完整闭环 | — Pending |
| 数据库存储使用 MySQL | 用户已明确调整数据库选型 | — Pending |
| 服务端使用 Spring Boot + MyBatis-Plus 实现 | 用户明确要求服务端采用 Java，并倾向 MyBatis-Plus 方案 | — Pending |
| 后台认证采用单管理员 + Session | 当前是个人博客后台，优先简单稳定的后台登录模型 | — Pending |
| 文章格式以 Markdown + frontmatter 为准 | 内容结构和编辑体验都围绕 Markdown 设计 | — Pending |
| About 页面由文章中选择一篇生成 | 避免为单独页面维护额外内容模型 | — Pending |
| 首版支持批量导入现有 Markdown 文件 | 用户已有参考 `_posts` 数据来源，希望能导入数据库 | — Pending |
| 自定义链接作为站点配置项管理 | 链接不属于文章实体，作为站点级配置更合适 | — Pending |
| 导入缺关键字段时自动补占位值 | 既满足“允许导入”，又避免数据库出现过多无意义空值 | — Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-05-10 after initialization*