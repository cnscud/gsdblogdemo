"use client";

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { fetchCurrentSession } from '../../../lib/api/auth';
import { deleteAdminPost, fetchAdminPosts, type AdminPostListItem } from '../../../lib/api/adminPosts';

export default function AdminPostsPage() {
  const [posts, setPosts] = useState<AdminPostListItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    fetchCurrentSession()
      .then((result) => {
        if (!result.authenticated) {
          window.location.href = '/admin/login';
          return;
        }
        return fetchAdminPosts().then((items) => {
          setPosts(items);
          setReady(true);
        });
      })
      .catch(() => {
        window.location.href = '/admin/login';
      });
  }, []);

  async function handleDelete(id: number) {
    if (!window.confirm('删除后不可恢复，确认继续吗？')) {
      return;
    }
    await deleteAdminPost(id);
    setPosts((current) => current.filter((post) => post.id !== id));
  }

  if (!ready) {
    return <main className="admin-shell"><section className="admin-shell-main"><p>加载中...</p></section></main>;
  }

  return (
    <main className="admin-shell">
      <header className="admin-shell-header">
        <strong>博客后台</strong>
        <div className="admin-header-actions">
          <Link href="/admin/settings">站点配置</Link>
          <Link href="/admin/posts/new">新建文章</Link>
        </div>
      </header>
      <section className="admin-shell-main admin-page-stack">
        <div className="admin-page-heading">
          <div>
            <h1>文章管理</h1>
            <p>管理文章列表、状态和进入编辑页。</p>
          </div>
          <Link className="admin-primary-action" href="/admin/posts/new">新建文章</Link>
        </div>

        <section className="admin-card">
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>标题</th>
                  <th>状态</th>
                  <th>分类</th>
                  <th>更新时间</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                {posts.map((post) => (
                  <tr key={post.id}>
                    <td>
                      <strong>{post.title}</strong>
                      <div className="admin-table-subtle">{post.slug ?? '未设置 slug'}</div>
                    </td>
                    <td><span className={`admin-status-pill ${post.status}`}>{post.status === 'published' ? '已发布' : '草稿'}</span></td>
                    <td>{post.categories.length ? post.categories.join(' / ') : '未分类'}</td>
                    <td>{new Date(post.updatedAt).toLocaleString('zh-CN')}</td>
                    <td>
                      <div className="admin-row-actions">
                        <Link href={`/admin/posts/${post.id}`}>编辑</Link>
                        <button type="button" onClick={() => handleDelete(post.id)}>删除</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </section>
    </main>
  );
}
