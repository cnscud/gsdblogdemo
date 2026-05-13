"use client";

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { createAdminPost, fetchAdminPost, type AdminPostCommand, updateAdminPost } from '../../../lib/api/adminPosts';
import { fetchCurrentSession } from '../../../lib/api/auth';

const emptyForm: AdminPostCommand = {
  slug: '',
  title: '',
  description: '',
  author: 'admin',
  status: 'draft',
  categories: [],
  tags: [],
  markdownContent: '',
};

export function AdminPostEditorPage({ mode }: { mode: 'create' | 'edit' }) {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [form, setForm] = useState<AdminPostCommand>(emptyForm);
  const [ready, setReady] = useState(false);
  const title = useMemo(() => (mode === 'create' ? '新建文章' : '编辑文章'), [mode]);

  useEffect(() => {
    fetchCurrentSession()
      .then((result) => {
        if (!result.authenticated) {
          window.location.href = '/admin/login';
          return;
        }
        if (mode === 'edit' && params?.id) {
          return fetchAdminPost(params.id).then((post) => {
            setForm({
              slug: post.slug,
              title: post.title,
              description: post.description,
              author: post.author,
              status: post.status,
              categories: post.categories,
              tags: post.tags,
              markdownContent: post.markdownContent,
            });
            setReady(true);
          });
        }
        setReady(true);
      })
      .catch(() => {
        window.location.href = '/admin/login';
      });
  }, [mode, params?.id]);

  async function submit(status: 'draft' | 'published') {
    const payload = { ...form, status };
    if (mode === 'create') {
      await createAdminPost(payload);
    } else if (params?.id) {
      await updateAdminPost(params.id, payload);
    }
    router.push('/admin/posts');
  }

  if (!ready) {
    return <main className="admin-shell"><section className="admin-shell-main"><p>加载中...</p></section></main>;
  }

  return (
    <main className="admin-shell">
      <header className="admin-shell-header">
        <strong>博客后台</strong>
        <div className="admin-header-actions"><Link href="/admin/posts">返回列表</Link></div>
      </header>
      <section className="admin-shell-main admin-page-stack">
        <div className="admin-page-heading">
          <div>
            <h1>{title}</h1>
            <p>在这里编辑 Markdown 正文，并决定保存草稿还是发布。</p>
          </div>
          <div className="admin-inline-actions">
            <button type="button" className="admin-secondary-action" onClick={() => submit('draft')}>保存草稿</button>
            <button type="button" className="admin-primary-action-button" onClick={() => submit('published')}>发布文章</button>
          </div>
        </div>

        <section className="admin-editor-layout">
          <div className="admin-card admin-editor-main">
            <div className="admin-form-field">
              <label>标题</label>
              <input value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} />
            </div>
            <div className="admin-form-field">
              <label>描述</label>
              <textarea rows={3} value={form.description ?? ''} onChange={(event) => setForm({ ...form, description: event.target.value })} />
            </div>
            <div className="admin-form-grid">
              <div className="admin-form-field">
                <label>分类（逗号分隔）</label>
                <input value={form.categories.join(', ')} onChange={(event) => setForm({ ...form, categories: splitList(event.target.value) })} />
              </div>
              <div className="admin-form-field">
                <label>标签（逗号分隔）</label>
                <input value={form.tags.join(', ')} onChange={(event) => setForm({ ...form, tags: splitList(event.target.value) })} />
              </div>
            </div>
            <div className="admin-form-field">
              <label>Markdown 正文</label>
              <textarea className="admin-markdown-editor" value={form.markdownContent} onChange={(event) => setForm({ ...form, markdownContent: event.target.value })} />
            </div>
          </div>

          <aside className="admin-card admin-editor-sidebar">
            <div className="admin-form-field">
              <label>Slug</label>
              <input value={form.slug ?? ''} onChange={(event) => setForm({ ...form, slug: event.target.value })} />
            </div>
            <div className="admin-form-field">
              <label>作者</label>
              <input value={form.author} onChange={(event) => setForm({ ...form, author: event.target.value })} />
            </div>
            <div className="admin-helper-box">图片能力与资源选择将在后续计划接入；当前编辑页先保持 Markdown 纯文本闭环。</div>
          </aside>
        </section>
      </section>
    </main>
  );
}

function splitList(input: string) {
  return input.split(',').map((item) => item.trim()).filter(Boolean);
}
