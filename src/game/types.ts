export type WeaponId = "fists" | "knife" | "spear" | "knives" | "bow" | "axe" | "sword";
export type AllyId = "leon" | "lila" | "wren";

export interface Weapon {
  id: WeaponId;
  name: string;
  power: number; // 0-6 – im więcej, tym mniej klikania
  icon: string;
}

export interface GameState {
  hp: number; // 0-100
  fear: number; // 0-10 – jak bardzo trybuci się Ciebie boją
  sponsors: number; // 0-10 – serca widowni z Kapitolu
  rebel: number; // 0-10 – ukryta "iskra buntu"
  supplies: number; // 0-5
  weapon: WeaponId;
  allies: AllyId[];
  fallen: AllyId[]; // sojusznicy, którzy zginęli
  flags: string[];
  kills: number;
}

export interface Effects {
  hp?: number;
  fear?: number;
  sponsors?: number;
  rebel?: number;
  supplies?: number;
  kills?: number;
  weapon?: WeaponId;
  addAlly?: AllyId;
  killAlly?: AllyId;
  loseAlly?: AllyId; // sojusznik odchodzi / zdradza
  flags?: string[];
}

export interface Enemy {
  name: string;
  power: number; // 1-9
  weapon: string;
  time?: number; // sekundy
}

export interface CombatDef {
  enemy: Enemy;
  winText: string | ((s: GameState) => string);
  winFx?: Effects;
  winNext: string | ((s: GameState) => string);
  loseText: string | ((s: GameState) => string);
  loseFx?: Effects;
  loseNext: string | ((s: GameState) => string);
}

type Dyn<T> = T | ((s: GameState) => T);

export interface Outcome {
  weight: Dyn<number>;
  text: Dyn<string>;
  fx?: Effects;
  next?: Dyn<string>;
  combat?: CombatDef;
}

export interface Choice {
  text: string;
  hint?: string;
  show?: (s: GameState) => boolean;
  outcomes: Outcome[];
}

export type EndingType = "win" | "death" | "secret";

export interface Scene {
  id: string;
  title: string;
  when: string; // np. "Dzień 1 · Świt"
  place: string;
  text: Dyn<string[]>;
  choices?: Choice[];
  ending?: EndingType;
  endingTitle?: string;
}
