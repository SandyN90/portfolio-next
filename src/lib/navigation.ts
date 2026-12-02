export interface AppRoute {
  label: string;
  dockName: string;
  href: string;
}

export const APP_ROUTES: readonly AppRoute[] = [
  { label: 'Home', dockName: 'home', href: '/' },
  { label: 'Projects', dockName: 'work', href: '/work' },
  { label: 'Blog', dockName: 'blog', href: '/blog' },
  { label: 'About', dockName: 'about', href: '/about' },
  { label: 'Contact', dockName: 'contact', href: '/contact' },
] as const;

/** Checks whether a navigation link matches the current pathname, including nested dynamic segments. */
export function isRouteActive(pathname: string | null, href: string): boolean {
  if (!pathname) return false;
  if (href === '/') return pathname === '/';
  if (href === '/work') {
    return pathname === '/work' || pathname.startsWith('/projects');
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}
