import { cn } from '../lib/cn';
import type { RadiusMode } from '../geneva/params';

interface Props {
  mode: RadiusMode;
  onChange: (m: RadiusMode) => void;
}

interface BtnProps {
  value: RadiusMode;
  label: string;
  active: boolean;
  onChange: (m: RadiusMode) => void;
}

// Module-scope so React sees a stable component type across renders. As an
// inner function it was remounted on every parent render, occasionally
// desyncing the visible pressed-state from the actual mode.
function Btn({ value, label, active, onChange }: BtnProps) {
  return (
    <button
      type="button"
      onClick={() => onChange(value)}
      aria-pressed={active}
      className={cn(
        'min-h-11 flex-1 rounded-full px-3 text-sm transition-colors focus-visible:outline-[#C47C26]',
        active ? 'bg-ink text-paper' : 'text-[#5B4F42] hover:text-ink'
      )}
    >
      {label}
    </button>
  );
}

export function RadiusModeToggle({ mode, onChange }: Props) {
  return (
    <div role="group" aria-label="Which radius you set" className="flex rounded-full bg-[#E7D9BB] p-1">
      <Btn value="a" label="crank radius a" active={mode === 'a'} onChange={onChange} />
      <Btn value="b" label="wheel radius b" active={mode === 'b'} onChange={onChange} />
    </div>
  );
}
