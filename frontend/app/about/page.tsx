import { PublicNav } from '../../components/PublicNav';
import { SiteFooter } from '../../components/SiteFooter';
import { fetchAboutContent, fetchSiteInfo } from '../../lib/api/site';

export const dynamic = 'force-dynamic';

export default async function AboutPage() {
  const [site, aboutResponse] = await Promise.all([
    fetchSiteInfo(),
    fetchAboutContent(),
  ]);

  const safeSite = site ?? {
    siteName: '数据库版本博客',
    siteDescription: '记录数据库、工程实践与个人技术思考',
    aboutPostId: null,
    totalVisitCount: 0,
    filingText: '备案信息占位',
    customLinks: [],
    about: null,
  };
  const aboutTitle = safeSite.about?.title ?? '关于网站';
  const aboutSummary = safeSite.about?.summary ?? safeSite.siteDescription;
  const aboutContent = aboutResponse?.content?.trim() ?? '';
  const paragraphs = aboutContent
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.replace(/\n/g, ' ').trim())
    .filter(Boolean);

  return (
    <div className="public-page">
      <div className="public-page-main">
        <div className="hero-nav-wrap">
          <PublicNav siteName={safeSite.siteName} current="about" customLinks={safeSite.customLinks} />
          <header className="hero">
            <h1>{aboutTitle}</h1>
            <p className="hero-description">{aboutSummary}</p>
          </header>
        </div>

        <main className="page-layout page-layout-single">
          <section className="article-list-container about-placeholder">
            <h2>{aboutTitle}</h2>
            {paragraphs.length > 0 ? (
              paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)
            ) : (
              <p>当前尚未配置关于页面内容。</p>
            )}
          </section>
        </main>
      </div>

      <div className="public-page-footer">
        <SiteFooter totalVisitCount={safeSite.totalVisitCount} filingText={safeSite.filingText} />
      </div>
    </div>
  );
}
