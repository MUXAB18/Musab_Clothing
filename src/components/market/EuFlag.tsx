// The European flag as a stitched patch: twelve upright gold stars in a circle, 2 : 3.
const STAR = [...Array(10)].map((_, i) => {
  const r = i % 2 ? 21.2 : 55.6, a = (Math.PI / 5) * i - Math.PI / 2;
  return `${(r * Math.cos(a)).toFixed(1)},${(r * Math.sin(a)).toFixed(1)}`;
}).join(" ");

export default function EuFlag() {
  return (
    <span className="mk-flag">
      <svg width="150" height="100" viewBox="0 0 1500 1000" role="img" aria-label="Flag of Europe">
        <rect width="1500" height="1000" fill="#003399" />
        {[...Array(12)].map((_, i) => <polygon key={i} points={STAR} fill="#ffcc00" transform={`translate(${(750 + 333.3 * Math.sin((Math.PI / 6) * i)).toFixed(1)} ${(500 - 333.3 * Math.cos((Math.PI / 6) * i)).toFixed(1)})`} />)}
      </svg>
    </span>
  );
}
