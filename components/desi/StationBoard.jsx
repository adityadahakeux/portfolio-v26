// THE MUMBAI STATION BOARD — the white diamond with the red ring and blue
// bar that hangs on every suburban platform: local name on top, the roundel
// in the middle, the English name along the bottom edge.
// Here the bar carries the English name (so everyone can read it) and the
// Devanagari sits above it, the way it does on the real boards.
export default function StationBoard({ mr, en, foot, size = 'md', tilt = 0, className = '' }) {
  return (
    <div className={`sb sb-${size} ${className}`} style={{ '--tilt': `${tilt}deg` }} role="img" aria-label={`${en}${foot ? ', ' + foot : ''}`}>
      <div className="sb-diamond" aria-hidden />
      <div className="sb-face" aria-hidden>
        <span className="sb-mr" lang="mr">{mr}</span>
        <span className="sb-roundel">
          <span className="sb-ring" />
          <span className="sb-bar">{en}</span>
        </span>
        {foot && <span className="sb-foot">{foot}</span>}
      </div>
    </div>
  );
}
