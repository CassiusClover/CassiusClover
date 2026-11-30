import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DICE_TIMING, scheduleDiceRoll } from './diceTiming';

describe('dice landing and result reveal', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('holds the landed number without rattling or revealing the result for 500ms', () => {
    const onFace = vi.fn();
    const onLand = vi.fn();
    const onReveal = vi.fn();
    scheduleDiceRoll({ onFace, onLand, onReveal });

    vi.advanceTimersByTime(DICE_TIMING.land - 1);
    expect(onFace).toHaveBeenCalled();
    expect(onLand).not.toHaveBeenCalled();
    expect(onReveal).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);
    expect(onLand).toHaveBeenCalledOnce();
    const facesAtLanding = onFace.mock.calls.length;
    vi.advanceTimersByTime(499);
    expect(onFace).toHaveBeenCalledTimes(facesAtLanding);
    expect(onReveal).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);
    expect(onReveal).toHaveBeenCalledOnce();
    vi.runAllTimers();
    expect(onFace).toHaveBeenCalledTimes(facesAtLanding);
    expect(onLand).toHaveBeenCalledOnce();
    expect(onReveal).toHaveBeenCalledOnce();
  });

  it('slows the face changes as the die approaches its landing', () => {
    const times: number[] = [];
    const started = Date.now();
    scheduleDiceRoll({ onFace: () => times.push(Date.now() - started), onLand: vi.fn(), onReveal: vi.fn() });
    vi.runAllTimers();
    const gaps = times.slice(1).map((time, index) => time - times[index]);
    expect(gaps.length).toBeGreaterThan(3);
    for (let index = 1; index < gaps.length; index++) expect(gaps[index]).toBeGreaterThan(gaps[index - 1]);
    expect(times.at(-1)).toBeLessThan(DICE_TIMING.land - 100);
  });

  it('cancels pending landing and reveal callbacks when a roll is replaced', () => {
    const oldLand = vi.fn();
    const oldReveal = vi.fn();
    const cancel = scheduleDiceRoll({ onFace: vi.fn(), onLand: oldLand, onReveal: oldReveal });
    vi.advanceTimersByTime(400);
    cancel();

    const newLand = vi.fn();
    const newReveal = vi.fn();
    scheduleDiceRoll({ onFace: vi.fn(), onLand: newLand, onReveal: newReveal });
    vi.advanceTimersByTime(DICE_TIMING.land);
    expect(oldLand).not.toHaveBeenCalled();
    expect(oldReveal).not.toHaveBeenCalled();
    expect(newLand).toHaveBeenCalledOnce();
    expect(newReveal).not.toHaveBeenCalled();
    vi.advanceTimersByTime(500);
    expect(newReveal).toHaveBeenCalledOnce();
  });

  it('does not reveal a result after cancellation during the neutral landing hold', () => {
    const onLand = vi.fn();
    const onReveal = vi.fn();
    const cancel = scheduleDiceRoll({ onFace: vi.fn(), onLand, onReveal });
    vi.advanceTimersByTime(DICE_TIMING.land);
    expect(onLand).toHaveBeenCalledOnce();
    cancel();
    vi.runAllTimers();
    expect(onReveal).not.toHaveBeenCalled();
  });
});
