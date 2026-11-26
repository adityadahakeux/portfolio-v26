'use client';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

// PROOF OF WORK — a small chip. Hover (or keyboard focus) shows the video's own
// YouTube thumbnail; click plays it right here in a lightbox (privacy-friendly
// youtube-nocookie embed), with a plain link to open it on YouTube instead.
// Thumbnails come from YouTube's standard image URL for the video id.

export default function ProofVideo({ id, label = 'Watch it in action', name = 'video' }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [open]);

  return (
    <span className="pv">
      <button type="button" className="pv-chip" onClick={() => setOpen(true)} aria-haspopup="dialog">
        <span className="pv-play" aria-hidden><svg viewBox="0 0 12 12"><path d="M3 1.5 L10.5 6 L3 10.5Z" fill="currentColor" /></svg></span>
        <span className="pv-label">{label}</span>
        <span className="pv-pop" aria-hidden>
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" width="320" height="180" />
          <i className="pv-pop-play"><svg viewBox="0 0 12 12"><path d="M3 1.5 L10.5 6 L3 10.5Z" fill="currentColor" /></svg></i>
        </span>
      </button>
      {mounted && open && createPortal(
        <div className="pv-lb" role="dialog" aria-modal="true" aria-label={`Play ${name}`} onClick={() => setOpen(false)}>
          <div className="pv-box" onClick={(e) => e.stopPropagation()}>
            <div className="pv-frame">
              <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={name} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
            </div>
            <div className="pv-bar mono">
              <a href={`https://youtu.be/${id}`} target="_blank" rel="noopener noreferrer">Open on YouTube ↗</a>
              <button type="button" onClick={() => setOpen(false)} autoFocus>Close</button>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </span>
  );
}
