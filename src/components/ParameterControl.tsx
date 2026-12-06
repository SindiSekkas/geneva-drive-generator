import { useId, useState } from 'react';

interface Props {
  label: string;
  symbol: string;
  value: number;
  onChange: (n: number) => void;
  min: number;
  max: number;
  step: number;
  /** Empty for unitless values like n. */
  unit?: 'mm' | '';
  precision?: number;
}

export function ParameterControl({
  label, symbol, value, onChange, min, max, step,
  unit = 'mm', precision = 2,
}: Props) {
  const id = useId();
  const display = Number.isInteger(step) ? value.toString() : value.toFixed(precision);

  // The typed text while the field has focus, null otherwise. Decoupling it
  // from the formatted value fixes the "can only type one digit" bug: without
  // it, every keystroke re-formatted ("5" → "5.00"), pushing the cursor and
  // eating subsequent input. Out of focus the field shows the canonical value.
  const [draft, setDraft] = useState<string | null>(null);

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline gap-2.5">
        <span aria-hidden className="w-[18px] text-xl font-extrabold leading-none text-[#9A5B12]">
          {symbol}
        </span>
        <label htmlFor={id} className="text-[15px]">
          {label}
        </label>
      </div>
      <div className="flex items-center gap-3.5">
        <input
          id={id}
          type="range"
          min={min} max={max} step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="h-7 w-full min-w-0 focus-visible:outline-[#C47C26]"
        />
        <input
          type="number"
          min={min} max={max} step={step}
          value={draft ?? display}
          aria-label={unit ? `${label}, millimetres` : label}
          onFocus={() => setDraft(display)}
          onBlur={() => setDraft(null)}
          onChange={(e) => {
            setDraft(e.target.value);
            const n = parseFloat(e.target.value);
            if (Number.isFinite(n)) onChange(n);
          }}
          className="min-h-11 w-[92px] shrink-0 rounded-xl border border-paper-edge bg-[#FFFAF0] px-3 text-right text-[15px] tabular-nums text-ink focus-visible:outline-[#C47C26]"
        />
      </div>
    </div>
  );
}
