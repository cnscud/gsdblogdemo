"use client";

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { fetchCurrentSession } from '../../../lib/api/auth';
import { fetchAdminSiteConfig, type AdminSiteConfigCommand, updateAdminSiteConfig } from '../../../lib/api/adminSiteConfig';

export default function AdminSettingsPage() {
  const [form, setForm] = useState<AdminSiteConfigCommand>({
    siteName: '',
    siteDescription: '',
    aboutPostId: null,
    filingText: '',
  });
  const [aboutOptions, setAboutOptions] = useState<{ id: number; title: string; status: 'draft' | 'published' }[]>([]);
  const [aboutReferenceInvalid, setAboutReferenceInvalid] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    fetchCurrentSession()
      .then((result) => {
        if (!result.authenticated) {
          window.location.href = '/admin/login';
          return;
        }
        return fetchAdminSiteConfig().then((config) => {
          setForm({
            siteName: config.siteName,
            siteDescription: config.siteDescription ?? '',
            aboutPostId: config.aboutPostId,
            filingText: config.filingText ?? '',
          });
          setAboutOptions(config.aboutOptions);
          setAboutReferenceInvalid(config.aboutReferenceInvalid);
          setReady(true);
        });
      })
      .catch(() => {
        window.location.href = '/admin/login';
      });
  }, []);

  async function handleSave() {
    const config = await updateAdminSiteConfig(form);
    setAboutOptions(config.aboutOptions);
    setAboutReferenceInvalid(config.aboutReferenceInvalid);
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
          <Link href="/admin/links">自定义链接</Link>
        </div>
      </header>
      <section className="admin-shell-main admin-page-stack">
        <div className="admin-page-heading">
          <div>
            <h1>站点配置</h1>
            <p>管理站点名称、描述、About 文章与备案文案。</p>
          </div>
          <button className="admin-primary-action-button" type="button" onClick={handleSave}>保存配置</button>
        </div>

        <section className="admin-card admin-form-stack">
          <div className="admin-form-field">
            <label>站点名称</label>
            <input value={form.siteName} onChange={(event) => setForm({ ...form, siteName: event.target.value })} />
          </div>
          <div className="admin-form-field">
            <label>站点描述</label>
            <textarea rows={3} value={form.siteDescription ?? ''} onChange={(event) => setForm({ ...form, siteDescription: event.target.value })} />
          </div>
          <div className="admin-form-field">
            <label>About 文章</label>
            <select value={form.aboutPostId ?? ''} onChange={(event) => setForm({ ...form, aboutPostId: event.target.value ? Number(event.target.value) : null })}>
              <option value="">未选择</option>
              {aboutOptions.map((option) => (
                <option key={option.id} value={option.id}>{option.title}（{option.status}）</option>
              ))}
            </select>
            {aboutReferenceInvalid ? <div className="admin-helper-box">当前 About 引用已失效，前台 `/about` 会显示为空态。</div> : null}
          </div>
          <div className="admin-form-field">
            <label>备案文案</label>
            <input value={form.filingText ?? ''} onChange={(event) => setForm({ ...form, filingText: event.target.value })} />
          </div>
        </section>
      </section>
    </main>
  );
}
