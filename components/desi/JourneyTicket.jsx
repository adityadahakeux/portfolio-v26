// Journey ticket — the section's heading, set as an Indian Railways ticket:
// "From the Cotton City to Mumbai fintech." Yavatmal (cotton boll) to Mumbai
// (vada pav). Quiet by design: the yellow EBIXCASH board stays the loud
// element beside it. Every word is a fact already on the site.

function Boll() {
  return (
    <svg className="jt-boll" viewBox="0 0 80 80" aria-hidden="true">
      <defs>
        <radialGradient id="jtw" cx="36%" cy="30%" r="80%">
          <stop offset="0" stopColor="#fff" /><stop offset=".65" stopColor="#F6F3EC" /><stop offset="1" stopColor="#D9D3C4" />
        </radialGradient>
        <linearGradient id="jtbr" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8A7351" /><stop offset="1" stopColor="#4F412D" />
        </linearGradient>
      </defs>
      <ellipse cx="40" cy="74" rx="22" ry="4" fill="#000" opacity=".12" />
      <path d="M40 70 L8 46 L18 41 L33 54Z" fill="url(#jtbr)" />
      <path d="M40 70 L72 46 L62 41 L47 54Z" fill="url(#jtbr)" />
      <path d="M40 72 L24 42 L37 47 L40 60 L43 47 L56 42Z" fill="#4F412D" />
      <circle cx="24" cy="35" r="17" fill="url(#jtw)" />
      <circle cx="56" cy="35" r="17" fill="url(#jtw)" />
      <circle cx="40" cy="20" r="18" fill="url(#jtw)" />
      <circle cx="40" cy="37" r="16" fill="url(#jtw)" />
      <path d="M31 16 q8 -6 16 0 M17 33 q6 -5 13 -2 M50 31 q7 -3 14 2" stroke="#D2CCBB" strokeWidth="1.3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

// Vada pav — Mumbai's own street food, as a cute cartoon. (A small flat Gateway
// of India reads as a dargah at icon size, so Mumbai gets the vada pav.)
function VadaPav() {
  return (
    <svg className="jt-vp" viewBox="0 0 80 80" aria-hidden="true">
      <defs>
        <linearGradient id="jvt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F0BE68" /><stop offset="1" stopColor="#D8953F" /></linearGradient>
        <linearGradient id="jvb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E9B867" /><stop offset="1" stopColor="#C98A3A" /></linearGradient>
        <radialGradient id="jvp" cx="40%" cy="35%" r="80%"><stop offset="0" stopColor="#F6B84A" /><stop offset="1" stopColor="#DE8A22" /></radialGradient>
      </defs>
      <ellipse cx="40" cy="74" rx="26" ry="4" fill="#000" opacity=".12" />
      <path d="M10 52 Q10 70 26 70 H54 Q70 70 70 52 Z" fill="url(#jvb)" />
      <path d="M14 50 Q40 58 66 50 L67 56 Q40 64 13 56Z" fill="#F6E3B4" />
      <ellipse cx="40" cy="48" rx="25" ry="10" fill="url(#jvp)" />
      <g fill="#C97A1C" opacity=".55"><circle cx="26" cy="46" r="1.6" /><circle cx="36" cy="51" r="1.4" /><circle cx="48" cy="46" r="1.6" /><circle cx="57" cy="50" r="1.3" /><circle cx="41" cy="44" r="1.2" /></g>
      <path d="M9 46 Q8 14 40 13 Q72 14 71 46 Q40 36 9 46Z" fill="url(#jvt)" />
      <path d="M18 26 Q24 17 36 16" stroke="#FBDC9A" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".8" />
      <circle cx="31" cy="30" r="2.8" fill="#3A2A1A" /><circle cx="49" cy="30" r="2.8" fill="#3A2A1A" />
      <circle cx="32" cy="29" r=".9" fill="#fff" /><circle cx="50" cy="29" r=".9" fill="#fff" />
      <path d="M35 36 Q40 41 45 36" stroke="#3A2A1A" strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="24" cy="37" r="3.6" fill="#F08A7A" opacity=".55" /><circle cx="56" cy="37" r="3.6" fill="#F08A7A" opacity=".55" />
      <path d="M62 50 Q74 44 76 54 Q70 52 64 56Z" fill="#4E9A3F" />
      <path d="M62 50 Q70 47 75 51" stroke="#2F6F2A" strokeWidth="1" fill="none" />
    </svg>
  );
}

// A small steam passenger train, muted colours, sitting on the track line.
function Train() {
  const coach = (x) => (
    <g key={x}>
      <rect x={x} y="16" width="62" height="30" rx="3" fill="#FBFAF6" stroke="#7A776E" strokeWidth="1.2" />
      <rect x={x} y="35" width="62" height="4" fill="#EBA58C" />
      <g fill="#D5E3EC" stroke="#7A776E" strokeWidth=".7">
        {[5, 16, 27, 38, 49].map((d) => <rect key={d} x={x + d} y="21" width="7" height="8" />)}
      </g>
      <circle cx={x + 13} cy="47" r="4" fill="#5F5C54" /><circle cx={x + 49} cy="47" r="4" fill="#5F5C54" />
    </g>
  );
  return (
    <svg className="jt-train" viewBox="0 -14 220 65" aria-hidden="true">
      {coach(6)}
      <line x1="68" y1="40" x2="72" y2="40" stroke="#7A776E" strokeWidth="2" />
      {coach(72)}
      <line x1="134" y1="40" x2="138" y2="40" stroke="#7A776E" strokeWidth="2" />
      <rect x="138" y="22" width="24" height="24" fill="#5A5750" />
      <rect x="143" y="27" width="11" height="9" fill="#F1DE9A" />
      <rect x="162" y="28" width="50" height="18" rx="5" fill="#E8896A" stroke="#7A776E" strokeWidth="1.2" />
      <rect x="195" y="17" width="8" height="12" fill="#5A5750" /><rect x="191" y="14" width="16" height="4" rx="1" fill="#5A5750" />
      <path d="M172 28 q6 -8 12 0Z" fill="#5A5750" />
      <circle cx="214" cy="38" r="3" fill="#F1DE9A" stroke="#7A776E" strokeWidth=".8" />
      <circle cx="150" cy="46" r="5" fill="#5F5C54" /><circle cx="172" cy="47" r="4" fill="#5F5C54" /><circle cx="188" cy="47" r="4" fill="#5F5C54" /><circle cx="204" cy="47" r="4" fill="#5F5C54" />
      <g fill="#D4CFC2"><circle cx="199" cy="6" r="3.5" opacity=".9" /><circle cx="208" cy="-1" r="5" opacity=".7" /><circle cx="219" cy="-8" r="6" opacity=".5" /></g>
    </svg>
  );
}

export default function JourneyTicket() {
  return (
    <div className="jt" role="group" aria-label="Journey ticket: from Yavatmal, the Cotton City, to Mumbai">
      <div className="jt-top">
        <h2 className="jt-title">From the Cotton City <span>to Mumbai fintech.</span></h2>
        <span className="jt-stamp mono" aria-hidden="true">Boarded</span>
      </div>
      <div className="jt-perf" aria-hidden="true" />
      <div className="jt-route" aria-hidden="true">
        <Boll />
        <span className="jt-track"><Train /></span>
        <VadaPav />
      </div>
      <div className="jt-places">
        <div><b className="mono">Yavatmal</b><span lang="mr">यवतमाळ · Cotton City</span></div>
        <div className="jt-places-r"><b className="mono">Mumbai</b><span lang="mr">मुंबई · Financial capital</span></div>
      </div>
      <div className="jt-perf" aria-hidden="true" />
      <div className="jt-foot mono" aria-hidden="true">
        <span><em>Train</em> Passenger</span>
        <span><em>Class</em> Product design</span>
        <span className="jt-fare"><em>Fare</em> Paid in learning</span>
      </div>
    </div>
  );
}
