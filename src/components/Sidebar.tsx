'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, type ComponentType } from 'react';
import {
  IconActivity,
  IconBriefcase,
  IconChart,
  IconChevronsLeft,
  IconChevronsRight,
  IconClipboardList,
  IconDashboard,
  IconFileText,
  IconKanban,
  IconTarget,
  IconUser,
  IconUsers,
} from '@/components/icons';

interface SidebarProps {
  user?: {
    email?: string;
  } | null;
}

interface NavItem {
  label: string;
  href: string;
  icon: ComponentType<{ size?: number }>;
}

const MAIN_NAV: NavItem[] = [
  { label: 'Dashboard', href: '/dashboard', icon: IconDashboard },
  { label: 'Jobs', href: '/dashboard/jobs', icon: IconBriefcase },
  { label: 'Applications', href: '/dashboard/applications', icon: IconClipboardList },
  { label: 'Kanban', href: '/dashboard/kanban', icon: IconKanban },
];

const TOOLS_NAV: NavItem[] = [
  { label: 'Search Profiles', href: '/dashboard/search-profiles', icon: IconTarget },
  { label: 'Resume Versions', href: '/dashboard/resumes', icon: IconFileText },
];

const MANAGEMENT_NAV: NavItem[] = [
  { label: 'Recruiters', href: '/dashboard/recruiters', icon: IconUsers },
  { label: 'Activity', href: '/dashboard/activity', icon: IconActivity },
  { label: 'Analytics', href: '/dashboard/analytics', icon: IconChart },
];

const BOTTOM_NAV: NavItem[] = [{ label: 'Profile', href: '/dashboard/profile', icon: IconUser }];

function NavSection({
  items,
  title,
  pathname,
  collapsed,
}: {
  items: NavItem[];
  title?: string;
  pathname: string;
  collapsed: boolean;
}) {
  const isActive = (href: string) => {
    if (href === '/dashboard') return pathname === '/dashboard';
    return pathname.startsWith(href);
  };

  return (
    <div className="mb-6">
      {title && (
        <h3 className="text-xs font-medium text-muted mb-2 px-3">{collapsed ? '·' : title}</h3>
      )}
      <div className="space-y-1">
        {items.map(({ icon: Icon, ...item }) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              isActive(item.href)
                ? 'bg-accent-soft text-action'
                : 'text-muted hover:bg-surface hover:text-ink'
            }`}
            title={collapsed ? item.label : undefined}
            aria-current={isActive(item.href) ? 'page' : undefined}
          >
            <span className="flex-shrink-0">
              <Icon size={18} />
            </span>
            {!collapsed && <span>{item.label}</span>}
          </Link>
        ))}
      </div>
    </div>
  );
}

export function Sidebar(_props: SidebarProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`hidden lg:flex flex-col fixed left-0 top-16 bottom-0 bg-card border-r border-line transition-all duration-300 ${
        collapsed ? 'w-16' : 'w-60'
      }`}
    >
      <div className="flex-1 overflow-y-auto py-4">
        <NavSection items={MAIN_NAV} pathname={pathname} collapsed={collapsed} />
        <NavSection items={TOOLS_NAV} title="Tools" pathname={pathname} collapsed={collapsed} />
        <NavSection
          items={MANAGEMENT_NAV}
          title="Management"
          pathname={pathname}
          collapsed={collapsed}
        />
      </div>

      <div className="border-t border-line p-4">
        <NavSection items={BOTTOM_NAV} pathname={pathname} collapsed={collapsed} />
        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          aria-expanded={!collapsed}
          aria-label={collapsed ? 'Expand the sidebar' : 'Collapse the sidebar'}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm text-muted hover:bg-surface transition-colors"
        >
          {collapsed ? <IconChevronsRight size={18} /> : <IconChevronsLeft size={18} />}
          {!collapsed && <span>Collapse</span>}
        </button>
      </div>
    </aside>
  );
}
