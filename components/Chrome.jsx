'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PERSON } from '@/content/site';
import { useMumbaiTime } from '@/components/ui';
import { roleById } from '@/lib/roles';

// THE CHROME — the two bars that frame every page.
// Top: name, four destinations, search. It inverts itself over any background
// (mix-blend-mode: difference), so it never needs a backing panel.
// Bottom: a status line, like the systems Aditya designs — availability,
// where you are, who the site is set up for, and the time in Mumbai.

const LINKS = [
  { label: 'Work', href: '/#work' },
  { label: 'Method', href: '/#method' },
  { label: 'Archive', href: '/#archive' },
  { label: 'Contact', href: '/#contact' },
];

export function Nav() {
  const path = usePathname();
  const home = path === '/' || path.startsWith('/for/');
  const [isMac, setIsMac] = useState(true);
  useEffect(() => { setIsMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)); }, []);

  const go = (e, href) => {
    if (!home) return; // let Next route to the homepage anchor
    const id = href.split('#')[1];
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: id === 'work' ? -40 : 0 });
    else el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="nav">
      <Link href="/" className="nav-name" onClick={(e) => { if (home) { e.preventDefault(); window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: 'smooth' }); } }}>
        <svg className="nav-mark" width="34" height="25" viewBox="0 0 100 72" fill="none" aria-hidden>
          <rect x="10" y="10" width="80" height="52" stroke="currentColor" strokeWidth="2.4" />
          {[[10, 10], [90, 10], [10, 62], [90, 62]].map(([x, y]) => <rect key={x + '-' + y} x={x - 5.5} y={y - 5.5} width="11" height="11" fill="var(--paper)" stroke="currentColor" strokeWidth="2.4" />)}
          <text x="50" y="47" textAnchor="middle" fontFamily="var(--f-sans, sans-serif)" fontWeight="600" fontSize="34" letterSpacing="-1" fill="currentColor" stroke="none">AD</text>
        </svg>
        <span>Aditya Dahake</span>
      </Link>
      <nav className="nav-links" aria-label="Main">
        {LINKS.map((l) => (
          <Link key={l.label} href={l.href} className="nav-link" onClick={(e) => go(e, l.href)}>{l.label}</Link>
        ))}
      </nav>
      <button type="button" className="nav-search" onClick={() => window.dispatchEvent(new Event('open-cmdk'))} aria-label="Search the portfolio">
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden><circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.6" /><path d="M11 11l3.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
        <span className="nav-search-label">Ask</span>
        <kbd className="mono">{isMac ? '⌘K' : 'Ctrl K'}</kbd>
      </button>
    </header>
  );
}

export function StatusBar() {
  const time = useMumbaiTime();
  const [section, setSection] = useState('');
  const [role, setRole] = useState('');

  // what's on screen: any element with data-section
  useEffect(() => {
    const els = () => Array.from(document.querySelectorAll('[data-section]'));
    let io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setSection(e.target.dataset.section); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    const watch = () => { io.disconnect(); els().forEach((el) => io.observe(el)); };
    watch();
    const mo = new MutationObserver(() => watch());
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, []);

  // which role the site is set up for (RoleContext broadcasts it)
  useEffect(() => {
    try { const r = roleById(localStorage.getItem('ad-role')); if (r) setRole(r.chip); } catch {}
    const on = (e) => setRole(e.detail || '');
    window.addEventListener('role-change', on);
    return () => window.removeEventListener('role-change', on);
  }, []);

  return (
    <div className="status mono" role="contentinfo" aria-label="Status">
      <span className="status-cell"><i className="live-dot" /> Open to product design roles</span>
      <span className="status-cell status-mid">{section ? <>Viewing <b>{section}</b></> : ' '}</span>
      <span className="status-cell status-mid">{role ? <>Set up for <b>{role}</b></> : 'Not set up for a role yet'}</span>
      <span className="status-cell status-end">
        <a href={PERSON.mailto} className="status-link">Email</a>
        <span className="status-time">Mumbai {time || '--:--'}</span>
      </span>
    </div>
  );
}
