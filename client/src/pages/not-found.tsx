import { useState, useEffect, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { TrophyMegaBurst } from "@/components/TrophyMegaBurst";

const SCORE_KEY = "bball404_score";

type ShotState = "idle" | "shooting" | "scored" | "miss-left" | "miss-right";

export default function NotFound() {
  const [score, setScore] = useState<number>(() => {
    try { return parseInt(localStorage.getItem(SCORE_KEY) || "0", 10) || 0; }
    catch { return 0; }
  });
  const [ballX, setBallX] = useState(50);
  const [shotState, setShotState] = useState<ShotState>("idle");
  const [showTrophy, setShowTrophy] = useState(false);
  const animFrameRef = useRef<number | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dirRef = useRef(1);
  const ballXRef = useRef(50);
  const lastTimeRef = useRef<number | null>(null);

  const SPEED = 22;

  useEffect(() => {
    let running = true;
    function tick(now: number) {
      if (!running) return;
      if (shotState !== "idle") return;
      const dt = lastTimeRef.current === null ? 0 : (now - lastTimeRef.current) / 1000;
      lastTimeRef.current = now;
      ballXRef.current += dirRef.current * SPEED * dt;
      if (ballXRef.current >= 95) { ballXRef.current = 95; dirRef.current = -1; }
      if (ballXRef.current <= 5)  { ballXRef.current = 5;  dirRef.current =  1; }
      setBallX(ballXRef.current);
      animFrameRef.current = requestAnimationFrame(tick);
    }
    if (shotState === "idle") {
      lastTimeRef.current = null;
      animFrameRef.current = requestAnimationFrame(tick);
    }
    return () => {
      running = false;
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [shotState]);

  const handleShot = useCallback(() => {
    if (shotState !== "idle") return;
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    const x = ballXRef.current;
    const isHit = x >= 35 && x <= 65;
    const isMissLeft = x < 35;

    if (isHit) {
      setShotState("scored");
      setShowTrophy(true);
      const newScore = score + 1;
      setScore(newScore);
      try { localStorage.setItem(SCORE_KEY, String(newScore)); } catch {}
      timeoutRef.current = setTimeout(() => {
        setShowTrophy(false);
        setShotState("idle");
        ballXRef.current = 50;
        setBallX(50);
        dirRef.current = 1;
      }, 1800);
    } else {
      setShotState(isMissLeft ? "miss-left" : "miss-right");
      timeoutRef.current = setTimeout(() => {
        setShotState("idle");
        ballXRef.current = 50;
        setBallX(50);
        dirRef.current = 1;
      }, 1200);
    }
  }, [shotState, score]);

  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-between overflow-hidden select-none"
      style={{ background: "linear-gradient(180deg, #1a1a2e 0%, #16213e 40%, #0f3460 70%, #1a2a3a 100%)" }}
      data-testid="page-404"
    >
      <div className="w-full flex flex-col items-center pt-10 px-4 flex-1">
        <div className="text-center mb-2">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2 tracking-tight" data-testid="heading-404">
            We airball&rsquo;ed that page.
          </h1>
          <p className="text-base sm:text-lg text-blue-200/80 mb-1" data-testid="subheader-404">
            Give us another shot?
          </p>
          <div className="flex items-center justify-center gap-2 mt-2" data-testid="score-display">
            <span className="text-yellow-400 text-sm font-bold uppercase tracking-widest">Score</span>
            <span className="text-white text-2xl font-bold tabular-nums">{score}</span>
          </div>
        </div>

        <div className="relative w-full max-w-lg mt-6" style={{ height: 320 }}>
          <StadiumIllustration />

          <Ball x={ballX} shotState={shotState} />

          {showTrophy && (
            <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 50 }}>
              <TrophyMegaBurst />
            </div>
          )}
        </div>
      </div>

      <div className="w-full flex flex-col items-center pb-12 px-4">
        <Button
          size="lg"
          onClick={handleShot}
          disabled={shotState !== "idle"}
          data-testid="button-shot"
          className="px-12 py-4 text-lg font-bold rounded-xl shadow-lg"
          style={{ minWidth: 180 }}
        >
          {shotState === "scored" ? "Swish! 🏀" : shotState !== "idle" ? "..." : "Shot"}
        </Button>
        <p className="mt-4 text-blue-200/50 text-xs">
          <a href="/" className="underline hover:text-white transition-colors" data-testid="link-home">Go home</a>
        </p>
      </div>
    </div>
  );
}

function StadiumIllustration() {
  return (
    <svg
      viewBox="0 0 480 280"
      width="100%"
      height="100%"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <linearGradient id="courtGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#c47d3a" />
          <stop offset="100%" stopColor="#a0612a" />
        </linearGradient>
        <linearGradient id="standGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1e3a5f" />
          <stop offset="100%" stopColor="#0f2040" />
        </linearGradient>
        <linearGradient id="backboardGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#e8e8e8" />
          <stop offset="100%" stopColor="#d0d0d0" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="480" height="280" fill="transparent" />

      <ellipse cx="240" cy="90" rx="220" ry="60" fill="url(#standGrad)" opacity="0.6" />
      <rect x="20" y="88" width="440" height="30" rx="4" fill="#1b3050" opacity="0.7" />
      <rect x="40" y="82" width="400" height="10" rx="3" fill="#2a4a7a" opacity="0.5" />

      <rect x="60" y="210" width="360" height="60" rx="6" fill="url(#courtGrad)" />
      <rect x="60" y="210" width="360" height="3" rx="1" fill="#e8a050" opacity="0.5" />

      <rect x="180" y="218" width="120" height="45" rx="2" fill="none" stroke="#e8a050" strokeWidth="2" opacity="0.4" />
      <circle cx="240" cy="218" r="18" fill="none" stroke="#e8a050" strokeWidth="2" opacity="0.4" />

      <rect x="218" y="108" width="4" height="102" fill="#4a6a9a" />

      <rect x="196" y="108" width="48" height="32" rx="2" fill="url(#backboardGrad)" stroke="#b0b0b0" strokeWidth="1.5" />
      <rect x="204" y="114" width="32" height="20" rx="1" fill="none" stroke="#dc2626" strokeWidth="1.5" opacity="0.7" />

      <g id="hoop">
        <ellipse cx="220" cy="144" rx="16" ry="4" fill="none" stroke="#dc2626" strokeWidth="3" />
        <line x1="204" y1="144" x2="204" y2="156" stroke="#dc2626" strokeWidth="1.5" opacity="0.6" />
        <line x1="236" y1="144" x2="236" y2="156" stroke="#dc2626" strokeWidth="1.5" opacity="0.6" />
        <path d="M204 156 Q220 162 236 156" fill="none" stroke="#dc2626" strokeWidth="1.5" opacity="0.4" />
      </g>

      <rect x="60" y="207" width="360" height="5" rx="2" fill="#d4813c" />

      <rect x="60" y="100" width="10" height="115" rx="2" fill="#1b3050" />
      <rect x="410" y="100" width="10" height="115" rx="2" fill="#1b3050" />

      <rect x="60" y="97" width="100" height="5" rx="2" fill="#1b3050" />
      <rect x="320" y="97" width="110" height="5" rx="2" fill="#1b3050" />

      <rect x="155" y="97" width="170" height="3" rx="1" fill="#2a4a7a" opacity="0.6" />
    </svg>
  );
}

function Ball({ x, shotState }: { x: number; shotState: ShotState }) {
  const isIdle = shotState === "idle";
  const isScored = shotState === "scored";
  const isMissLeft = shotState === "miss-left";
  const isMissRight = shotState === "miss-right";

  const style: React.CSSProperties = {
    position: "absolute",
    bottom: isIdle ? 46 : undefined,
    left: isIdle ? `calc(${x}% - 18px)` : undefined,
    transition: isIdle ? "none" : undefined,
    zIndex: 10,
  };

  if (isScored) {
    return (
      <div style={{ ...style, left: `calc(${x}% - 18px)`, bottom: 46, animation: "bball-score 0.9s ease-out forwards" }}>
        <BasketballSVG />
      </div>
    );
  }

  if (isMissLeft) {
    return (
      <div style={{ ...style, left: `calc(${x}% - 18px)`, bottom: 46, animation: "bball-miss-left 1.1s ease-in forwards" }}>
        <BasketballSVG />
      </div>
    );
  }

  if (isMissRight) {
    return (
      <div style={{ ...style, left: `calc(${x}% - 18px)`, bottom: 46, animation: "bball-miss-right 1.1s ease-in forwards" }}>
        <BasketballSVG />
      </div>
    );
  }

  return (
    <div style={style} data-testid="basketball">
      <BasketballSVG />
    </div>
  );
}

function BasketballSVG() {
  return (
    <svg viewBox="0 0 36 36" width={36} height={36} xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <defs>
        <radialGradient id="ballGrad" cx="40%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#ff8c42" />
          <stop offset="60%" stopColor="#e8621a" />
          <stop offset="100%" stopColor="#c04010" />
        </radialGradient>
      </defs>
      <circle cx="18" cy="18" r="17" fill="url(#ballGrad)" />
      <path d="M18 1 Q10 18 18 35" fill="none" stroke="#1a0800" strokeWidth="1.4" opacity="0.6" />
      <path d="M18 1 Q26 18 18 35" fill="none" stroke="#1a0800" strokeWidth="1.4" opacity="0.6" />
      <path d="M1 18 Q18 10 35 18" fill="none" stroke="#1a0800" strokeWidth="1.4" opacity="0.6" />
      <path d="M1 18 Q18 26 35 18" fill="none" stroke="#1a0800" strokeWidth="1.4" opacity="0.6" />
    </svg>
  );
}
