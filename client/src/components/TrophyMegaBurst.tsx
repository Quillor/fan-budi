const CONFETTI_COLORS = ["#FFD700","#FF6B35","#4ECDC4","#45B7D1","#96CEB4","#FFEAA7","#DDA0DD","#98D8C8","#FF8B94","#A8E6CF","#FFB347","#87CEEB"];

export function TrophyMegaBurst() {
  const angles = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center z-40">
      <span className="absolute rounded-full" style={{ width:190, height:190, background:"radial-gradient(circle,rgba(255,215,0,0.45) 0%,rgba(255,165,0,0.15) 55%,transparent 75%)", animation:"fb-glow-pulse 0.9s ease-in-out forwards" }} />
      <span className="relative flex items-center justify-center" style={{ animation:"fb-trophy-bounce 1.0s ease-out forwards" }} aria-hidden>
        <svg viewBox="0 0 24 24" width={88} height={88}>
          <defs>
            <linearGradient id="goldBody2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFEC5C"/><stop offset="38%" stopColor="#FFD700"/><stop offset="72%" stopColor="#FFA500"/><stop offset="100%" stopColor="#E07B00"/>
            </linearGradient>
          </defs>
          <path d="M6 9H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3" stroke="#FFA500" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
          <path d="M18 9h3a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-3" stroke="#FFA500" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
          <path d="M6 4h12v9a6 6 0 0 1-12 0V4z" fill="url(#goldBody2)"/>
          <path d="M9 21h6" stroke="#FFD700" strokeWidth="2" strokeLinecap="round"/>
          <path d="M12 17v4" stroke="#FFA500" strokeWidth="1.8" strokeLinecap="round"/>
        </svg>
      </span>
      {angles.map((deg, i) => (
        <span key={i} className="absolute rounded-sm"
          style={{ width:i%2===0?"8px":"6px", height:i%3===0?"10px":"7px", backgroundColor:CONFETTI_COLORS[i%CONFETTI_COLORS.length],
            animation:`fb-particle 0.85s ease-out ${i*30}ms forwards`,
            "--tx":`${Math.cos((deg*Math.PI)/180)*70}px`,"--ty":`${Math.sin((deg*Math.PI)/180)*70}px`,
            transform:`rotate(${i*37}deg)` } as React.CSSProperties} />
      ))}
    </div>
  );
}
