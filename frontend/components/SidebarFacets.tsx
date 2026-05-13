import Link from 'next/link';
import { PublicFacetItem } from '../lib/api/site';

interface SidebarFacetsProps {
  title: string;
  items: PublicFacetItem[];
  activeKey?: string;
  basePath: 'category' | 'archive';
}

export function SidebarFacets({ title, items, activeKey, basePath }: SidebarFacetsProps) {
  return (
    <section className="sidebar-card">
      <h2>{title}</h2>
      <div className="filter-list">
        {items.map((item) => (
          <Link
            key={item.key}
            className={item.key === activeKey ? 'filter-link active' : 'filter-link'}
            href={basePath === 'category' ? `/category/${item.key}` : `/archive/${item.key}`}
          >
            <span className="name">{item.label}</span>
            <span className="count">{item.count}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
