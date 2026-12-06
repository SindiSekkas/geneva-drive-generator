import { test, expect } from 'vitest';
import { deriveParams, type GenevaInput } from '../src/geneva/params';
import { reducer, DEFAULT_STATE, type UiState } from '../src/hooks/useGenevaParams';

const buildable = (input: GenevaInput) => deriveParams(input).warnings.length === 0;
const withInput = (input: GenevaInput): UiState => ({ ...DEFAULT_STATE, input });

test('the default drive and the blog example are buildable', () => {
  expect(buildable(DEFAULT_STATE.input)).toBe(true);
  expect(buildable({ mode: 'b', b: 105, n: 4, p: 1, t: 0.05 })).toBe(true);
});

test('shrinking the wheel stops at the smallest buildable radius', () => {
  // The case from the bug report: b = 1 mm with a 4 mm pin.
  const out = reducer(DEFAULT_STATE, { type: 'setRadius', value: 1 });
  const b = (out.input as { b: number }).b;
  expect(b).toBeGreaterThan(1);
  expect(buildable(out.input)).toBe(true);
  expect(buildable({ ...out.input, b: b - 0.05 } as GenevaInput)).toBe(false);
  expect(out.stopped).toBe('b');
});

test('the pin, clearance and positions stop at their edges too', () => {
  // A 1 mm pin can carry less than 2 mm of clearance.
  const smallPin = withInput({ mode: 'b', b: 55, n: 6, p: 1, t: 0.1 });
  for (const action of [
    { type: 'setP', value: 50 },
    { type: 'setT', value: 5 },
  ] as const) {
    const out = reducer(smallPin, action);
    expect(buildable(out.input)).toBe(true);
    expect(out.input[action.type === 'setP' ? 'p' : 't']).toBeLessThan(action.value);
  }
  const bigPin = withInput({ mode: 'b', b: 20, n: 6, p: 4, t: 0.1 });
  const out = reducer(bigPin, { type: 'setN', value: 24 });
  expect(out.input.n).toBeLessThan(24);
  expect(buildable(out.input)).toBe(true);
  expect(buildable({ ...out.input, n: out.input.n + 1 })).toBe(false);
});

test('a change that stays buildable goes through untouched', () => {
  const out = reducer(DEFAULT_STATE, { type: 'setP', value: 5 });
  expect(out.input.p).toBe(5);
  expect(out.stopped).toBeNull();
});

test('from an unbuildable link, changes are not blocked', () => {
  const broken = withInput({ mode: 'b', b: 1, n: 6, p: 4, t: 0.1 });
  expect(buildable(broken.input)).toBe(false);
  const out = reducer(broken, { type: 'setP', value: 0.2 });
  expect(out.input.p).toBe(0.2);
});
