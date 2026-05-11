# Requirements: 数据库版本博客

**Defined:** 2026-05-10
**Core Value:** 作者可以稳定、高效地发布和管理 Markdown 博文，读者可以清晰、顺畅地浏览文章内容。

## v1 Requirements

### Public Site

- [ ] **SITE-01**: 访客可以访问首页并看到文章列表
- [ ] **SITE-02**: 访客可以按分页浏览文章列表，每页最多显示 15 篇文章
- [ ] **SITE-03**: 访客可以在首页看到导航栏、分类列表、年份归档和页脚信息
- [ ] **SITE-04**: 页脚可以展示站点总访问次数
- [ ] **SITE-05**: 导航栏可以展示多个可配置的自定义链接
- [ ] **SITE-06**: 导航栏中的“关于网站”入口可以跳转到被选中的 About 文章页面
- [ ] **SITE-07**: 被选为 About 的文章仍然保留在普通文章列表中

### Article Reading

- [ ] **POST-01**: 访客可以打开文章详情页并看到文章标题、正文、作者、发布时间和阅读次数
- [ ] **POST-02**: 文章详情页每次被打开时，该文章阅读次数会累加 1
- [ ] **POST-03**: 访客可以在文章详情页跳转到上一篇和下一篇文章
- [ ] **POST-04**: Markdown 文章内容可以正确渲染链接、图片和代码块
- [ ] **POST-05**: 系统可以从 frontmatter 读取 title、author、date、categories、tags、description 元信息
- [ ] **POST-06**: 文章正文在数据库中以 Markdown 原文形式存储
- [ ] **POST-07**: 文章列表页和详情页都可以展示文章 tags

### Categories And Archives

- [ ] **CAT-01**: 访客可以看到所有博客分类及每个分类下的文章数量
- [ ] **CAT-02**: 访客可以按年份查看归档及每个年份下的文章数量
- [ ] **CAT-03**: 系统可以支持文章归属于多个分类

### Authentication And Admin

- [ ] **AUTH-01**: 作者可以通过用户名和密码登录后台管理页面
- [ ] **AUTH-02**: 作者可以修改登录密码
- [ ] **AUTH-03**: 首版后台按单管理员账号模型运行
- [ ] **AUTH-04**: 后台认证采用 Session 机制
- [ ] **AUTH-05**: 后台管理界面使用独立 `/admin` 路径
- [ ] **ADMIN-01**: 作者可以新增文章
- [ ] **ADMIN-02**: 作者可以修改文章
- [ ] **ADMIN-03**: 作者可以删除文章
- [ ] **ADMIN-04**: 作者可以在后台查看文章列表并管理文章基础信息
- [ ] **ADMIN-05**: 作者可以从文章中选择一篇作为“关于网站”页面

### Editing Experience

- [ ] **EDIT-01**: 作者可以使用 Markdown 纯文本方式编辑文章
- [ ] **EDIT-02**: 作者可以使用 Markdown 富文本编辑器编辑文章
- [ ] **EDIT-03**: 作者可以填写或编辑文章的标题、作者、发布时间、分类、标签和概述
- [ ] **EDIT-04**: 作者可以在 Markdown 源码模式和可视化模式之间切换，并统一保存为 Markdown
- [ ] **EDIT-05**: 文章发布时间默认使用当前时间，同时允许作者手动修改

### Category Management

- [ ] **CMGT-01**: 作者可以新增分类
- [ ] **CMGT-02**: 作者可以修改分类
- [ ] **CMGT-03**: 作者可以删除分类
- [ ] **CMGT-04**: 作者写文章时优先从已有分类中选择
- [ ] **CMGT-05**: 作者写文章时也可以快速创建新分类

### Site Configuration

- [ ] **CONF-01**: 自定义链接作为站点配置项管理，而不是文章数据的一部分
- [ ] **CONF-02**: 每个自定义链接至少包含名称、URL 和排序字段

### Persistence And Metrics

- [ ] **DATA-01**: 系统使用 MySQL 持久化文章数据
- [ ] **DATA-02**: 系统使用 MySQL 持久化分类数据
- [ ] **DATA-03**: 系统使用 MySQL 持久化文章阅读次数
- [ ] **DATA-04**: 系统使用 MySQL 持久化站点总访问次数
- [ ] **DATA-05**: 首版文章访问统计按每次打开即累计 1 次处理，不做去重
- [ ] **DATA-06**: 系统支持本地上传并关联文章图片资源
- [ ] **DATA-07**: 本地上传图片按文章目录组织
- [ ] **DATA-08**: 系统支持从现有 Markdown 文件批量导入文章到数据库
- [ ] **DATA-09**: slug 或标题冲突时，批量导入会跳过冲突项并提示结果
- [ ] **DATA-10**: frontmatter 缺少关键字段时，系统自动补占位值后完成导入

## v2 Requirements

### Experience Enhancements

- **EXP-01**: 访客可以搜索文章内容或标题
- **EXP-02**: 作者可以保存草稿并区分已发布/未发布文章
- **EXP-03**: 系统支持更完整的 SEO 元数据与自动 OGP 能力

## Out of Scope

| Feature | Reason |
|---------|--------|
| 评论系统 | 不是首版核心发布/阅读闭环的一部分 |
| 多作者权限体系 | 当前目标是单作者个人博客 |
| 移动端原生应用 | 首版先完成响应式 Web |
| AI 写作或推荐功能 | 不属于当前博客系统核心范围 |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| SITE-01 | Phase 2 | Pending |
| SITE-02 | Phase 2 | Pending |
| SITE-03 | Phase 2 | Pending |
| SITE-04 | Phase 4 | Pending |
| SITE-05 | Phase 2 | Pending |
| SITE-06 | Phase 2 | Pending |
| SITE-07 | Phase 2 | Pending |
| POST-01 | Phase 3 | Pending |
| POST-02 | Phase 4 | Pending |
| POST-03 | Phase 3 | Pending |
| POST-04 | Phase 3 | Pending |
| POST-05 | Phase 1 | Pending |
| POST-06 | Phase 1 | Pending |
| POST-07 | Phase 3 | Pending |
| CAT-01 | Phase 2 | Pending |
| CAT-02 | Phase 2 | Pending |
| CAT-03 | Phase 1 | Pending |
| AUTH-01 | Phase 1 | Pending |
| AUTH-02 | Phase 1 | Pending |
| AUTH-03 | Phase 4 | Pending |
| AUTH-04 | Phase 4 | Pending |
| AUTH-05 | Phase 1 | Pending |
| ADMIN-01 | Phase 4 | Pending |
| ADMIN-02 | Phase 4 | Pending |
| ADMIN-03 | Phase 4 | Pending |
| ADMIN-04 | Phase 4 | Pending |
| ADMIN-05 | Phase 4 | Pending |
| EDIT-01 | Phase 4 | Pending |
| EDIT-02 | Phase 5 | Pending |
| EDIT-03 | Phase 4 | Pending |
| EDIT-04 | Phase 5 | Pending |
| EDIT-05 | Phase 4 | Pending |
| CMGT-01 | Phase 4 | Pending |
| CMGT-02 | Phase 4 | Pending |
| CMGT-03 | Phase 4 | Pending |
| CMGT-04 | Phase 4 | Pending |
| CMGT-05 | Phase 4 | Pending |
| CONF-01 | Phase 4 | Pending |
| CONF-02 | Phase 4 | Pending |
| DATA-01 | Phase 1 | Pending |
| DATA-02 | Phase 1 | Pending |
| DATA-03 | Phase 4 | Pending |
| DATA-04 | Phase 4 | Pending |
| DATA-05 | Phase 4 | Pending |
| DATA-06 | Phase 4 | Pending |
| DATA-07 | Phase 4 | Pending |
| DATA-08 | Phase 4 | Pending |
| DATA-09 | Phase 4 | Pending |
| DATA-10 | Phase 4 | Pending |

**Coverage:**
- v1 requirements: 47 total
- Mapped to phases: 47
- Unmapped: 0 ✓

---
*Requirements defined: 2026-05-10*
*Last updated: 2026-05-10 after initial definition*