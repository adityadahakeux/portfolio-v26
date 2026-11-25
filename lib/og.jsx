import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
// SHARE CARDS — the picture WhatsApp, LinkedIn, Slack and Teams show when a
// link to this site is pasted. For many recruiters this card is the first
// screen they see, and it is what they forward to the hiring manager.
// Rules: the name and the role are readable even as a small thumbnail; one
// line of proof; the domain at the bottom so people know where it leads.

export const OG_SIZE = { width: 1200, height: 630 };

const PAPER = '#F2F0EA', INK = '#121211', MUTED = '#4A4842', SIGNAL = '#FF4F1A', YELLOW = '#F7D417';

function Board({ top, name }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', background: YELLOW, color: INK, border: `5px solid ${INK}`, borderRadius: 10, padding: '14px 34px 16px' }}>
      <div style={{ fontSize: 20, letterSpacing: 4, textTransform: 'uppercase' }}>{top}</div>
      <div style={{ fontSize: 50, fontWeight: 800, letterSpacing: 2, lineHeight: 1.05 }}>{name}</div>
    </div>
  );
}

export function homeCard() {
  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 76px', background: PAPER, color: INK, fontFamily: 'Geist' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 24, letterSpacing: 3, color: MUTED, textTransform: 'uppercase' }}>
        <div style={{ width: 12, height: 12, borderRadius: 6, background: '#1E9A54' }} />
        Open to product design roles
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 112, fontWeight: 700, lineHeight: 1.0, letterSpacing: -4 }}>Aditya Dahake</div>
        <div style={{ fontSize: 56, fontWeight: 600, lineHeight: 1.1, letterSpacing: -1.5, color: SIGNAL, marginTop: 10 }}>Product Designer · Fintech &amp; enterprise</div>
        <div style={{ marginTop: 26, fontSize: 30, color: MUTED }}>3.5+ years · wealth, custody and lending products · Mumbai, India</div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <span style={{ fontSize: 30, color: INK, fontWeight: 600 }}>adityadahake.com</span>
        <Board top="Now at · Mumbai" name="EBIXCASH" />
      </div>
    </div>
  );
}

export function caseCard({ name, title, plain, accent, kicker }) {
  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 76px', background: PAPER, color: INK, fontFamily: 'Geist', borderTop: `16px solid ${accent}` }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 24, letterSpacing: 3, color: MUTED, textTransform: 'uppercase' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 14 }}><div style={{ width: 14, height: 14, borderRadius: 7, background: accent }} />{kicker}</span>
        <span>Case study</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 40, fontWeight: 700, color: accent, letterSpacing: -0.5 }}>{name}</div>
        <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.04, letterSpacing: -2.5, marginTop: 8, maxWidth: 1050 }}>{title}</div>
        {plain && <div style={{ marginTop: 24, fontSize: 28, color: MUTED, maxWidth: 1000, lineHeight: 1.3 }}>{plain}</div>}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 28, color: MUTED }}>
        <span style={{ color: INK, fontWeight: 600 }}>Aditya Dahake · Product Designer</span>
        <span>adityadahake.com</span>
      </div>
    </div>
  );
}

// The site's own typeface, so the share card looks like the site.
export async function ogFonts() {
  const dir = join(process.cwd(), 'node_modules/geist/dist/fonts/geist-sans');
  const [r, s, b] = await Promise.all(['Geist-Regular.ttf', 'Geist-SemiBold.ttf', 'Geist-Bold.ttf'].map((f) => readFile(join(dir, f))));
  return [
    { name: 'Geist', data: r, weight: 400, style: 'normal' },
    { name: 'Geist', data: s, weight: 600, style: 'normal' },
    { name: 'Geist', data: b, weight: 700, style: 'normal' },
    { name: 'Geist', data: b, weight: 800, style: 'normal' },
  ];
}
