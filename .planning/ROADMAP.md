# Roadmap: 数据库版本博客

## Overview

这个项目将从底层内容模型和后台认证开始，先建立稳定的 Markdown 博文存储与管理基础，再逐步完成前台列表与详情展示、统计能力，以及后台完整编辑体验。路线图优先保证“能管理文章、能展示文章、能累计统计”的闭环，然后再增强富文本写作体验。

## Phases

- [ ] **Phase 1: Foundation And Content Model** - 建立项目基础、MySQL 数据模型、认证和 Markdown 内容结构
- [ ] **Phase 2: Public Listing And Navigation** - 完成首页、文章列表、分类导航、年份归档、About 入口与自定义链接
- [ ] **Phase 3: Article Detail Experience** - 完成文章详情页、Markdown 渲染、标签展示和上一篇/下一篇导航
- [ ] **Phase 4: Admin Management And Metrics** - 完成后台文章/分类管理、About 选择、批量导入、图片上传与访问统计闭环
- [ ] **Phase 5: Rich Editing Polish** - 补充 Markdown 富文本双模式编辑体验并完善可用性

## Phase Details

### Phase 1: Foundation And Content Model
**Goal**: 建立前后端项目骨架、Java 服务端基础、MySQL 持久化模型、单作者认证能力以及文章元数据结构
**Depends on**: Nothing (first phase)
**Requirements**: [POST-05, CAT-03, AUTH-01, AUTH-02, DATA-01, DATA-02]
**Success Criteria** (what must be TRUE):
  1. Java 服务端已经可以提供基础 API 并连接 MySQL 持久化文章、分类和用户数据
  2. 作者可以通过用户名密码登录后台，并支持修改密码
  3. 文章数据模型已经支持 frontmatter 中的核心字段与多分类关系
**Plans**: 3 plans

Plans:
- [ ] 01-01: 初始化前端与 Java 服务端骨架、基础配置与数据库连接
- [ ] 01-02: 设计并实现文章、分类、用户等核心数据模型与迁移
- [ ] 01-03: 实现 Spring Security 认证与基础会话管理

### Phase 2: Public Listing And Navigation
**Goal**: 完成首页文章列表与站点级导航能力
**Depends on**: Phase 1
**Requirements**: [SITE-01, SITE-02, SITE-03, SITE-05, SITE-06, CAT-01, CAT-02]
**Success Criteria** (what must be TRUE):
  1. 访客可以在首页查看文章列表并翻页
  2. 页面能显示分类列表及每个分类下的文章数量
  3. 页面能显示年份归档及每个年份下的文章数量
  4. 导航栏可以展示多个可配置自定义链接，并包含 About 页面入口
**Plans**: 3 plans

Plans:
- [ ] 02-01: 实现首页布局、导航栏与页脚基础结构
- [ ] 02-02: 实现文章列表查询、摘要展示与分页
- [ ] 02-03: 实现分类统计与年份归档导航

### Phase 3: Article Detail Experience
**Goal**: 完成文章详情阅读体验与 Markdown 内容展示
**Depends on**: Phase 2
**Requirements**: [POST-01, POST-03, POST-04, POST-06]
**Success Criteria** (what must be TRUE):
  1. 访客可以打开文章详情页并看到完整正文、元信息与标签展示
  2. Markdown 中的链接、图片和代码块可以被正确渲染
  3. 页面可以基于时间顺序跳转到上一篇和下一篇文章
**Plans**: 2 plans

Plans:
- [ ] 03-01: 实现文章详情查询、元信息展示与详情布局
- [ ] 03-02: 实现 Markdown 渲染链路与上一篇/下一篇导航

### Phase 4: Admin Management And Metrics
**Goal**: 完成后台文章/分类管理和访问统计能力
**Depends on**: Phase 3
**Requirements**: [SITE-04, POST-02, AUTH-03, AUTH-04, ADMIN-01, ADMIN-02, ADMIN-03, ADMIN-04, ADMIN-05, EDIT-01, EDIT-03, CMGT-01, CMGT-02, CMGT-03, CMGT-04, CMGT-05, DATA-03, DATA-04, DATA-05, DATA-06, DATA-07]
**Success Criteria** (what must be TRUE):
  1. 作者可以在后台完成文章的新增、修改、删除、批量导入与列表管理
  2. 作者可以管理分类，并在写文章时选择已有分类或快速新建分类
  3. 作者可以从文章中选择一篇作为 About 页面，并配置多个导航自定义链接
  4. 访客访问页面时，站点访问数和文章阅读数能够按首版规则正确累加并展示
  5. 作者可以使用 Markdown 纯文本完成完整文章编辑，并支持文章图片本地上传
**Plans**: 4 plans

Plans:
- [ ] 04-01: 实现后台文章列表、文章 CRUD 与 About 页面选择
- [ ] 04-02: 实现分类管理、自定义链接配置与写作时分类选择/创建流程
- [ ] 04-03: 实现访问统计、阅读计数、本地图片上传与展示
- [ ] 04-04: 实现文章编辑表单、Markdown 纯文本编辑与批量导入流程

### Phase 5: Rich Editing Polish
**Goal**: 增强后台写作体验，补充 Markdown 富文本双模式编辑能力
**Depends on**: Phase 4
**Requirements**: [EDIT-02, EDIT-04]
**Success Criteria** (what must be TRUE):
  1. 作者可以在后台使用富文本方式编辑 Markdown 内容
  2. 作者可以在富文本模式与 Markdown 源码模式之间切换
  3. 富文本编辑与 Markdown 数据格式保持一致，不破坏既有内容结构
**Plans**: 2 plans

Plans:
- [ ] 05-01: 选型并接入兼容 Markdown 的富文本编辑器
- [ ] 05-02: 完善编辑器交互、内容转换与保存流程

## Progress

**Execution Order:**
Phases execute in numeric order: 1 → 2 → 3 → 4 → 5

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Foundation And Content Model | 0/3 | Not started | - |
| 2. Public Listing And Navigation | 0/3 | Not started | - |
| 3. Article Detail Experience | 0/2 | Not started | - |
| 4. Admin Management And Metrics | 0/4 | Not started | - |
| 5. Rich Editing Polish | 0/2 | Not started | - |