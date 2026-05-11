"use client";

import { useEffect, useState } from 'react';
import { fetchCurrentSession, logout } from '../../lib/api/auth';

export default function AdminHomePage() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [username, setUsername] = useState('');

  useEffect(() => {
    fetchCurrentSession()
      .then((result) => {
        if (!result.authenticated) {
          window.location.href = '/admin/login';
          return;
        }
        setAuthenticated(true);
        setUsername(result.user?.username ?? 'admin');
      })
      .catch(() => {
        window.location.href = '/admin/login';
      });
  }, []);

  async function handleLogout() {
    await logout();
    window.location.href = '/admin/login';
  }

  if (authenticated === null) {
    return (
      <main className="admin-shell">
        <section className="admin-shell-main">
          <p style={{ fontSize: '16px', lineHeight: 1.5 }}>登录中...</p>
        </section>
      </main>
    );
  }

  return (
    <main className="admin-shell">
      <header className="admin-shell-header">
        <strong style={{ fontSize: '20px', fontWeight: 600 }}>博客后台</strong>
        <button
          type="button"
          onClick={handleLogout}
          style={{
            border: 'none',
            background: 'transparent',
            color: '#2563eb',
            fontSize: '14px',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          退出登录
        </button>
      </header>
      <section className="admin-shell-main">
        <h1 style={{ fontSize: '20px', fontWeight: 600, lineHeight: 1.2, margin: 0 }}>后台</h1>
        <div
          style={{
            marginTop: '24px',
            background: '#ffffff',
            border: '1px solid #cbd5e1',
            borderRadius: '16px',
            padding: '32px',
          }}
        >
          <h2 style={{ fontSize: '20px', fontWeight: 600, lineHeight: 1.2, margin: 0 }}>基础后台能力已就绪</h2>
          <p style={{ fontSize: '16px', lineHeight: 1.5, color: '#475569', margin: '16px 0 0' }}>
            当前以管理员 {username} 登录，文章管理、分类管理与编辑能力将在后续 Phase 提供。
          </p>
        </div>
      </section>
    </main>
  );
}
