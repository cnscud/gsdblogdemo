interface SiteFooterProps {
  totalVisitCount: number;
  filingText: string;
}

export function SiteFooter({ totalVisitCount, filingText }: SiteFooterProps) {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div>© 2026 数据库版本博客 · All rights reserved.</div>
        <div>总访问次数：{totalVisitCount}</div>
        <div>{filingText}</div>
      </div>
    </footer>
  );
}
