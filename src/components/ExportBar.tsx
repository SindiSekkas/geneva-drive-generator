import { useEffect, useState } from 'react';
import type { GenevaParams } from '../geneva/params';
import { buildWheelProfile, buildCrankProfile } from '../geneva/geometry';
import { profilesToDxf } from '../geneva/exporters/dxf';
import { downloadText } from '../lib/download';

export function ExportBar({ params }: { params: GenevaParams }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(id);
  }, [copied]);

  const handleDxf = () => {
    const dxf = profilesToDxf([buildWheelProfile(params), buildCrankProfile(params)]);
    downloadText('geneva-drive.dxf', dxf, 'application/dxf');
  };

  // The address bar already holds these numbers (useUrlState).
  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href).then(() => setCopied(true), () => {});
  };

  return (
    <section className="flex min-w-0 flex-[1_1_320px] flex-col gap-4 rounded-[20px] border border-[#2B3670] bg-dusk p-7">
      <h3 className="font-serif text-[30px] font-medium leading-tight text-moon">Take it home</h3>
      <p className="text-[15px] leading-[1.65] text-mist">
        The wheel and the crank sit on separate layers, already at their working distance.
      </p>
      <button
        type="button"
        onClick={handleDxf}
        className="inline-flex min-h-[50px] items-center gap-2.5 self-start rounded-full bg-lamp px-6 text-base font-bold text-[#1D1630] shadow-[0_0_30px_rgba(242,180,90,0.35)] hover:bg-glow"
      >
        <svg aria-hidden viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
        </svg>
        Download DXF
      </button>
      <p className="-mt-1.5 text-[13px] text-haze">geneva-drive.dxf · AutoCAD R12 · mm</p>
      <div className="mt-auto flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={handleCopy}
          className="min-h-11 rounded-full border border-glow/40 px-[18px] text-sm text-glow hover:border-glow"
        >
          <span aria-live="polite">{copied ? 'Link copied' : 'Copy a link to these numbers'}</span>
        </button>
        <button
          type="button"
          disabled
          className="min-h-11 rounded-full border border-dashed border-[#3A4680] px-[18px] text-sm text-[#8E95B8]"
        >
          STL file · later
        </button>
      </div>
    </section>
  );
}
