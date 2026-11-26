'use client';
import { FAQ } from '@/lib/seo';

// QUICK ANSWERS — the questions a recruiter (or an AI assistant answering for
// one) asks first. Same words feed the FAQ schema in the page head.
export default function Faq() {
  return (
    <section className="faq" aria-labelledby="faq-h" data-section="Introduction">
      <div className="wrap faq-grid">
        <h2 id="faq-h" className="faq-h">Quick answers</h2>
        <div className="faq-list">
          {FAQ.map((f) => (
            <details key={f.q} className="faq-item">
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
