// The flag of the United States as a stitched patch, drawn to the official proportions (10 : 19).
const H = 1000, W = 1900, STRIPE = H / 13, UW = 760, UH = STRIPE * 7;
const STAR = [...Array(10)].map((_, i) => {
  const r = i % 2 ? 11.8 : 30.8, a = (Math.PI / 5) * i - Math.PI / 2;
  return `${(r * Math.cos(a)).toFixed(1)},${(r * Math.sin(a)).toFixed(1)}`;
}).join(" ");

export default function UsFlag() {
  return (
    <span className="mk-flag">
      <svg width="190" height="100" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Flag of the United States">
        <rect width={W} height={H} fill="#fff" />
        {[0, 2, 4, 6, 8, 10, 12].map((i) => <rect key={i} y={i * STRIPE} width={W} height={STRIPE} fill="#b22234" />)}
        <rect width={UW} height={UH} fill="#3c3b6e" />
        {/* nine rows, six and five stars in turn */}
        {[...Array(9)].flatMap((_, row) => [...Array(row % 2 ? 5 : 6)].map((__, col) => (
          <polygon key={`${row}-${col}`} points={STAR} fill="#fff" transform={`translate(${(UW / 12) * (col * 2 + 1 + (row % 2))} ${(UH / 10) * (row + 1)})`} />
        )))}
      </svg>
    </span>
  );
}
