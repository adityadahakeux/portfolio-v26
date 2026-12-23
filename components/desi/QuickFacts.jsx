'use client';
import { PERSON } from '@/content/site';

// THE TICKET — its own dark section under the hero. An Indian Railways-style
// platform ticket: everything a recruiter screens for, plus the one ask
// (fifteen minutes) on the stub. "AD-2026" and the barcode are decorative.
export default function QuickFacts() {
  return (
    <section className="tkt" aria-label="At a glance" data-section="Introduction" id="ticket">
      <div className="wrap">
        <div className="tkt-card">
          <div className="tkt-main">
            <div className="tkt-hd mono"><span>PLATFORM TICKET · ISSUED AT MUMBAI</span><span>NO. AD-2026</span></div>
            <div className="tkt-nm">
              <small className="mono">PASSENGER</small>
              <b>{PERSON.name}</b>
              <span>Senior Product Designer · enterprise, fintech and field-ops products</span>
            </div>
            <dl className="tkt-grid">
              <div><dt className="mono">NOW</dt><dd><img src="/logos/ebixcash-color.png" alt="EBIXCash" /></dd></div>
              <div><dt className="mono">EXPERIENCE</dt><dd>4 years</dd></div>
              <div><dt className="mono">WORKS ACROSS</dt><dd>Enterprise SaaS, fintech, field operations</dd></div>
              <div><dt className="mono">WRITE TO</dt><dd><a href={PERSON.mailto}>{PERSON.email}</a></dd></div>
            </dl>
            <div className="tkt-stamp" aria-hidden>OPEN<br />TO<br />ROLES</div>
          </div>
          <div className="tkt-stub">
            <span className="tkt-k mono">FARE</span>
            <b className="tkt-big">One cutting chai <span aria-hidden>☕</span></b>
            <p>Half a glass, a full conversation. Fifteen minutes is all I ask. The chai is on me.</p>
            <span className="tkt-bar" aria-hidden />
            <a className="tkt-lets mono" href={PERSON.mailto}>LET&apos;S TALK</a>
          </div>
        </div>
        <div className="tkt-actions">
          <a className="btn tkt-btn" href={PERSON.resume} download={PERSON.resumeName}>Download CV <span aria-hidden>↓</span></a>
          <a className="btn-text mono" href={PERSON.mailto}>Or just email →</a>
        </div>
      </div>
    </section>
  );
}
