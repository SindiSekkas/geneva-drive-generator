import { useEffect, useState } from 'react';
import type { UiState } from '../hooks/useGenevaParams';
import { cn } from '../lib/cn';

const FIELD_NAMES = {
  a: 'crank radius', b: 'wheel radius', n: 'number of positions', p: 'pin', t: 'clearance',
} as const;

interface Note { tone: 'warn' | 'calm'; lines: string[] }

/**
 * A toast over the bottom of the drawing: why an input stopped (it fades out
 * after a few seconds) or why an old link can't be built (it stays). It
 * floats, so neither card changes height when it comes and goes. While it
 * fades out it keeps its last words; new words rise in.
 */
export function StatusNote({ warnings, stopped }: { warnings: string[]; stopped: UiState['stopped'] }) {
  const note: Note | null = warnings.length > 0
    ? { tone: 'warn', lines: warnings }
    : stopped
      ? { tone: 'calm', lines: [`The ${FIELD_NAMES[stopped]} stops here: any further and the drive couldn’t be built.`] }
      : null;
  const key = note ? `${note.tone}\n${note.lines.join('\n')}` : null;

  const [last, setLast] = useState<{ key: string; note: Note } | null>(null);
  const [dismissed, setDismissed] = useState<string | null>(null);
  if (note && key && key !== last?.key) setLast({ key, note });
  if (!note && dismissed) setDismissed(null);

  const calmKey = note?.tone === 'calm' ? key : null;
  useEffect(() => {
    if (!calmKey) return;
    const id = setTimeout(() => setDismissed(calmKey), 4000);
    return () => clearTimeout(id);
  }, [calmKey]);

  const open = key !== null && key !== dismissed;

  return (
    <div role="status" className="pointer-events-none absolute inset-x-0 bottom-2 flex justify-center px-3">
      {last && (
        // key: changed words remount and rise in (note-in); the same words
        // coming back rise in through the transition instead.
        <div
          key={last.key}
          aria-hidden={open ? undefined : true}
          className={cn(
            'note-in max-w-[460px] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-[0_12px_32px_rgba(0,0,0,0.4)] transition-[opacity,translate] duration-300 ease-out motion-reduce:transition-none',
            open ? 'translate-y-0 opacity-100' : 'translate-y-1.5 opacity-0',
            last.note.tone === 'warn' ? 'bg-warn-bg text-warn-fg' : 'border border-glow/30 bg-dusk text-moon'
          )}
        >
          {last.note.lines.map((line, i) => <p key={i}>{line}</p>)}
        </div>
      )}
    </div>
  );
}
