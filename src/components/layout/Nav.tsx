'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  HiDocumentText,
  HiEnvelope,
  HiHome,
  HiUser,
  HiViewColumns,
} from 'react-icons/hi2';
import { APP_ROUTES, isRouteActive } from '@/lib/navigation';

const routeIcons: Record<string, ReactNode> = {
  '/': <HiHome />,
  '/work': <HiViewColumns />,
  '/blog': <HiDocumentText />,
  '/about': <HiUser />,
  '/contact': <HiEnvelope />,
};

export const navData = APP_ROUTES.map((route) => ({
  name: route.dockName,
  path: route.href,
  icon: routeIcons[route.href] ?? <HiHome />,
}));

const Nav = () => {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Quick section dock"
      className="pointer-events-none fixed bottom-0 left-0 right-0 z-50 flex h-max w-full flex-col items-center xl:left-auto xl:top-0 xl:right-[2%] xl:h-screen xl:w-16 xl:justify-center"
    >
      <div className="pointer-events-auto flex h-[80px] w-full items-center justify-between bg-white/10 px-4 py-8 text-3xl backdrop-blur-sm md:px-40 xl:h-max xl:flex-col xl:justify-center xl:gap-y-10 xl:rounded-full xl:px-0 xl:text-xl">
        {navData.map((link) => {
          const isActive = isRouteActive(pathname, link.path);
          return (
            <Link
              key={link.path}
              href={link.path}
              aria-label={link.name}
              aria-current={isActive ? 'page' : undefined}
              className={`${isActive ? 'text-accent' : ''} group relative flex items-center rounded-md transition-all duration-300 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 hidden rounded-[3px] pr-14 xl:group-hover:flex xl:group-focus-visible:flex"
              >
                <div className="relative flex items-center bg-white p-[6px] text-primary">
                  <div className="text-[12px] font-semibold capitalize leading-none">
                    {link.name}
                  </div>
                  {/* triangle */}
                  <div className="absolute -right-2 border-y-[6px] border-l-8 border-r-0 border-solid border-y-transparent border-l-white" />
                </div>
              </div>
              <div aria-hidden="true">{link.icon}</div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default Nav;
