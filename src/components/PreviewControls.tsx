import type { Action, UiState } from '../hooks/useGenevaParams';
import { cn } from '../lib/cn';

interface Props {
  state: UiState;
  dispatch: React.Dispatch<Action>;
  n: number;
  /** The wheel's current slot, 1..n. */
  position: number;
}

export function PreviewControls({ state, dispatch, n, position }: Props) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap gap-2.5">
        <button
          type="button"
          aria-pressed={state.animate}
          onClick={() => dispatch({ type: 'toggleAnimate' })}
          className="min-h-11 rounded-full border border-glow/45 bg-lamp/12 px-5 text-[15px] text-glow hover:border-glow"
        >
          {state.animate ? 'Pause' : 'Turn it'}
        </button>
        <button
          type="button"
          aria-pressed={state.showDimensions}
          onClick={() => dispatch({ type: 'toggleDimensions' })}
          className="min-h-11 rounded-full border border-[#2F3A6C] px-5 text-[15px] text-mist hover:border-haze"
        >
          {state.showDimensions ? 'Hide measurements' : 'Show measurements'}
        </button>
      </div>
      {/* One lamp per slot; the lit one is where the wheel rests. */}
      <div aria-hidden className="flex max-w-[260px] flex-wrap gap-[7px]">
        {Array.from({ length: Math.max(0, Math.round(n)) }, (_, i) => (
          <span
            key={i}
            className={cn(
              'size-[9px] rounded-full',
              i + 1 === position ? 'bg-glow shadow-[0_0_10px_#FFD58A]' : 'bg-[#2B3670]'
            )}
          />
        ))}
      </div>
    </div>
  );
}
