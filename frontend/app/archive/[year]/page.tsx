import { ArticleList } from '../../../components/ArticleList';
import { Pagination } from '../../../components/Pagination';
import { PublicNav } from '../../../components/PublicNav';
import { SidebarFacets } from '../../../components/SidebarFacets';
import { SiteFooter } from '../../../components/SiteFooter';
import { fetchArchivePosts } from '../../../lib/api/posts';
import { fetchArchiveFacets, fetchCategoryFacets, fetchSiteInfo } from '../../../lib/api/site';

export const dynamic = 'force-dynamic';

export default async function ArchivePage({ params }: { params: Promise<{ year: string }> }) {
  const { year } = await params;
  const [site, categories, archives, posts] = await Promise.all([
    fetchSiteInfo(),
    fetchCategoryFacets(),
    fetchArchiveFacets(),
    fetchArchivePosts(year),
  ]);

  const safeSite = site ?? {
    siteName: '数据库版本博客',
    siteDescription: '记录数据库、工程实践与个人技术思考',
    aboutPostId: 1,
    totalVisitCount: 0,
    filingText: '备案信息占位',
    customLinks: [],
  };
  const safeCategories = categories ?? [];
  const safeArchives = archives ?? [];
  const safePosts = posts ?? [];

  return (
    <div className="public-page">
      <div className="public-page-main">
        <div className="hero-nav-wrap">
          <PublicNav siteName={safeSite.siteName} current="listing" customLinks={safeSite.customLinks} />
          <header className="hero">
            <h1>{safeSite.siteName}</h1>
            <p className="hero-description">{safeSite.siteDescription}</p>
          </header>
        </div>

        <main className="page-layout">
          <aside className="sidebar">
            <SidebarFacets title="分类" items={safeCategories} basePath="category" />
            <SidebarFacets title="年份归档" items={safeArchives} activeKey={year} basePath="archive" />
          </aside>

          <section className="content-area">
            <div className="listing-header">年份归档：{year}</div>
            <div className="article-list-container">
              <ArticleList posts={safePosts} />
            </div>
            <Pagination page={1} hasPrevious={false} hasNext={true} />
          </section>
        </main>
      </div>

      <div className="public-page-footer">
        <SiteFooter totalVisitCount={safeSite.totalVisitCount} filingText={safeSite.filingText} />
      </div>
    </div>
  );
}
