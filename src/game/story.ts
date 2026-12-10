import type { Scene } from "./types";
import { DAY1 } from "./story1";
import { DAY2 } from "./story2";
import { DAY3 } from "./story3";

export const SCENES: Record<string, Scene> = Object.fromEntries([...DAY1, ...DAY2, ...DAY3].map((s) => [s.id, s]));
export const START_SCENE = "start";
