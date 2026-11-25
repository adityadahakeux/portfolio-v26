'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { scrollToId } from '@/components/RoleContext';
import { ANSWERS, PERSON } from '@/content/site';
import { WORK } from '@/content/work';

// COMMAND BAR — Cmd+K / Ctrl+K anywhere on the site.
// Jump to any section or case study, or read a short answer to the questions
// recruiters ask most. The answers are pre-written from the résumé: no AI, no
// running cost, and nothing can be said that Aditya hasn't approved.

const EMAIL = PERSON.mailto;

const SECTIONS = [
  { label: 'The work', hint: 'Five projects', id: 'work' },
  { label: 'One screen, rebuilt', hint: 'Before / after', id: 'proof' },
  { label: 'Method', hint: 'How I work', id: 'method' },
  { label: 'Archive', hint: 'Six more systems', id: 'archive' },
  { label: 'Engagements', hint: 'Client work', id: 'engagements' },
  { label: 'Contact', hint: 'Email, résumé', id: 'contact' },
];

const CASES = WORK.map((w) => ({ label: `${w.name} case study`, hint: w.sector, href: `/work/${w.slug}` }));

export default function CommandBar() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const [answer, setAnswer] = useState(null);
  const inputRef = useRef(null);
  const router = useRouter();
  const pathname = usePathname();
  const onHome = pathname === '/' || pathname.startsWith('/for/');

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOpen((o) => !o); }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener('open-cmdk', onOpen);
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('open-cmdk', onOpen); };
  }, []);

  useEffect(() => {
    if (!open) { setQ(''); setSel(0); setAnswer(null); return; }
    const t = setTimeout(() => inputRef.current?.focus(), 20);
    window.__lenis?.stop?.();
    return () => { clearTimeout(t); window.__lenis?.start?.(); };
  }, [open]);

  const items = useMemo(() => {
    const all = [
      ...ANSWERS.map((x) => ({ group: 'Quick answers', label: x.q, hint: 'Answer', run: () => setAnswer(x) })),
      ...SECTIONS.map((x) => ({ group: 'Go to', label: x.label, hint: x.hint, run: () => go(x.id) })),
      ...CASES.map((x) => ({ group: 'Case studies', label: x.label, hint: x.hint, run: () => { setOpen(false); router.push(x.href); } })),
      { group: 'Contact', label: 'Email Aditya', hint: 'adityadahake.ux@gmail.com', run: () => { window.location.href = EMAIL; } },
      { group: 'Contact', label: 'Download résumé', hint: 'PDF', run: () => { window.open(PERSON.resume, '_blank'); } },
      { group: 'Contact', label: 'LinkedIn', hint: 'in/aditya-dahake', run: () => { window.open(PERSON.linkedin, '_blank', 'noopener'); } },
    ];
    const n = q.trim().toLowerCase();
    return n ? all.filter((x) => (x.label + ' ' + x.hint).toLowerCase().includes(n)) : all;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, onHome]);

  function go(id) {
    setOpen(false);
    if (id.startsWith('/')) {
      const [path, hash] = id.split('#');
      if (hash && (onHome && (path === '/' || path === ''))) { setTimeout(() => scrollToId(hash), 60); return; }
      router.push(id); return;
    }
    if (onHome) setTimeout(() => scrollToId(id), 60);
    else router.push(`/#${id}`);
  }

  const onListKey = (e) => {
    if (e.key === 'Escape') { e.preventDefault(); answer ? setAnswer(null) : setOpen(false); return; }
    if (answer) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(items.length - 1, s + 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(0, s - 1)); }
    if (e.key === 'Enter' && items[sel]) { e.preventDefault(); items[sel].run(); }
  };

  if (!open) return null;

  let lastGroup = null;
  return (
    <div className="cmdk-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) setOpen(false); }} onKeyDown={onListKey}>
      <div className="cmdk" role="dialog" aria-modal="true" aria-label="Search the portfolio">
        {answer ? (
          <div className="cmdk-answer">
            <h3>{answer.q}</h3>
            <p>{answer.a}</p>
            <div className="cmdk-row">
              {answer.go && <button type="button" onClick={() => go(answer.go.href)}>{answer.go.label} →</button>}
              <a href={EMAIL}>Ask Aditya directly →</a>
              <button type="button" autoFocus onClick={() => setAnswer(null)} style={{ color: 'var(--ink-3)' }}>← Back</button>
            </div>
          </div>
        ) : (
          <>
            <input
              ref={inputRef}
              className="cmdk-input"
              placeholder="Ask a question, or jump to a project…"
              value={q}
              onChange={(e) => { setQ(e.target.value); setSel(0); }}
              aria-label="Search"
            />
            <div className="cmdk-list" role="listbox">
              {items.length === 0 && <div className="cmdk-empty">Nothing matches. Try a project name, or email Aditya.</div>}
              {items.map((it, i) => {
                const head = it.group !== lastGroup ? <div className="cmdk-group" key={'g' + i}>{it.group}</div> : null;
                lastGroup = it.group;
                return [
                  head,
                  <button
                    key={i}
                    type="button"
                    role="option"
                    aria-selected={i === sel}
                    className={`cmdk-item${i === sel ? ' on' : ''}`}
                    onMouseEnter={() => setSel(i)}
                    onClick={it.run}
                  >
                    <span>{it.label}</span><span className="hint">{it.hint}</span>
                  </button>,
                ];
              })}
            </div>
          </>
        )}
        <div className="cmdk-foot"><span>↑ ↓ to move · Enter to open · Esc to close</span><span>Answers written by Aditya, from his résumé</span></div>
      </div>
    </div>
  );
}
