import { useCallback, useEffect, useState } from "react";
import type { CombatDef, Effects, EndingType, GameState, Outcome } from "./game/types";
import { SCENES, START_SCENE } from "./game/story";
import { applyFx, combatParams, effectChips, initialState, pickOutcome, resolve } from "./game/engine";
import { Particles } from "./components/Decor";
import Hud from "./components/Hud";
import Combat from "./components/Combat";
import { EndingScreen, LoreScreen, TitleScreen } from "./components/Screens";

type Phase = "title" | "lore" | "scene" | "result" | "combat" | "ending";

interface ResultState {
  text: string;
  fx?: Effects;
  next?: string;
  combat?: CombatDef;
  fromCombat?: boolean;
  won?: boolean;
}

const STORAGE_KEY = "sylwia-hunger-endings";
const loadFound = (): EndingType[] => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
};

export default function App() {
  const [phase, setPhase] = useState<Phase>("title");
  const [game, setGame] = useState<GameState>(initialState());
  const [sceneId, setSceneId] = useState(START_SCENE);
  const [result, setResult] = useState<ResultState | null>(null);
  const [found, setFound] = useState<EndingType[]>(loadFound);

  const scene = SCENES[sceneId];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [phase, sceneId]);

  const enterScene = useCallback((id: string) => {
    const sc = SCENES[id];
    setSceneId(id);
    if (sc?.ending) {
      setPhase("ending");
      setFound((prev) => {
        if (prev.includes(sc.ending!)) return prev;
        const next = [...prev, sc.ending!];
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          /* ignore */
        }
        return next;
      });
    } else setPhase("scene");
  }, []);

  const startGame = () => {
    setGame(initialState());
    setResult(null);
    enterScene(START_SCENE);
  };

  const choose = (outcomes: Outcome[]) => {
    const out = pickOutcome(outcomes, game);
    const text = resolve(out.text, game);
    const nextGame = applyFx(game, out.fx);
    setGame(nextGame);
    setResult({
      text,
      fx: out.fx,
      next: out.next ? resolve(out.next, nextGame) : undefined,
      combat: out.combat,
    });
    setPhase("result");
  };

  const proceed = () => {
    if (!result) return;
    if (result.combat) {
      setPhase("combat");
      return;
    }
    let next = result.next ?? "death_wounds";
    if (game.hp <= 0 && !SCENES[next]?.ending) next = result.fromCombat && !result.won ? "death_combat" : "death_wounds";
    enterScene(next);
  };

  const endCombat = (win: boolean, damage: number) => {
    const def = result?.combat;
    if (!def) return;
    const baseFx = win ? def.winFx : def.loseFx;
    const fx: Effects = { ...baseFx };
    if (!win) fx.hp = (fx.hp ?? 0) - damage;
    let nextGame = applyFx(game, fx);
    if (win && nextGame.hp <= 0) nextGame = { ...nextGame, hp: 4 };
    setGame(nextGame);
    setResult({
      text: resolve(win ? def.winText : def.loseText, nextGame),
      fx,
      next: resolve(win ? def.winNext : def.loseNext, nextGame),
      fromCombat: true,
      won: win,
    });
    setPhase("result");
  };

  const chips = result ? effectChips(result.fx) : [];
  const sparked = !!result?.fx?.rebel && result.fx.rebel > 0;
  const showHud = phase === "scene" || phase === "result" || phase === "combat";

  return (
    <div className="arena-bg vignette relative min-h-screen font-body">
      <Particles />

      {phase === "title" && <TitleScreen onStart={() => setPhase("lore")} onSkip={startGame} found={found} />}
      {phase === "lore" && <LoreScreen onDone={startGame} />}
      {phase === "ending" && scene && <EndingScreen scene={scene} game={game} found={found} onRestart={() => setPhase("title")} />}

      {showHud && scene && (
        <main className="relative z-10 mx-auto max-w-3xl px-4 py-5 sm:py-8">
          <div className="sticky top-2 z-20 mb-5">
            <Hud game={game} />
          </div>

          {phase === "scene" && (
            <section key={scene.id} className="fade-up">
              <div className="flex flex-wrap items-center gap-x-3 text-[11px] sm:text-xs font-display tracking-[0.25em] text-rose/90">
                <span>{scene.when.toUpperCase()}</span>
                <span className="text-gold/50">✦</span>
                <span className="text-gold/80">{scene.place.toUpperCase()}</span>
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-5xl gold-text mt-2 leading-tight">{scene.title}</h2>
              <div className="mt-5 space-y-4 text-[16px] sm:text-[18px] leading-[1.8] text-bone/90 border-l-2 border-rose/50 pl-4 sm:pl-6">
                {resolve(scene.text, game).map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <p className="mt-8 mb-3 font-display tracking-[0.3em] text-xs text-gold/80">CO ROBISZ?</p>
              <div className="space-y-3">
                {scene.choices
                  ?.filter((c) => !c.show || c.show(game))
                  .map((c, i) => (
                    <button key={i} onClick={() => choose(c.outcomes)} className="choice-btn group">
                      <span className="font-display text-gold/70 mr-3 group-hover:text-rose">{i + 1}.</span>
                      <span className="text-bone text-[16px] sm:text-[17px]">{c.text}</span>
                      {c.hint && <span className="block text-[13px] italic text-bone/45 mt-1 ml-7">{c.hint}</span>}
                    </button>
                  ))}
              </div>
            </section>
          )}

          {phase === "result" && result && (
            <section key={`r-${result.text.slice(0, 20)}`} className="fade-up">
              <div className="font-display tracking-[0.3em] text-xs text-rose/90">
                {result.fromCombat ? (result.won ? "WYGRANA W STARCIU" : "PRZEGRANA W STARCIU") : "LOS ZADECYDOWAŁ"}
              </div>
              <div className="mt-4 text-[16px] sm:text-[18px] leading-[1.8] text-bone/95 border-l-2 border-gold/60 pl-4 sm:pl-6">
                <p>{result.text}</p>
              </div>
              {(chips.length > 0 || sparked) && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {chips.map((c, i) => (
                    <span
                      key={i}
                      className={`text-xs px-3 py-1 rounded-full border ${
                        c.tone === "good"
                          ? "border-emerald-400/40 text-emerald-200/90 bg-emerald-400/5"
                          : c.tone === "bad"
                            ? "border-red-400/40 text-red-300/90 bg-red-500/5"
                            : "border-gold/40 text-gold/90 bg-gold/5"
                      }`}
                    >
                      {c.label}
                    </span>
                  ))}
                  {sparked && (
                    <span className="text-xs px-3 py-1 rounded-full border border-rose/30 text-rose/80" title="Coś się zmienia…">
                      ✦
                    </span>
                  )}
                </div>
              )}
              <button
                onClick={proceed}
                className="mt-8 px-8 py-3 font-display tracking-[0.25em] text-sm text-ash bg-gradient-to-b from-[#f5d98a] to-[#b5832a] hover:brightness-110 transition cursor-pointer"
              >
                {result.combat ? "DO WALKI!" : "DALEJ →"}
              </button>
              {result.combat && (
                <p className="mt-3 text-xs text-bone/50 italic">
                  Czeka cię walka: {result.combat.enemy.name}. Potrzebne ciosy: ok. {combatParams(game, result.combat).needed}.
                </p>
              )}
            </section>
          )}

          {phase === "combat" && result?.combat && <Combat key={result.text} def={result.combat} game={game} onEnd={endCombat} />}
        </main>
      )}
    </div>
  );
}
