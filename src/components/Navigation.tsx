'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { buildContactHref } from '@/lib/track';
import BrandMark from './BrandMark';
import TrackedLink from './TrackedLink';

const links = [
  { href: '/services/', routePrefix: '/services', sectionId: 'services', label: 'Services' },
  { href: '/work/', routePrefix: '/work', sectionId: 'projects', label: 'Work' },
  { href: '/tools/', routePrefix: '/tools', label: 'Tools' },
  { href: '/guides/', routePrefix: '/guides', label: 'Guides' },
  { href: '/#pricing', sectionId: 'pricing', label: 'Pricing' },
  { href: '/#about', sectionId: 'about', label: 'Meet me' },
];

const mockupHref = buildContactHref({ intent: 'mockup' });

export default function Navigation() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const root = document.documentElement;
    const previousHeight = root.style.getPropertyValue('--navigation-height');
    const updateHeight = () => {
      root.style.setProperty('--navigation-height', `${nav.getBoundingClientRect().height}px`);
    };
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(nav, { box: 'border-box' });
    return () => {
      observer.disconnect();
      if (previousHeight) root.style.setProperty('--navigation-height', previousHeight);
      else root.style.removeProperty('--navigation-height');
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled((prev) => {
        const next = window.scrollY > 10;
        return prev === next ? prev : next;
      });
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['hero', ...links.map((link) => link.sectionId).filter((id): id is string => Boolean(id)), 'contact'];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((s): s is HTMLElement => s !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setIsOpen(false);
        toggleButtonRef.current?.focus();
        return;
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (
        menuRef.current?.contains(target) ||
        toggleButtonRef.current?.contains(target)
      ) {
        return;
      }
      setIsOpen(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    const desktop = window.matchMedia('(min-width: 1024px)');
    const closeOnDesktop = () => {
      if (desktop.matches) setIsOpen(false);
    };
    desktop.addEventListener('change', closeOnDesktop);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
      desktop.removeEventListener('change', closeOnDesktop);
    };
  }, [isOpen]);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  const isLinkActive = (link: (typeof links)[number]) => {
    if (link.routePrefix && pathname?.startsWith(link.routePrefix)) {
      return true;
    }
    if (pathname === '/' && link.sectionId && activeSection === link.sectionId) {
      return true;
    }
    return false;
  };

  return (
    <nav
      ref={navRef}
      aria-label="Primary navigation"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsOpen(false);
        }
      }}
      className={`page-gutter site-navigation sticky top-0 z-50 isolate w-full border-b pt-[env(safe-area-inset-top,0px)] transition-[background-color,border-color,backdrop-filter] duration-300 ${
        isScrolled
          ? 'border-line bg-paper/95 backdrop-blur-md'
          : 'border-line bg-paper lg:border-transparent lg:bg-paper/90'
      }`}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-2 py-3 sm:py-4 lg:flex-wrap">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center whitespace-nowrap text-base font-semibold tracking-[-0.025em] text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:text-lg"
        >
          <BrandMark />
        </Link>

        <div className="hidden min-w-0 flex-wrap items-center gap-x-5 gap-y-2 lg:flex xl:gap-x-7">
          {links.map((link) => {
            const isActive = isLinkActive(link);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative inline-flex min-h-11 items-center whitespace-nowrap text-sm font-medium transition-colors after:absolute after:bottom-0 after:left-0 after:h-px after:bg-accent after:transition-all after:duration-200 hover:text-ink hover:after:w-full focus-visible:outline-none focus-visible:text-ink focus-visible:after:w-full ${
                  isActive ? 'text-ink after:w-full' : 'text-muted after:w-0'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <TrackedLink
            href={mockupHref}
            eventProps={{ location: 'nav_desktop', label: 'Get a free mockup', intent: 'mockup' }}
            className="inline-flex min-h-11 items-center border border-ink bg-ink px-4 text-sm font-semibold text-paper-light transition-colors hover:border-accent hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent xl:px-5"
          >
            Get a free mockup
          </TrackedLink>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <TrackedLink
            href={mockupHref}
            eventProps={{ location: 'nav_mobile_bar', label: 'Free mockup', intent: 'mockup' }}
            onClick={closeMenu}
            className="inline-flex min-h-11 items-center border border-ink bg-ink px-3.5 text-xs font-semibold text-paper-light transition-colors hover:border-accent hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-4 sm:text-sm"
          >
            Free mockup
          </TrackedLink>
          <button
            ref={toggleButtonRef}
            onClick={toggleMenu}
            className="flex h-[44px] w-[44px] shrink-0 items-center justify-center text-ink transition-colors hover:bg-paper-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>

        <div
          ref={menuRef}
          id="mobile-menu"
          hidden={!isOpen}
          className="mobile-menu-viewport absolute left-0 right-0 top-full z-10 overflow-y-auto overscroll-contain border-b border-line bg-paper shadow-lg lg:hidden"
        >
          <div className="page-gutter mx-auto flex max-w-7xl flex-col gap-1 py-5">
            {links.map((link) => {
              const isActive = isLinkActive(link);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-12 items-center border-b border-line text-base font-medium transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                    isActive ? 'text-ink' : 'text-muted'
                  }`}
                  onClick={closeMenu}
                >
                  {link.label}
                </Link>
              );
            })}
            <TrackedLink
              href={mockupHref}
              eventProps={{ location: 'nav_mobile_drawer', label: 'Request a free mockup', intent: 'mockup' }}
              className="mt-4 inline-flex min-h-12 w-full items-center justify-center border border-ink bg-ink px-6 text-base font-semibold text-paper-light transition-colors hover:border-accent hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:w-fit"
              onClick={closeMenu}
            >
              Request a free mockup
            </TrackedLink>
          </div>
        </div>
      </div>
    </nav>
  );
}
