'use client';
import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { DEFAULT_ORDER, roleById } from '@/lib/roles';

// Which role the visitor is hiring for. Set three ways:
//  1. an application link (/for/fintech) passes it in as `initialRole`
//  2. an answer in the opening conversation (or the chips above the index)
//  3. a return visit (remembered in this browser only)
//
// When the role changes, the address bar becomes /for/<role>. Vercel Web
// Analytics counts that as a page view, so the dashboard shows which roles
// visit, on the free plan, with no custom events.

const RoleCtx = createContext({ role: null, order: DEFAULT_ORDER, setRole: () => {} });
const KEY = 'ad-role';

export function RoleProvider({ initialRole = null, children }) {
  const [role, setRoleState] = useState(() => roleById(initialRole));

  // return visit: restore the last choice, but never override an application link
  useEffect(() => {
    if (initialRole) {
      try { localStorage.setItem(KEY, initialRole); } catch {}
      return;
    }
    try {
      const saved = roleById(localStorage.getItem(KEY));
      if (saved) setRoleState(saved);
    } catch {}
  }, [initialRole]);

  const setRole = useCallback((id) => {
    const next = roleById(id);
    setRoleState(next);
    try { next ? localStorage.setItem(KEY, next.id) : localStorage.removeItem(KEY); } catch {}
    try { window.history.replaceState(null, '', next ? `/for/${next.id}` : '/'); } catch {}
  }, []);

  // tell the status bar
  useEffect(() => {
    try { window.dispatchEvent(new CustomEvent('role-change', { detail: role ? role.chip : '' })); } catch {}
  }, [role]);

  const order = role ? role.order : DEFAULT_ORDER;
  return <RoleCtx.Provider value={{ role, order, setRole }}>{children}</RoleCtx.Provider>;
}

export const useRole = () => useContext(RoleCtx);

// Scroll to a section through Lenis when it's running, so the motion matches
// the rest of the site.
export function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -72 });
  else el.scrollIntoView({ behavior: 'smooth' });
}
