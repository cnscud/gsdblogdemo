"use client";

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { fetchCurrentSession } from '../../../lib/api/auth';
import { fetchAdminLinks, type AdminLinkItem, updateAdminLinks } from '../../../lib/api/adminLinks';

export default function AdminLinksPage() {
  const [links, setLinks] = useState<AdminLinkItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    fetchCurrentSession()
      .then((result) => {
        if (!result.authenticated) {
          window.location.href = '/admin/login';
          return;
        }
        return fetchAdminLinks().then((items) => {
          setLinks(items);
          setReady(true);
        });
      })
      .catch(() => {
        window.location.href = '/admin/login';
      });
  }, []);

  function addRow() {
    setLinks((current) => [...current, { label: '', url: '', sortOrder: current.length + 1, openInNewTab: true }]);
  }

  function updateRow(index: number, patch: Partial<AdminLinkItem>) {
    setLinks((current) => current.map((item, idx) => idx === index ? { ...item, ...patch } : item));
  }

  function removeRow(index: number) {
    setLinks((current) => current.filter((_, idx) => idx !== index));
  }

  async function handleSave() {
    const saved = await updateAdminLinks(links);
    setLinks(saved);
  }

  if (!ready) {
    return <main className="admin-shell"><section className="admin-shell-main"><p>加载中...</p></section></main>;
  }

  return (
    <main className="admin-shell">
      <header className="admin-shell-header">
        <strong>博客后台</strong>
        <div className="admin-header-actions">
          <Link href="/admin/posts">文章管理</Link>
          <Link href="/admin/settings">站点配置</Link>
        </div>
      </header>
      <section className="admin-shell-main admin-page-stack">
        <div className="admin-page-heading">
          <div>
            <h1>自定义链接</h1>
            <p>单独管理前台导航中的自定义链接。</p>
          </div>
          <div className="admin-inline-actions">
            <button type="button" className="admin-secondary-action" onClick={addRow}>新增一条</button>
            <button type="button" className="admin-primary-action-button" onClick={handleSave}>保存链接</button>
          </div>
        </div>

        <section className="admin-card admin-form-stack">
          {links.map((link, index) => (
            <div key={`${index}-${link.label}`} className="admin-link-row">
              <div className="admin-form-grid admin-link-grid">
                <div className="admin-form-field"><label>名称</label><input value={link.label} onChange={(event) => updateRow(index, { label: event.target.value })} /></div>
                <div className="admin-form-field"><label>URL</label><input value={link.url} onChange={(event) => updateRow(index, { url: event.target.value })} /></div>
                <div className="admin-form-field"><label>排序</label><input type="number" value={link.sortOrder} onChange={(event) => updateRow(index, { sortOrder: Number(event.target.value) || 0 })} /></div>
              </div>
              <div className="admin-inline-actions">
                <label className="admin-checkbox-row"><input type="checkbox" checked={link.openInNewTab} onChange={(event) => updateRow(index, { openInNewTab: event.target.checked })} />新窗口打开</label>
                <button type="button" className="admin-danger-link" onClick={() => removeRow(index)}>删除</button>
              </div>
            </div>
          ))}
        </section>
      </section>
    </main>
  );
}
