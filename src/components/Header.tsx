/** A small lamp-coloured Geneva wheel. */
function WheelMark() {
  return (
    <svg viewBox="-12 -12 24 24" className="size-[30px]" aria-hidden fill="none">
      <circle r={9.5} stroke="#F2B45A" strokeWidth={2} />
      <path
        d="M0 -9.5 L0 -4 M0 9.5 L0 4 M-9.5 0 L-4 0 M9.5 0 L4 0"
        stroke="#F2B45A"
        strokeWidth={2.4}
        strokeLinecap="round"
      />
      <circle r={1.6} fill="#FFD58A" />
    </svg>
  );
}

const NAV = [
  { href: '#bench', label: 'The bench' },
  { href: '#what', label: 'What it is' },
  { href: '#fusion', label: 'Into Fusion 360' },
];

export function Header() {
  return (
    <header className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-5 sm:px-8">
      <a href="#top" className="flex items-center gap-3 text-moon no-underline">
        <WheelMark />
        <span className="text-xl font-extrabold tracking-[-0.01em]">Geneva Drive Generator</span>
      </a>
      <nav aria-label="Main" className="flex flex-wrap gap-x-6 text-[15px]">
        {NAV.map(({ href, label }) => (
          <a key={href} href={href} className="py-2.5 text-mist no-underline hover:text-moon">
            {label}
          </a>
        ))}
        <a
          href="https://github.com/SindiSekkas/geneva-drive-generator"
          className="py-2.5 text-glow no-underline hover:text-moon"
        >
          Source on GitHub
        </a>
      </nav>
    </header>
  );
}
