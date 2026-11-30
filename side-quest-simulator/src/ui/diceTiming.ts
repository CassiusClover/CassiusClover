export const DICE_TIMING = {
  drop: 1000,
  spin: 1300,
  land: 1360,
  reveal: 1860,
} as const;

export const scheduleDiceRoll = ({ onFace, onLand, onReveal }: {
  onFace: () => void;
  onLand: () => void;
  onReveal: () => void;
}): (() => void) => {
  const timers: ReturnType<typeof setTimeout>[] = [];
  let elapsed = 0;
  for (let gap = 45; elapsed + gap < DICE_TIMING.land - 100; gap *= 1.16) {
    elapsed += gap;
    timers.push(setTimeout(onFace, elapsed));
  }
  timers.push(setTimeout(onLand, DICE_TIMING.land));
  timers.push(setTimeout(onReveal, DICE_TIMING.reveal));
  return () => timers.forEach(clearTimeout);
};
