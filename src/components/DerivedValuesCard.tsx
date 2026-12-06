import { useEffect, useRef } from 'react';
import type { GenevaParams, RadiusMode } from '../geneva/params';

interface RowDef { key: keyof GenevaParams; label: string; formula: string }

const ROWS: ReadonlyArray<RowDef> = [
  { key: 's', label: 'slot centre length', formula: 's = a + b − c' },
  { key: 'w', label: 'slot width',         formula: 'w = p + t' },
  { key: 'y', label: 'stop arc radius',    formula: 'y = a − 1.5·p' },
  { key: 'z', label: 'stop disc radius',   formula: 'z = y − t' },
  { key: 'v', label: 'clearance arc',      formula: 'v = b·z / a' },
];

/** The radius you didn't set, and the centre distance, depend on the mode. */
function leadingRows(mode: RadiusMode): RowDef[] {
  return mode === 'b'
    ? [
        { key: 'a', label: 'crank radius',    formula: 'a = √(c² − b²)' },
        { key: 'c', label: 'centre distance', formula: 'c = b / cos(π/n)' },
      ]
    : [
        { key: 'b', label: 'wheel radius',    formula: 'b = √(c² − a²)' },
        { key: 'c', label: 'centre distance', formula: 'c = a / sin(π/n)' },
      ];
}

/** A single derived-value row. Glows briefly when the value changes. */
function Row({ k, label, formula, value }: { k: string; label: string; formula: string; value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const prev = useRef(value);

  useEffect(() => {
    if (prev.current !== value && ref.current) {
      ref.current.classList.remove('value-flash');
      // Force reflow so the animation re-fires on consecutive changes.
      void ref.current.offsetWidth;
      ref.current.classList.add('value-flash');
      prev.current = value;
    }
  }, [value]);

  return (
    <div className="grid grid-cols-[26px_1fr_auto] items-baseline gap-x-2.5 border-b border-dashed border-paper-edge py-3">
      <span className="font-serif text-2xl italic">{k}</span>
      <span className="text-[15px]">{label}</span>
      <span ref={ref} className="text-base font-medium tabular-nums">{value.toFixed(2)}</span>
      <span className="col-start-2 col-end-4 font-serif text-base italic text-clay">{formula}</span>
    </div>
  );
}

export function DerivedValuesCard({ params, mode }: { params: GenevaParams; mode: RadiusMode }) {
  return (
    <section className="min-w-0 flex-[999_1_520px] rounded-[20px] bg-paper p-7 text-ink shadow-[0_0_0_1px_rgba(255,213,138,0.3)]">
      <div className="mb-2.5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="font-serif text-[30px] font-medium leading-tight">What follows from them</h3>
        <span className="text-sm text-clay">in millimetres</span>
      </div>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,230px),1fr))] gap-x-8">
        {[...leadingRows(mode), ...ROWS].map(({ key, label, formula }) => (
          <Row key={key} k={key} label={label} formula={formula} value={params[key] as number} />
        ))}
      </div>
    </section>
  );
}
