import { Reveal } from '@/components/ui';

// WHAT MADE IT HARD — read in three seconds. Each row is the problem in a
// few words, an arrow, and the fix in a few words. Nothing else.
export default function Hard({ items }) {
  return (
    <ol className="hard2">
      {items.map((x, i) => (
        <Reveal as="li" key={x.p} className="hard2-row" delay={i * 0.06}>
          <span className="hard2-p"><i aria-hidden>!</i>{x.p}</span>
          <span className="hard2-arrow" aria-hidden />
          <span className="hard2-f"><i aria-hidden>✓</i>{x.f}</span>
        </Reveal>
      ))}
    </ol>
  );
}
