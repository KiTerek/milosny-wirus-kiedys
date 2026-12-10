import type { GameState } from "../game/types";
import { ALLY_NAMES, WEAPONS } from "../game/engine";

function Pips({ value, max, on, off }: { value: number; max: number; on: string; off: string }) {
  return (
    <span className="inline-flex gap-[2px] text-[13px] leading-none">
      {Array.from({ length: max }, (_, i) => (
        <span key={i} className={i < value ? "" : "opacity-25 grayscale"}>
          {i < value ? on : off}
        </span>
      ))}
    </span>
  );
}

export default function Hud({ game }: { game: GameState }) {
  const w = WEAPONS[game.weapon];
  const hpColor = game.hp > 60 ? "from-rose to-blood" : game.hp > 30 ? "from-ember to-blood" : "from-blood to-red-900 animate-pulse";
  return (
    <div className="rounded-sm border border-gold/30 bg-soot/85 backdrop-blur px-4 py-3 text-xs sm:text-[13px] shadow-lg">
      <div className="flex items-center gap-3">
        <span className="font-display tracking-widest text-gold/80 w-16 shrink-0">ZDROWIE</span>
        <div className="h-2.5 flex-1 bg-black/60 border border-gold/20 overflow-hidden rounded-full">
          <div className={`h-full bg-gradient-to-r ${hpColor} transition-all duration-700`} style={{ width: `${game.hp}%` }} />
        </div>
        <span className="w-8 text-right tabular-nums text-bone/80">{game.hp}</span>
      </div>
      <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-1.5 text-bone/80">
        <div title="Im więcej strachu, tym mniej klikania w walce i tym łatwiejsze blefy.">
          <div className="font-display tracking-widest text-gold/70 text-[10px]">STRACH</div>
          <Pips value={Math.min(10, game.fear)} max={10} on="🔥" off="🔥" />
        </div>
        <div title="Serca widowni z Kapitolu — sponsorzy wysyłają dary tym, których kochają.">
          <div className="font-display tracking-widest text-gold/70 text-[10px]">SERCA WIDOWNI</div>
          <Pips value={game.sponsors} max={10} on="♥" off="♡" />
        </div>
        <div>
          <div className="font-display tracking-widest text-gold/70 text-[10px]">ZAPASY</div>
          <Pips value={game.supplies} max={5} on="🍞" off="🍞" />
        </div>
        <div>
          <div className="font-display tracking-widest text-gold/70 text-[10px]">BROŃ</div>
          <span>
            {w.icon} {w.name.split(" (")[0]}
          </span>
        </div>
      </div>
      {(game.allies.length > 0 || game.fallen.length > 0) && (
        <div className="mt-2 flex flex-wrap gap-2 items-center">
          <span className="font-display tracking-widest text-gold/70 text-[10px]">SOJUSZNICY</span>
          {game.allies.map((a) => (
            <span key={a} className="px-2 py-0.5 rounded-full border border-rose/50 bg-rose/10 text-blush">
              ♥ {ALLY_NAMES[a]}
            </span>
          ))}
          {game.fallen.map((a) => (
            <span key={a} className="px-2 py-0.5 rounded-full border border-white/10 text-bone/35 line-through">
              {ALLY_NAMES[a]}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
