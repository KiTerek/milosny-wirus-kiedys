import type { AllyId, CombatDef, Effects, GameState, Outcome, Weapon, WeaponId } from "./types";

export const WEAPONS: Record<WeaponId, Weapon> = {
  fists: { id: "fists", name: "Gołe pięści", power: 0, icon: "✊" },
  knife: { id: "knife", name: "Nóż myśliwski", power: 2, icon: "🔪" },
  spear: { id: "spear", name: "Włócznia", power: 3, icon: "🔱" },
  knives: { id: "knives", name: "Noże do rzucania", power: 3, icon: "🗡️" },
  bow: { id: "bow", name: "Łuk i kołczan", power: 4, icon: "🏹" },
  axe: { id: "axe", name: "Topór drwala (Dystrykt 7)", power: 5, icon: "🪓" },
  sword: { id: "sword", name: "Miecz Karierowicza", power: 5, icon: "⚔️" },
};

export const ALLY_NAMES: Record<AllyId, string> = {
  leon: "Leon",
  lila: "Lila",
  wren: "Wren",
};

export const initialState = (): GameState => ({
  hp: 100,
  fear: 2,
  sponsors: 1,
  rebel: 0,
  supplies: 1,
  weapon: "fists",
  allies: [],
  fallen: [],
  flags: [],
  kills: 0,
});

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));

export function applyFx(s: GameState, fx?: Effects): GameState {
  if (!fx) return s;
  const n: GameState = { ...s, allies: [...s.allies], fallen: [...s.fallen], flags: [...s.flags] };
  if (fx.hp) n.hp = clamp(n.hp + fx.hp, 0, 100);
  if (fx.fear) n.fear = clamp(n.fear + fx.fear, 0, 10);
  if (fx.sponsors) n.sponsors = clamp(n.sponsors + fx.sponsors, 0, 10);
  if (fx.rebel) n.rebel = clamp(n.rebel + fx.rebel, 0, 10);
  if (fx.supplies) n.supplies = clamp(n.supplies + fx.supplies, 0, 5);
  if (fx.kills) n.kills += fx.kills;
  if (fx.weapon) n.weapon = fx.weapon;
  if (fx.addAlly && !n.allies.includes(fx.addAlly) && !n.fallen.includes(fx.addAlly)) n.allies.push(fx.addAlly);
  if (fx.killAlly) {
    n.allies = n.allies.filter((a) => a !== fx.killAlly);
    if (!n.fallen.includes(fx.killAlly)) n.fallen.push(fx.killAlly);
  }
  if (fx.loseAlly) {
    n.allies = n.allies.filter((a) => a !== fx.loseAlly);
    if (!n.fallen.includes(fx.loseAlly)) n.fallen.push(fx.loseAlly);
  }
  if (fx.flags) fx.flags.forEach((f) => !n.flags.includes(f) && n.flags.push(f));
  return n;
}

export const resolve = <T,>(v: T | ((s: GameState) => T), s: GameState): T =>
  typeof v === "function" ? (v as (s: GameState) => T)(s) : v;

/** Losowanie ważone – serce systemu "kostek" w grze. */
export function pickOutcome(outcomes: Outcome[], s: GameState): Outcome {
  const weights = outcomes.map((o) => Math.max(0, resolve(o.weight, s)));
  const total = weights.reduce((a, b) => a + b, 0);
  if (total <= 0) return outcomes[0];
  let r = Math.random() * total;
  for (let i = 0; i < outcomes.length; i++) {
    r -= weights[i];
    if (r < 0) return outcomes[i];
  }
  return outcomes[outcomes.length - 1];
}

export const hasAlly = (s: GameState, a: AllyId) => s.allies.includes(a);
export const hasFlag = (s: GameState, f: string) => s.flags.includes(f);

/** Parametry walki na klikanie. */
export function combatParams(s: GameState, c: CombatDef) {
  const w = WEAPONS[s.weapon];
  let needed = 8 + c.enemy.power * 3 - w.power * 2;
  needed -= Math.min(3, Math.floor(s.fear / 3)); // strach przeciwnika
  needed -= Math.min(3, s.allies.length * 2); // pomoc sojuszników
  if (s.hp < 40) needed += 3; // ranna Sylwia klika wolniej
  needed = clamp(Math.round(needed), 5, 40);
  const time = c.enemy.time ?? 5;
  const damage = Math.round(8 + c.enemy.power * 4);
  return { needed, time, damage, weapon: w };
}

export function effectChips(fx?: Effects): { label: string; tone: "good" | "bad" | "neutral" }[] {
  if (!fx) return [];
  const chips: { label: string; tone: "good" | "bad" | "neutral" }[] = [];
  const num = (v: number) => (v > 0 ? `+${v}` : `${v}`);
  if (fx.hp) chips.push({ label: `${num(fx.hp)} zdrowia`, tone: fx.hp > 0 ? "good" : "bad" });
  if (fx.fear) chips.push({ label: `${fx.fear > 0 ? "Budzisz strach" : "Tracisz respekt"} (${num(fx.fear)})`, tone: fx.fear > 0 ? "neutral" : "bad" });
  if (fx.sponsors) chips.push({ label: `${num(fx.sponsors)} ♥ widowni`, tone: fx.sponsors > 0 ? "good" : "bad" });
  if (fx.supplies) chips.push({ label: `${num(fx.supplies)} zapasów`, tone: fx.supplies > 0 ? "good" : "bad" });
  if (fx.weapon) chips.push({ label: `Broń: ${WEAPONS[fx.weapon].name}`, tone: "good" });
  if (fx.addAlly) chips.push({ label: `Sojusznik: ${ALLY_NAMES[fx.addAlly]}`, tone: "good" });
  if (fx.killAlly) chips.push({ label: `${ALLY_NAMES[fx.killAlly]} zginął(a)`, tone: "bad" });
  if (fx.loseAlly) chips.push({ label: `${ALLY_NAMES[fx.loseAlly]} odchodzi`, tone: "bad" });
  if (fx.kills) chips.push({ label: "Zabity trybut", tone: "bad" });
  return chips;
}
