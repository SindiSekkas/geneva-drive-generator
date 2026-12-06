import type { Action, UiState } from '../hooks/useGenevaParams';
import { ParameterControl } from './ParameterControl';
import { RadiusModeToggle } from './RadiusModeToggle';

interface Props {
  state: UiState;
  derivedA: number;
  derivedB: number;
  warnings: string[];
  dispatch: React.Dispatch<Action>;
}

export function ParameterPanel({ state, derivedA, derivedB, warnings, dispatch }: Props) {
  const { input } = state;
  const radiusValue = input.mode === 'b' ? input.b : input.a;
  const radiusFallback = input.mode === 'b' ? derivedB : derivedA;
  const effectiveRadius = Number.isFinite(radiusValue) ? radiusValue : radiusFallback;

  return (
    <section className="flex min-w-0 flex-[1_1_340px] flex-col gap-[22px] rounded-[20px] bg-paper p-7 text-ink shadow-[0_0_0_1px_rgba(255,213,138,0.3),0_24px_70px_rgba(242,180,90,0.13)]">
      <div>
        <h3 className="font-serif text-[30px] font-medium leading-tight">Your numbers</h3>
        <p className="mt-1 text-sm text-clay">Slide or type. Everything else follows from these.</p>
      </div>

      <RadiusModeToggle
        mode={input.mode}
        onChange={(m) => dispatch({ type: 'setMode', value: m })}
      />

      <ParameterControl
        label={input.mode === 'b' ? 'wheel radius' : 'crank radius'}
        symbol={input.mode}
        value={effectiveRadius}
        onChange={(v) => dispatch({ type: 'setRadius', value: v })}
        min={1} max={500} step={0.1} precision={2}
      />
      <ParameterControl
        label="number of positions"
        symbol="n"
        value={input.n}
        onChange={(v) => dispatch({ type: 'setN', value: Math.round(v) })}
        min={3} max={24} step={1} unit=""
      />
      <ParameterControl
        label="pin diameter"
        symbol="p"
        value={input.p}
        onChange={(v) => dispatch({ type: 'setP', value: v })}
        min={0.1} max={50} step={0.1} precision={2}
      />
      <ParameterControl
        label="allowed clearance"
        symbol="t"
        value={input.t}
        onChange={(v) => dispatch({ type: 'setT', value: v })}
        min={0} max={5} step={0.01} precision={3}
      />

      {warnings.length > 0 && (
        <div role="status" className="rounded-[14px] bg-warn-bg px-4 py-3.5 text-sm leading-relaxed text-warn-fg">
          {warnings.map((w, i) => (
            <p key={i}>{w}</p>
          ))}
        </div>
      )}
    </section>
  );
}
