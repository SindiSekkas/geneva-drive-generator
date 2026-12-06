import { useId, type SVGProps } from 'react';
import type { GenevaParams } from '../geneva/params';
import { WheelMask } from './Preview';

const STARS: ReadonlyArray<[x: number, y: number, r: number, delay: number]> = [
  [70, 60, 1.6, 0], [190, 150, 1.1, 1.2], [320, 40, 1.4, 2.4], [455, 110, 1, 0.6],
  [560, 30, 1.8, 3.1], [640, 200, 1.1, 1.8], [720, 80, 1.3, 4], [800, 20, 1, 2],
  [870, 140, 1.6, 0.3], [1010, 50, 1.2, 3.6], [1130, 24, 1, 1.5], [1250, 90, 1.5, 2.8],
  [1380, 44, 1.2, 0.9], [1400, 210, 1, 4.4], [40, 260, 1, 2.2], [980, 240, 1.1, 3.3],
];

/**
 * A cat seen from behind, sitting, tail hanging down. 44×84 units.
 * rim: a thin edge of moonlight so the silhouette reads against the roofs.
 */
export function Cat({ color, rim, ...svg }: SVGProps<SVGSVGElement> & { color: string; rim?: string }) {
  return (
    <svg viewBox="0 0 44 84" aria-hidden fill={color} {...svg}>
      <path stroke={rim} strokeWidth={rim ? 1 : undefined} d="M12 60 C6 60 4 50 7 40 C9 33 10 28 12 24 C9 21 8 16 9 12 L8 2 L14 8 C16 7.3 19 7.3 21 8 L27 2 L25.5 12 C26.5 16 25.5 21 22 24 C25 29 27 35 28 42 C30 52 27 60 22 60 Z" />
      <path d="M24 58 C36 60 40 70 34 82" fill="none" stroke={color} strokeWidth={4} strokeLinecap="round" />
    </svg>
  );
}

/** The Geneva wheel hung in the sky like a moon, stepping with the bench. */
function MoonWheel({ params, wheelAngleDeg }: { params: GenevaParams; wheelAngleDeg: number }) {
  const maskId = `moon-${useId().replace(/:/g, '')}`;
  const { b } = params;
  const r = b * 1.25;
  return (
    <svg
      role="img"
      aria-label="A Geneva wheel hanging in the sky like a moon"
      viewBox={`${-r} ${-r} ${2 * r} ${2 * r}`}
      className="aspect-square w-full max-w-[420px] drop-shadow-[0_0_46px_rgba(255,200,120,0.42)]"
    >
      <defs>
        <WheelMask id={maskId} params={params} />
      </defs>
      <circle
        r={b * 1.14}
        fill="none"
        stroke="rgba(255,213,138,0.22)"
        strokeDasharray="2 6"
        vectorEffect="non-scaling-stroke"
      />
      <g transform={`scale(1,-1) rotate(${wheelAngleDeg})`}>
        <circle r={b} fill="#F8E9C8" mask={`url(#${maskId})`} />
      </g>
      <circle r={b * 0.05} fill="#E2BF82" />
    </svg>
  );
}

/** Rooftops, a harbour with its lights on the water, and a cat watching. */
function Skyline() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 220"
      preserveAspectRatio="xMidYMax slice"
      className="relative -mt-8 block h-[210px] w-full"
    >
      <path d="M0 150 C 220 118, 420 142, 640 126 S 1040 108, 1240 128 S 1440 118, 1440 118 L1440 220 L0 220 Z" fill="#151E48" />
      <path
        d="M940 150 L940 64 L1030 64 M940 64 L966 34 M940 86 L1018 64 M1150 150 L1150 78 L1222 78 M1150 78 L1170 54"
        fill="none"
        stroke="#1D2858"
        strokeWidth={5}
      />
      <rect x={0} y={158} width={1440} height={30} fill="#111A40" />
      <path
        d="M880 166 h26 M930 172 h18 M1010 168 h30 M1080 176 h20 M1180 166 h24 M1290 172 h30 M1340 180 h16"
        stroke="#F2B45A"
        strokeWidth={2}
        strokeLinecap="round"
        opacity={0.55}
      />
      <polygon points="1296,160 1302,72 1316,72 1322,160" fill="#0D1434" />
      <circle cx={1309} cy={66} r={7} fill="#FFD58A" style={{ filter: 'drop-shadow(0 0 10px #FFD58A)' }} />
      <polygon points="0,220 0,152 92,108 184,152 184,220" fill="#0A0F24" />
      <rect x={128} y={102} width={16} height={34} fill="#0A0F24" />
      <rect x={180} y={128} width={156} height={92} fill="#0C1230" />
      <polygon points="356,220 356,124 376,124 388,58 400,124 420,124 420,220" fill="#0B1129" />
      <polygon points="426,220 426,146 520,100 614,146 614,220" fill="#0A0F24" />
      <rect x={606} y={118} width={170} height={102} fill="#0C1230" />
      <rect x={690} y={100} width={14} height={22} fill="#0C1230" />
      <polygon points="770,220 770,160 840,128 910,160 910,220" fill="#0A0F24" />
      <polygon points="1060,220 1060,170 1140,140 1220,170 1220,220" fill="#0A0F24" />
      <rect x={1214} y={150} width={120} height={70} fill="#0C1230" />
      <polygon points="1330,220 1330,168 1385,142 1440,168 1440,220" fill="#0A0F24" />
      <g fill="#F2B45A">
        <rect x={70} y={160} width={10} height={13} opacity={0.9} />
        <rect x={208} y={150} width={10} height={13} />
        <rect x={290} y={176} width={10} height={13} opacity={0.6} />
        <rect x={500} y={160} width={10} height={13} opacity={0.8} />
        <rect x={640} y={140} width={10} height={13} />
        <rect x={732} y={168} width={10} height={13} opacity={0.55} />
        <rect x={832} y={176} width={9} height={12} />
        <rect x={1132} y={182} width={9} height={12} opacity={0.7} />
        <rect x={1262} y={172} width={9} height={12} />
        <rect x={1380} y={184} width={9} height={12} opacity={0.8} />
      </g>
      <Cat color="#070B1C" rim="rgba(255,213,138,0.45)" x={222} y={72} width={41} height={78} />
    </svg>
  );
}

export function Hero({ params, wheelAngleDeg }: { params: GenevaParams; wheelAngleDeg: number }) {
  return (
    <section id="top" className="relative">
      <svg
        aria-hidden
        viewBox="0 0 1440 560"
        // meet + top: stars stay in the sky band and never land on the copy.
        preserveAspectRatio="xMidYMin meet"
        className="absolute inset-0 size-full"
      >
        {STARS.map(([x, y, r, delay], i) => (
          <circle
            key={i}
            className="twinkle"
            cx={x}
            cy={y}
            r={r}
            fill={i % 4 === 2 ? '#FFD58A' : '#FFF3DC'}
            style={{ animationDelay: `${delay}s` }}
          />
        ))}
      </svg>

      <div className="relative mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-12 gap-y-2 px-5 pt-6 sm:px-8">
        <div className="min-w-0 flex-[1_1_480px] pb-4 pt-8">
          <p className="mb-[18px] font-serif text-[21px] italic text-glow">
            for evening projects at the workbench
          </p>
          <h1 className="font-serif text-[clamp(44px,6.2vw,82px)] font-normal leading-[1.02] tracking-[-0.01em] text-moon [text-shadow:0_0_32px_rgba(255,196,110,0.35)]">
            A steady turn,
            <br />
            one quiet step
            <br />
            at a time.
          </h1>
          <p className="mb-[34px] mt-[26px] max-w-[520px] text-lg leading-[1.7] text-mist">
            Draw a Geneva drive in your browser. Set four numbers, watch it turn, and take the
            DXF to Fusion 360. It all happens on this page; nothing is sent anywhere.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#bench"
              className="inline-flex min-h-[50px] items-center rounded-full bg-lamp px-[26px] font-bold text-[#1D1630] no-underline shadow-[0_0_32px_rgba(242,180,90,0.35)] hover:bg-glow"
            >
              Open the bench
            </a>
            <a
              href="#what"
              className="inline-flex min-h-[50px] items-center rounded-full border border-glow/40 px-6 text-glow no-underline hover:border-glow"
            >
              What’s a Geneva drive?
            </a>
          </div>
        </div>
        <div className="flex flex-[1_1_340px] justify-center py-2">
          <MoonWheel params={params} wheelAngleDeg={wheelAngleDeg} />
        </div>
      </div>

      <Skyline />
    </section>
  );
}
