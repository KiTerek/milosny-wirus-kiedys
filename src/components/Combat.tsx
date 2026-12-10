import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { CombatDef, GameState } from "../game/types";
import { combatParams } from "../game/engine";

interface Props {
  def: CombatDef;
  game: GameState;
  onEnd: (win: boolean, damage: number) => void;
}

export default function Combat({ def, game, onEnd }: Props) {
  const params = useMemo(() => combatParams(game, def), [game, def]);
  const [phase, setPhase] = useState<"ready" | "fight" | "done">("ready");
  const [count, setCount] = useState(3);
  const [clicks, setClicks] = useState(0);
  const [timeLeft, setTimeLeft] = useState(params.time);
  const [hit, setHit] = useState(0);
  const [result, setResult] = useState<boolean | null>(null);
  const clicksRef = useRef(0);
  const doneRef = useRef(false);
  const onEndRef = useRef(onEnd);
  onEndRef.current = onEnd;

  const finish = useCallback(
    (win: boolean) => {
      if (doneRef.current) return;
      doneRef.current = true;
      setResult(win);
      setPhase("done");
      setTimeout(() => onEndRef.current(win, params.damage), 900);
    },
    [params.damage],
  );

  useEffect(() => {
    if (phase !== "ready") return;
    if (count === 0) {
      setPhase("fight");
      return;
    }
    const t = setTimeout(() => setCount((c) => c - 1), 700);
    return () => clearTimeout(t);
  }, [phase, count]);

  useEffect(() => {
    if (phase !== "fight") return;
    const start = performance.now();
    const id = setInterval(() => {
      const left = params.time - (performance.now() - start) / 1000;
      if (left <= 0) {
        setTimeLeft(0);
        finish(false);
      } else setTimeLeft(left);
    }, 40);
    return () => clearInterval(id);
  }, [phase, params.time, finish]);

  const strike = useCallback(() => {
    if (phase !== "fight" || doneRef.current) return;
    clicksRef.current += 1;
    setClicks(clicksRef.current);
    setHit((h) => h + 1);
    if (clicksRef.current >= params.needed) finish(true);
  }, [phase, params.needed, finish]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.code === "Enter") {
        e.preventDefault();
        if (!e.repeat) strike();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [strike]);

  const progress = Math.min(100, (clicks / params.needed) * 100);
  const timePct = (timeLeft / params.time) * 100;

  return (
    <div className="fade-up rounded-sm border border-blood/60 bg-gradient-to-b from-blood/20 to-soot/90 p-5 sm:p-7 text-center select-none">
      <div className="font-display tracking-[0.3em] text-ember text-xs mb-1">STARCIE</div>
      <h2 className="font-display text-2xl sm:text-3xl text-bone">{def.enemy.name}</h2>
      <p className="text-bone/60 text-sm mt-1 italic">
        Uzbrojony w: {def.enemy.weapon} · twoja broń: {params.weapon.icon} {params.weapon.name.split(" (")[0]}
      </p>

      <div className="mt-5 text-bone/80 text-sm">
        Zadaj <b className="text-gold text-lg tabular-nums">{params.needed}</b> ciosów w <b className="text-gold">{params.time}</b> s!
      </div>

      {/* pasek wroga */}
      <div className="mt-4">
        <div className="flex justify-between text-[11px] font-display tracking-widest text-bone/60 mb-1">
          <span>SIŁA PRZECIWNIKA</span>
          <span className="tabular-nums">{clicks}/{params.needed}</span>
        </div>
        <div className="h-4 border border-blood/70 bg-black/60 overflow-hidden rounded-full">
          <div className="h-full bg-gradient-to-r from-blood to-ember transition-[width] duration-75" style={{ width: `${100 - progress}%` }} />
        </div>
      </div>

      {/* czas */}
      <div className="mt-3">
        <div className="h-2 bg-black/60 overflow-hidden rounded-full border border-gold/20">
          <div className={`h-full ${timePct < 35 ? "bg-red-500" : "bg-gold"}`} style={{ width: `${phase === "ready" ? 100 : timePct}%` }} />
        </div>
      </div>

      <div className="relative mt-6 flex justify-center">
        {phase === "ready" && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/55 rounded-sm">
            <span key={count} className="font-display text-7xl text-gold fade-up">
              {count > 0 ? count : "!"}
            </span>
          </div>
        )}
        {phase === "done" && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/60 rounded-sm">
            <span className={`font-display text-4xl fade-up ${result ? "text-gold" : "text-red-400"}`}>{result ? "ZWYCIĘSTWO" : "PORAŻKA"}</span>
          </div>
        )}
        <button
          type="button"
          onPointerDown={(e) => {
            e.preventDefault();
            strike();
          }}
          className="relative h-48 w-48 sm:h-56 sm:w-56 rounded-full border-4 border-gold bg-[radial-gradient(circle_at_30%_30%,#ff7a1f,#9b1c33_60%,#3a0a14)] shadow-[0_0_40px_rgba(232,88,122,0.5)] active:scale-95 transition-transform touch-manipulation cursor-pointer"
          aria-label="Uderz!"
        >
          <span key={hit} className="absolute inset-0 rounded-full bg-white" style={{ animation: "flash 0.25s ease-out forwards", opacity: 0 }} />
          <span key={`s${hit}`} className={`block text-6xl ${hit ? "shake" : ""}`}>
            {params.weapon.icon}
          </span>
          <span className="block font-display tracking-[0.3em] text-bone mt-1">UDERZ!</span>
        </button>
      </div>
      <p className="text-xs text-bone/50 mt-4">Klikaj / stukaj w przycisk (lub spacja). Jeśli przegrasz, stracisz ok. {params.damage} zdrowia.</p>
    </div>
  );
}
