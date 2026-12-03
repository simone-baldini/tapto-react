import { useEffect, useState } from "react";
import { vibrate } from "../lib/haptics.ts";
import { playSound } from "../lib/sounds.ts";
import type { TouchPoint } from "./useTouches.ts";

export const CHOOSE_DELAY_MS = 2000;
const MIN_PLAYERS = 2;
const VIBRATION_MS = 200;

export interface Countdown {
  key: string;
  durationMs: number;
}

export default function useChooser(touches: TouchPoint[], delay = CHOOSE_DELAY_MS) {
  const roundKey = touches.map((touch) => touch.id).join(",");
  const [chosenId, setChosenId] = useState<number | null>(null);
  const [prevRoundKey, setPrevRoundKey] = useState(roundKey);

  if (roundKey !== prevRoundKey) {
    setPrevRoundKey(roundKey);
    setChosenId(null);
  }

  useEffect(() => {
    const ids = roundKey ? roundKey.split(",").map(Number) : [];
    if (ids.length < MIN_PLAYERS) return;

    const timer = setTimeout(() => {
      setChosenId(ids[Math.floor(Math.random() * ids.length)]);
      playSound("choose");
      vibrate(VIBRATION_MS);
    }, delay);

    return () => clearTimeout(timer);
  }, [roundKey, delay]);

  const countdown: Countdown | null =
    touches.length >= MIN_PLAYERS && chosenId === null
      ? { key: roundKey, durationMs: delay }
      : null;

  return { chosenId, countdown };
}
