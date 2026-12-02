'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HiBars3, HiCommandLine, HiXMark } from 'react-icons/hi2';
import { triggerCommandPalette } from './CommandPalette';
import ThemeToggle from './ThemeToggle';

const navbarLinks = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/work' },
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const;

/** Sticky glassmorphism top navigation bar with mobile drawer, theme toggle, and Cmd+K trigger. */
const Navbar = () => {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [mobileOpen]);

  return (
    <nav
      aria-label="Primary navigation"
      className="sticky top-0 z-40 w-full border-b border-white/10 bg-primary/40 backdrop-blur-md"
    >
      <div className="container mx-auto flex h-16 items-center justify-between">
        <Link
          href="/"
          className="font-mono text-sm font-semibold tracking-tight text-white hover:text-accent transition-colors"
        >
          esportfolio<span className="text-accent">.</span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {navbarLinks.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors hover:text-accent ${
                  active ? 'text-accent' : 'text-white/75'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={triggerCommandPalette}
            aria-label="Open command palette"
            className="hidden sm:inline-flex h-9 items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3 font-mono text-xs text-white/80 backdrop-blur-sm transition-colors hover:border-accent/60 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <HiCommandLine className="h-3.5 w-3.5" />
            <span>Cmd+K</span>
          </button>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={
              mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white/80 backdrop-blur-sm transition-colors hover:border-accent/60 hover:text-accent"
          >
            {mobileOpen ? (
              <HiXMark className="h-5 w-5" />
            ) : (
              <HiBars3 className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="md:hidden border-t border-white/10 bg-primary/95 backdrop-blur-md">
          <div className="container mx-auto flex flex-col gap-2 py-4">
            {navbarLinks.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-white/10 hover:text-accent ${
                    active ? 'text-accent bg-white/5' : 'text-white/80'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                triggerCommandPalette();
              }}
              className="mt-1 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3 py-2 font-mono text-xs text-white/80 hover:text-accent"
            >
              <HiCommandLine className="h-3.5 w-3.5" />
              <span>Open Command Palette (Cmd+K)</span>
            </button>
          </div>
        </div>
      ) : null}
    </nav>
  );
};

export default Navbar;
