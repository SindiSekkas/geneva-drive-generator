import { useReducer, useMemo } from 'react';
import { deriveParams } from '../geneva/params';
import type { GenevaInput, GenevaParams, RadiusMode } from '../geneva/params';

type Field = 'a' | 'b' | 'n' | 'p' | 't';

export interface UiState {
  input: GenevaInput;
  showDimensions: boolean;
  animate: boolean;
  /** The input that last hit the edge of what can be built, if any. */
  stopped?: Field | null;
}

export const DEFAULT_STATE: UiState = {
  input: { mode: 'b', b: 55, n: 6, p: 4, t: 0.1 },
  showDimensions: true,
  animate: true,
};

export type Action =
  | { type: 'setN'; value: number }
  | { type: 'setRadius'; value: number }
  | { type: 'setP'; value: number }
  | { type: 'setT'; value: number }
  | { type: 'setMode'; value: RadiusMode }
  | { type: 'toggleAnimate' }
  | { type: 'toggleDimensions' }
  | { type: 'replaceAll'; state: UiState };

const buildable = (input: GenevaInput) => deriveParams(input).warnings.length === 0;

/**
 * Moves one input from its current value toward `target` and stops at the
 * last value that still gives a drive you could cut. Along any single input
 * the buildable values form one interval, so bisection finds its edge.
 * From a state that is already unbuildable (an old or hand-edited link),
 * every change goes through, so the visitor can steer back.
 */
function settle(state: UiState, key: Field, target: number): UiState {
  const at = (x: number) => ({ ...state.input, [key]: x }) as GenevaInput;
  if (buildable(at(target)) || !buildable(state.input)) {
    return { ...state, input: at(target), stopped: null };
  }
  let ok = (state.input as unknown as Record<Field, number>)[key];
  let bad = target;
  if (key === 'n') {
    const step = Math.sign(bad - ok);
    while (ok + step !== bad && buildable(at(ok + step))) ok += step;
  } else {
    for (let i = 0; i < 40; i++) {
      const mid = (ok + bad) / 2;
      if (buildable(at(mid))) ok = mid; else bad = mid;
    }
    // Round to what the field shows, on the buildable side of the edge.
    const q = key === 't' ? 1000 : 100;
    const shown = bad > ok ? Math.floor(ok * q) / q : Math.ceil(ok * q) / q;
    if (buildable(at(shown))) ok = shown;
  }
  return { ...state, input: at(ok), stopped: key };
}

export function reducer(state: UiState, action: Action): UiState {
  switch (action.type) {
    case 'setN':
      return settle(state, 'n', action.value);
    case 'setRadius':
      return settle(state, state.input.mode, action.value);
    case 'setP':
      return settle(state, 'p', action.value);
    case 'setT':
      return settle(state, 't', action.value);
    case 'setMode': {
      // Carry the currently-derived value across so geometry doesn't snap.
      const derived = deriveParams(state.input);
      const next: GenevaInput =
        action.value === 'a'
          ? { mode: 'a', a: derived.a, n: state.input.n, p: state.input.p, t: state.input.t }
          : { mode: 'b', b: derived.b, n: state.input.n, p: state.input.p, t: state.input.t };
      return { ...state, input: next, stopped: null };
    }
    case 'toggleAnimate':
      return { ...state, animate: !state.animate };
    case 'toggleDimensions':
      return { ...state, showDimensions: !state.showDimensions };
    case 'replaceAll':
      return action.state;
  }
}

/** Reducer-backed UI state plus the memoized derived GenevaParams. */
export function useGenevaParams() {
  const [state, dispatch] = useReducer(reducer, DEFAULT_STATE);
  const params: GenevaParams = useMemo(
    () => deriveParams(state.input),
    [state.input]
  );
  return { state, dispatch, params };
}
