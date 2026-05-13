"use client";

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { fetchCurrentSession } from '../../../lib/api/auth';
import { fetchAdminImages, type AdminImageItem, uploadAdminImage } from '../../../lib/api/adminImages';

export default function AdminImagesPage() {
  const [images, setImages] = useState<AdminImageItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    fetchCurrentSession()
      .then((result) => {
        if (!result.authenticated) {
          window.location.href = '/admin/login';
          return;
        }
        return fetchAdminImages().then((items) => {
          setImages(items);
          setReady(true);
        });
      })
      .catch(() => {
        window.location.href = '/admin/login';
      });
  }, []);

  async function handleUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    const created = await uploadAdminImage(file);
    setImages((current) => [created, ...current]);
    event.target.value = '';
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
            <h1>图片资源</h1>
            <p>上传图片，并复制 Markdown 片段用于正文插入。</p>
          </div>
          <label className="admin-primary-action-button admin-upload-button">
            上传图片
            <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={handleUpload} hidden />
          </label>
        </div>

        <section className="admin-image-grid">
          {images.map((image) => (
            <article key={image.name} className="admin-card admin-image-card">
              <img src={image.url} alt={image.name} className="admin-image-preview" />
              <strong>{image.name}</strong>
              <div className="admin-table-subtle">{Math.round(image.size / 1024)} KB</div>
              <input readOnly value={image.markdown} />
            </article>
          ))}
        </section>
      </section>
    </main>
  );
}
