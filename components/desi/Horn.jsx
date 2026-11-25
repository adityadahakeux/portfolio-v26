'use client';
import { PERSON } from '@/content/site';

// "Horn OK Please" — painted on the back of trucks across India — reworked
// once, as the site's last call to action. Used here and nowhere else.
export default function HornOK() {
  return (
    <span className="horn-wrap">
      <a className="horn" href={PERSON.mailto} aria-describedby="horn-tip">
        <span className="horn-w is-1">Email</span>
        <span className="horn-ok">OK</span>
        <span className="horn-w is-2">Please</span>
      </a>
      <span className="horn-tip mono" id="horn-tip" role="tooltip">Maharashtra tried to ban this line on trucks in 2015. Not on portfolios.</span>
    </span>
  );
}
