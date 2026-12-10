import { useState } from "react";
import type { EndingType, GameState, Scene } from "../game/types";
import { PROLOGUE } from "../game/lore";
import { resolve } from "../game/engine";
import { Divider, Emblem } from "./Decor";

export function EndingsTracker({ found }: { found: EndingType[] }) {
  const slots: { type: EndingType; label: string; secret?: boolean }[] = [
    { type: "win", label: "Ostatnia Trybutka" },
    { type: "death", label: "Cisza po Armacie" },
    { type: "secret", label: "Pęknięta Kopuła", secret: true },
  ];
  return (
    <div className="flex flex-wrap justify-center gap-2 text-[11px] font-display tracking-widest">
      {slots.map((s) => {
        const ok = found.includes(s.type);
        return (
          <span
            key={s.type}
            className={`px-3 py-1 border rounded-full ${ok ? "border-rose/60 text-blush bg-rose/10" : "border-white/10 text-bone/30"}`}
          >
            {ok ? "♥" : "♡"} {ok || !s.secret ? s.label : "? ? ?"}
          </span>
        );
      })}
    </div>
  );
}

export function TitleScreen({ onStart, onSkip, found }: { onStart: () => void; onSkip: () => void; found: EndingType[] }) {
  return (
    <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-5 py-12 text-center">
      <div className="fade-up glow rounded-full">
        <Emblem size={150} className="heartbeat" />
      </div>
      <p className="fade-up mt-8 font-display tracking-[0.5em] text-gold/80 text-xs sm:text-sm" style={{ animationDelay: "0.2s" }}>
        SIEDEMDZIESIĄTE SZÓSTE
      </p>
      <h1 className="fade-up font-display font-black gold-text text-5xl sm:text-7xl leading-tight mt-2" style={{ animationDelay: "0.35s" }}>
        IGRZYSKA<br />ŚMIERCI
      </h1>
      <div className="fade-up w-full max-w-md" style={{ animationDelay: "0.5s" }}>
        <Divider />
      </div>
      <p className="fade-up font-display text-xl sm:text-2xl text-blush" style={{ animationDelay: "0.6s" }}>
        Sylwia, dziewczyna z Dystryktu 7
      </p>
      <p className="fade-up mt-4 max-w-xl text-bone/70 italic leading-relaxed" style={{ animationDelay: "0.7s" }}>
        Każdy wybór ma wagę. Każdy cios może być ostatni. Czy zostaniesz ostatnią trybutką — czy zrobisz coś, czego Kapitol nigdy by się nie spodziewał?
      </p>

      <div className="fade-up mt-9 flex flex-col sm:flex-row gap-3" style={{ animationDelay: "0.85s" }}>
        <button
          onClick={onStart}
          className="px-8 py-3 font-display tracking-[0.25em] text-ash bg-gradient-to-b from-[#f5d98a] to-[#b5832a] hover:from-[#ffe9a8] hover:to-[#d9a93f] shadow-[0_0_30px_rgba(217,169,63,0.35)] transition cursor-pointer"
        >
          ROZPOCZNIJ
        </button>
        <button
          onClick={onSkip}
          className="px-6 py-3 font-display tracking-[0.2em] text-sm border border-gold/40 text-gold/80 hover:border-rose hover:text-blush transition cursor-pointer"
        >
          POMIŃ PROLOG
        </button>
      </div>

      <div className="fade-up mt-10" style={{ animationDelay: "1s" }}>
        <p className="text-[11px] tracking-widest text-bone/40 mb-2 font-display">ODKRYTE ZAKOŃCZENIA</p>
        <EndingsTracker found={found} />
      </div>

      <p className="fade-up mt-10 text-sm text-rose/90 font-display tracking-widest" style={{ animationDelay: "1.15s" }}>
        Dla Ciebie, Sylwio <span className="heartbeat">♥</span>
      </p>
      <p className="fade-up text-xs text-bone/40 mt-1 italic" style={{ animationDelay: "1.2s" }}>
        „Niech los zawsze ci sprzyja.”
      </p>
    </div>
  );
}

export function LoreScreen({ onDone }: { onDone: () => void }) {
  const [i, setI] = useState(0);
  const page = PROLOGUE[i];
  const last = i === PROLOGUE.length - 1;
  return (
    <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-5">
          <Emblem size={56} className="inline-block" />
        </div>
        <article key={i} className="fade-up border border-gold/30 bg-soot/85 backdrop-blur px-6 sm:px-10 py-8 shadow-2xl relative">
          <span className="absolute -top-px left-6 right-6 h-px bg-gradient-to-r from-transparent via-rose to-transparent" />
          <p className="font-display tracking-[0.4em] text-rose text-xs text-center">{page.kicker.toUpperCase()}</p>
          <h2 className="font-display text-2xl sm:text-4xl text-center gold-text mt-2 font-bold">{page.title}</h2>
          <Divider />
          <div className="space-y-4 text-[15.5px] sm:text-[17px] leading-[1.75] text-bone/90">
            {page.paragraphs.map((p, k) => (
              <p key={k} className={k === page.paragraphs.length - 1 && last ? "text-blush italic text-center" : ""}>
                {p}
              </p>
            ))}
          </div>
        </article>

        <div className="mt-6 flex items-center justify-between gap-3">
          <button
            onClick={() => setI((v) => Math.max(0, v - 1))}
            disabled={i === 0}
            className="px-4 py-2 text-sm font-display tracking-widest text-gold/80 border border-gold/30 disabled:opacity-0 hover:border-rose transition cursor-pointer"
          >
            ← WSTECZ
          </button>
          <div className="flex gap-1.5">
            {PROLOGUE.map((_, k) => (
              <span key={k} className={`h-1.5 rounded-full transition-all ${k === i ? "w-6 bg-rose" : "w-1.5 bg-gold/30"}`} />
            ))}
          </div>
          {last ? (
            <button
              onClick={onDone}
              className="px-5 py-2 font-display tracking-[0.2em] text-sm text-ash bg-gradient-to-b from-[#f5d98a] to-[#b5832a] hover:brightness-110 transition cursor-pointer"
            >
              NA ARENĘ ♥
            </button>
          ) : (
            <button
              onClick={() => setI((v) => v + 1)}
              className="px-4 py-2 text-sm font-display tracking-widest text-gold border border-gold/50 hover:border-rose hover:text-blush transition cursor-pointer"
            >
              DALEJ →
            </button>
          )}
        </div>
        <div className="text-center mt-5">
          <button onClick={onDone} className="text-xs text-bone/40 hover:text-bone/70 underline underline-offset-4 cursor-pointer">
            pomiń prolog
          </button>
        </div>
      </div>
    </div>
  );
}

export function EndingScreen({
  scene,
  game,
  found,
  onRestart,
}: {
  scene: Scene;
  game: GameState;
  found: EndingType[];
  onRestart: () => void;
}) {
  const paragraphs = resolve(scene.text, game);
  const secret = scene.ending === "secret";
  const win = scene.ending === "win";
  const accent = secret ? "text-rose" : win ? "text-gold" : "text-bone/70";
  return (
    <div className="relative z-10 min-h-screen px-4 py-10 flex justify-center">
      <div className="w-full max-w-2xl">
        <div className="text-center fade-up">
          <div className={secret ? "glow rounded-full inline-block" : "inline-block"}>
            <Emblem size={secret ? 110 : 80} className={secret ? "heartbeat" : win ? "" : "grayscale opacity-60"} />
          </div>
          <p className={`mt-5 font-display tracking-[0.35em] text-xs ${accent}`}>{scene.endingTitle?.toUpperCase()}</p>
          <h2 className={`font-display font-black text-4xl sm:text-6xl mt-2 ${secret || win ? "gold-text" : "text-bone/80"}`}>{scene.title}</h2>
          {secret && <p className="mt-3 text-blush italic text-sm">✦ Odblokowałaś sekretne zakończenie ✦</p>}
        </div>
        <Divider />
        <div className="space-y-5 text-[16px] sm:text-[17.5px] leading-[1.8] text-bone/90">
          {paragraphs.map((p, i) => (
            <p key={i} className="fade-up" style={{ animationDelay: `${0.3 + i * 0.35}s` }}>
              {p}
            </p>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-3 gap-3 text-center">
          {[
            ["Pokonani trybuci", game.kills],
            ["Serca widowni", `${game.sponsors}/10`],
            ["Sojusznicy przy życiu", game.allies.length],
          ].map(([label, val]) => (
            <div key={String(label)} className="border border-gold/20 bg-soot/70 py-3">
              <div className="font-display text-2xl text-gold">{val}</div>
              <div className="text-[11px] text-bone/50 tracking-wide">{label}</div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-[11px] tracking-widest text-bone/40 mb-2 font-display">ODKRYTE ZAKOŃCZENIA</p>
          <EndingsTracker found={found} />
          {!found.includes("secret") && (
            <p className="mt-4 text-xs italic text-bone/45">Podobno istnieje jeszcze jedno zakończenie. Takie, o którym Kapitol woli nie mówić…</p>
          )}
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={onRestart}
            className="px-8 py-3 font-display tracking-[0.25em] text-ash bg-gradient-to-b from-[#f5d98a] to-[#b5832a] hover:brightness-110 transition cursor-pointer"
          >
            ZAGRAJ PONOWNIE
          </button>
          <p className="mt-6 text-sm text-rose/90 font-display tracking-widest">
            Zawsze po twojej stronie <span className="heartbeat">♥</span>
          </p>
        </div>
      </div>
    </div>
  );
}
