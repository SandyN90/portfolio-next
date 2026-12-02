'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import { Command } from 'cmdk';
import {
  HiArrowDownTray,
  HiClipboardDocument,
  HiCommandLine,
  HiDocumentText,
  HiEnvelope,
  HiHome,
  HiMoon,
  HiRectangleGroup,
  HiSun,
  HiUser,
  HiViewColumns,
} from 'react-icons/hi2';
import { Modal } from '@/components/ui/Modal';

export const OPEN_COMMAND_PALETTE_EVENT = 'open-command-palette';
const CONTACT_EMAIL = 'contact@esportfolio.dev';

export function triggerCommandPalette() {
  window.dispatchEvent(new Event(OPEN_COMMAND_PALETTE_EVENT));
}

/** Global Cmd+K / Ctrl+K command palette for navigation, theme toggle, email copy, and resume download. */
const CommandPalette = () => {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    const handleOpenEvent = () => setOpen(true);

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener(OPEN_COMMAND_PALETTE_EVENT, handleOpenEvent);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener(OPEN_COMMAND_PALETTE_EVENT, handleOpenEvent);
    };
  }, []);

  const runAction = useCallback((action: () => void) => {
    setOpen(false);
    action();
  }, []);

  const copyEmail = useCallback(() => {
    void navigator.clipboard?.writeText(CONTACT_EMAIL);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
    setOpen(false);
  }, []);

  const downloadResume = useCallback(() => {
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setOpen(false);
  }, []);

  const itemClass =
    'flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-700 dark:text-slate-200 aria-selected:bg-indigo-500/15 aria-selected:text-indigo-600 dark:aria-selected:text-indigo-300';

  return (
    <Modal
      open={open}
      onClose={() => setOpen(false)}
      title="Command Palette"
      description="Jump to pages or run quick actions."
      className="p-4"
    >
      <Command label="Global Command Menu" className="w-full">
        <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
          <HiCommandLine className="h-4 w-4 text-slate-400" />
          <Command.Input
            autoFocus
            placeholder="Type a command or search..."
            className="w-full bg-transparent text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
          />
        </div>
        <Command.List className="mt-3 max-h-72 overflow-y-auto space-y-1">
          <Command.Empty className="py-6 text-center text-sm text-slate-500">
            No matching commands found.
          </Command.Empty>

          <Command.Group
            heading="Navigation"
            className="px-1 py-1 text-xs font-medium text-slate-500 dark:text-slate-400"
          >
            <Command.Item
              value="home"
              onSelect={() => runAction(() => router.push('/'))}
              className={itemClass}
            >
              <HiHome className="h-4 w-4" />
              <span>Home</span>
            </Command.Item>
            <Command.Item
              value="work projects"
              onSelect={() => runAction(() => router.push('/work'))}
              className={itemClass}
            >
              <HiViewColumns className="h-4 w-4" />
              <span>Projects / Work</span>
            </Command.Item>
            <Command.Item
              value="blog articles"
              onSelect={() => runAction(() => router.push('/blog'))}
              className={itemClass}
            >
              <HiDocumentText className="h-4 w-4" />
              <span>Blog</span>
            </Command.Item>
            <Command.Item
              value="about"
              onSelect={() => runAction(() => router.push('/about'))}
              className={itemClass}
            >
              <HiUser className="h-4 w-4" />
              <span>About</span>
            </Command.Item>
            <Command.Item
              value="services"
              onSelect={() => runAction(() => router.push('/services'))}
              className={itemClass}
            >
              <HiRectangleGroup className="h-4 w-4" />
              <span>Services</span>
            </Command.Item>
            <Command.Item
              value="contact"
              onSelect={() => runAction(() => router.push('/contact'))}
              className={itemClass}
            >
              <HiEnvelope className="h-4 w-4" />
              <span>Contact</span>
            </Command.Item>
          </Command.Group>

          <Command.Separator className="my-2 h-px bg-slate-200 dark:bg-slate-800" />

          <Command.Group
            heading="Quick Actions"
            className="px-1 py-1 text-xs font-medium text-slate-500 dark:text-slate-400"
          >
            <Command.Item
              value="copy email"
              onSelect={copyEmail}
              className={itemClass}
            >
              <HiClipboardDocument className="h-4 w-4" />
              <span>
                {copied ? 'Email Copied!' : `Copy Email (${CONTACT_EMAIL})`}
              </span>
            </Command.Item>
            <Command.Item
              value="toggle theme dark light"
              onSelect={() =>
                runAction(() =>
                  setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
                )
              }
              className={itemClass}
            >
              {resolvedTheme === 'dark' ? (
                <HiSun className="h-4 w-4" />
              ) : (
                <HiMoon className="h-4 w-4" />
              )}
              <span>Toggle Dark / Light Theme</span>
            </Command.Item>
            <Command.Item
              value="download resume cv pdf"
              onSelect={downloadResume}
              className={itemClass}
            >
              <HiArrowDownTray className="h-4 w-4" />
              <span>Download Resume</span>
            </Command.Item>
          </Command.Group>
        </Command.List>
      </Command>
    </Modal>
  );
};

export default CommandPalette;
