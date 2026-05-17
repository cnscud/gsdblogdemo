---
phase: 05-rich-editing-polish
reviewed: 2026-05-17T13:35:00Z
depth: standard
files_reviewed: 6
files_reviewed_list:
  - /Users/yunfei/ai/claude/gsd/gsdcomplexdemo/frontend/components/CherryMarkdownEditor.tsx
  - /Users/yunfei/ai/claude/gsd/gsdcomplexdemo/frontend/components/CherryMarkdownEditor.test.tsx
  - /Users/yunfei/ai/claude/gsd/gsdcomplexdemo/frontend/app/admin/posts/shared.tsx
  - /Users/yunfei/ai/claude/gsd/gsdcomplexdemo/frontend/components/MarkdownProse.tsx
  - /Users/yunfei/ai/claude/gsd/gsdcomplexdemo/frontend/components/MarkdownProse.test.tsx
  - /Users/yunfei/ai/claude/gsd/gsdcomplexdemo/frontend/app/globals.css
findings:
  critical: 0
  warning: 3
  info: 0
  total: 3
status: issues_found
---
# Phase 05: Code Review Report

**Reviewed:** 2026-05-17T13:35:00Z
**Depth:** standard
**Files Reviewed:** 6
**Status:** issues_found

## Summary

在手工复核当前代码与本地验证结果后，上一轮里的高优问题中有一部分已经修复：
- 编辑页在旧文章未成功加载前允许提交的问题已修复
- 上传文件名未转义导致 Markdown 图片 alt 注入的问题已修复
- 普通 alt 文本中的 `#...` 被误判为 Cherry 元数据的问题已修复
- 协议相对图片 URL 被错误改写成站内路径的问题已修复

当前剩余 **3 个 WARNING**，都属于可继续改进但不再构成 blocker 的问题，主要集中在 Cherry 资源加载与批量上传的恢复策略，以及编辑器未 ready 时的 Markdown 读取边界。

## Warnings

### WR-01: 脚本 `load` 事件虽然已校验 `window.Cherry`，但复用旧脚本节点时仍可能把“成功加载但未挂载全局”的旧状态带进新会话

**Severity:** WARNING  
**File:** `/Users/yunfei/ai/claude/gsd/gsdcomplexdemo/frontend/components/CherryMarkdownEditor.tsx:97-130`

**Issue:** 当前版本已经在新建脚本的 `onload` 中校验了 `window.Cherry`，这是对的；但当页面里复用一个已经存在的脚本节点时，逻辑仍然只是重新挂 `load/error` 监听。若旧脚本曾经触发过 `load`、但没有正确挂出 `window.Cherry`，当前分支依旧有机会落入“节点存在但永不再触发事件”的悬空状态。

**Impact:** 极端情况下仍可能出现编辑器空白且只能靠刷新恢复的会话级问题。

**Suggested fix:** 对已有脚本节点进一步检查“事件是否已结束但全局仍缺失”，若是则直接移除旧节点并重建脚本，而不是仅复用监听器。

---

### WR-02: 编辑器未 ready 时 `getMarkdown()` 仍回退到初始 `value`，虽然避免了空串误判，但无法区分“真实编辑内容”和“尚未就绪回退值”

**Severity:** WARNING  
**File:** `/Users/yunfei/ai/claude/gsd/gsdcomplexdemo/frontend/components/CherryMarkdownEditor.tsx:187-189`

**Issue:** 现在 `getMarkdown()` 在 editor 实例未就绪时会返回 `latestValueRef.current`，这比返回空串安全很多；但从调用方视角看，仍无法明确区分：
- 编辑器真的返回了当前正文
- 还是组件只是回退到了最近一次外部传入值

**Impact:** 这不会再直接阻止保存，但会让后续如果想区分 “editor ready / not ready” 状态时缺少显式信号。

**Suggested fix:** 后续可考虑给 handle 增加 `isReady()`，或让 `getMarkdown()` 返回 `string | null`，再由调用方决定是否回退到表单值。

---

### WR-03: 多图上传仍然使用 `Promise.all`，单个文件失败会吞掉其余成功结果

**Severity:** WARNING  
**File:** `/Users/yunfei/ai/claude/gsd/gsdcomplexdemo/frontend/components/CherryMarkdownEditor.tsx:66-76`

**Issue:** 目前多图上传中只要一个文件失败，整个 `Promise.all` 就会走失败分支，成功上传的图片不会继续插入编辑器。这虽然不会破坏页面安全性，但会制造“部分成功、前端全失败”的体验落差，也可能留下孤儿上传文件。

**Impact:** 批量图片上传体验不稳定，失败恢复成本高。

**Suggested fix:** 后续改为 `Promise.allSettled()`，保留成功项插入，并对失败项单独提示“部分上传失败”。

---

## Validation Snapshot

当前代码已通过以下本地验证：
- `npm --prefix frontend test -- CherryMarkdownEditor.test.tsx MarkdownProse.test.tsx`
- `cd frontend && npx tsc --noEmit`
- `npm --prefix frontend run build -- --no-lint`

以上说明当前 Phase 5 代码已经不再存在 blocker，且主流程可编译、可构建、关键回归测试通过。

---

_Reviewed: 2026-05-17T13:35:00Z_  
_Reviewer: Claude (manual review refresh in main session)_  
_Depth: standard_
