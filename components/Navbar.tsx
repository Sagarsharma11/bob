'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import type { IconType } from 'react-icons';
import {
  LuChartColumn,
  LuChevronDown,
  LuCoins,
  LuCrown,
  LuHouse,
  LuImages,
  LuMenu,
  LuNewspaper,
  LuUserPlus,
  LuX,
} from 'react-icons/lu';
import DarkModeToggle from './DarkModeToggle';

interface NavItem {
  href: string;
  label: string;
  icon: IconType;
  hint?: string;
}

const navLinks: NavItem[] = [
  { href: '/', label: 'Home', icon: LuHouse },
  { href: '/blog', label: 'Blogs', icon: LuNewspaper },
  { href: '/blog/blasters-of-bharat-match-gallery', label: 'Gallery', icon: LuImages },
  { href: '/blog/blasters-of-bharat-team-stats', label: 'Team Stats', icon: LuChartColumn },
];

const moreLinks: NavItem[] = [
  { href: '/captains', label: 'Captains Corner', icon: LuCrown, hint: 'Who leads us best' },
  { href: '/toss', label: 'Coin Toss', icon: LuCoins, hint: 'Settle it fairly' },
];

const joinLink: NavItem = { href: '/join', label: 'Join Us', icon: LuUserPlus, hint: 'Play with the team' };

function isActive(pathname: string, href: string) {
  if (href === '/') return pathname === '/';
  if (href === '/blog') {
    // "Blogs" is active on the list and on posts that are not their own nav item
    return (
      pathname === '/blog' ||
      (pathname.startsWith('/blog/') && !navLinks.some((l) => l.href === pathname))
    );
  }
  return pathname === href;
}

export default function Navbar() {
  const pathname = usePathname() || '/';
  const [isOpen, setIsOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setMoreOpen(false);
        setIsOpen(false);
      }
    }
    function handleScroll() {
      setScrolled(window.scrollY > 8);
    }
    handleScroll();
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKey);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKey);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Close menus on navigation
  useEffect(() => {
    setIsOpen(false);
    setMoreOpen(false);
  }, [pathname]);

  // Lock body scroll when the drawer is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const moreActive = moreLinks.some((l) => isActive(pathname, l.href));

  return (
    <>
      <nav
        className={`sticky top-0 z-50 border-b backdrop-blur-xl transition-all duration-300 ${
          scrolled
            ? 'border-slate-200/80 bg-white/85 shadow-sm dark:border-white/10 dark:bg-ink-950/85'
            : 'border-transparent bg-white/70 dark:bg-ink-950/70'
        }`}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between md:h-[72px]">
            {/* Logo */}
            <Link href="/" className="group flex items-center gap-3" aria-label="Blasters of Bharat home">
              <span className="relative">
                <Image
                  src="/images/BOB.png"
                  alt=""
                  width={44}
                  height={44}
                  priority
                  className="h-10 w-10 rounded-full ring-2 ring-brand-500/30 transition-transform duration-300 group-hover:rotate-[-8deg] md:h-11 md:w-11"
                />
              </span>
              <span className="leading-none">
                <span className="block font-display text-2xl tracking-wide text-ink-900 dark:text-white md:text-[26px]">
                  Blasters <span className="text-brand-500">of</span> Bharat
                </span>
                <span className="hidden text-[10px] font-bold uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400 sm:block">
                  Weekend Cricket Club
                </span>
              </span>
            </Link>

            {/* Desktop menu */}
            <div className="hidden items-center gap-1 md:flex">
              {navLinks.map((link) => {
                const active = isActive(pathname, link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={`relative rounded-full px-4 py-2 text-[15px] font-semibold transition-colors duration-200 ${
                      active
                        ? 'text-brand-600 dark:text-brand-400'
                        : 'text-slate-600 hover:text-ink-900 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {link.label}
                    {active && (
                      <span className="absolute inset-x-4 -bottom-[13px] h-[3px] rounded-full bg-brand-500 md:-bottom-[17px]" />
                    )}
                  </Link>
                );
              })}

              {/* More dropdown */}
              <div className="relative" ref={moreRef}>
                <button
                  type="button"
                  onClick={() => setMoreOpen((v) => !v)}
                  aria-expanded={moreOpen}
                  aria-haspopup="menu"
                  className={`flex cursor-pointer items-center gap-1 rounded-full px-4 py-2 text-[15px] font-semibold transition-colors duration-200 ${
                    moreActive
                      ? 'text-brand-600 dark:text-brand-400'
                      : 'text-slate-600 hover:text-ink-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  More
                  <LuChevronDown
                    aria-hidden
                    className={`h-4 w-4 transition-transform duration-200 ${moreOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {moreOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-3 w-64 animate-pop-in overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-ink-900/10 dark:border-white/10 dark:bg-ink-900"
                  >
                    {moreLinks.map((link) => {
                      const Icon = link.icon;
                      return (
                        <Link
                          key={link.href}
                          href={link.href}
                          role="menuitem"
                          className="group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors duration-150 hover:bg-slate-50 dark:hover:bg-white/5"
                        >
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-500 group-hover:text-white dark:bg-brand-500/10 dark:text-brand-400">
                            <Icon aria-hidden className="h-5 w-5" />
                          </span>
                          <span>
                            <span className="block text-sm font-bold text-ink-900 dark:text-white">{link.label}</span>
                            <span className="block text-xs text-slate-500 dark:text-slate-400">{link.hint}</span>
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              <span className="mx-2 h-6 w-px bg-slate-200 dark:bg-white/10" aria-hidden />
              <DarkModeToggle />
              <Link href={joinLink.href} className="btn-primary ml-2 !px-5 !py-2.5">
                <LuUserPlus aria-hidden className="h-4 w-4" />
                Join Us
              </Link>
            </div>

            {/* Mobile controls */}
            <div className="flex items-center gap-2 md:hidden">
              <DarkModeToggle />
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-slate-200 text-ink-900 transition-colors hover:border-brand-300 hover:text-brand-600 dark:border-white/10 dark:text-white"
                aria-label="Open menu"
                aria-expanded={isOpen}
              >
                <LuMenu aria-hidden className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile drawer backdrop */}
      <div
        className={`fixed inset-0 z-[60] bg-ink-950/60 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={() => setIsOpen(false)}
        aria-hidden
      />

      {/* Mobile drawer */}
      <aside
        className={`fixed right-0 top-0 z-[70] flex h-full w-[85%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ease-out dark:bg-ink-900 md:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-label="Site menu"
        aria-hidden={!isOpen}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-white/10">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/images/BOB.png" alt="" width={36} height={36} className="h-9 w-9 rounded-full" />
            <span className="font-display text-2xl text-ink-900 dark:text-white">
              Blasters <span className="text-brand-500">of</span> Bharat
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/5"
            aria-label="Close menu"
          >
            <LuX aria-hidden className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-4">
          {[...navLinks, ...moreLinks].map((link, i) => {
            const Icon = link.icon;
            const active = isActive(pathname, link.href);
            return (
              <div key={link.href}>
                {i === navLinks.length && (
                  <p className="px-4 pb-2 pt-5 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">
                    More
                  </p>
                )}
                <Link
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={`flex min-h-[48px] items-center gap-3 rounded-xl px-4 py-3 font-semibold transition-colors duration-150 ${
                    active
                      ? 'bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-400'
                      : 'text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-white/5'
                  }`}
                >
                  <Icon aria-hidden className="h-5 w-5 shrink-0" />
                  {link.label}
                </Link>
              </div>
            );
          })}
        </div>

        <div className="border-t border-slate-200 p-4 dark:border-white/10">
          <Link href={joinLink.href} className="btn-primary w-full">
            <LuUserPlus aria-hidden className="h-4 w-4" />
            Join the team
          </Link>
          <div className="tricolor mt-4 h-1 rounded-full opacity-80" aria-hidden />
        </div>
      </aside>
    </>
  );
}
