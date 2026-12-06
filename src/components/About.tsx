const FUSION_STEPS = [
  <>Press <b className="font-medium text-moon">Download DXF</b>. You get geneva-drive.dxf.</>,
  <>In Fusion, choose <b className="font-medium text-moon">Insert → Insert DXF</b> and pick the file.</>,
  <>The wheel and the crank arrive on separate layers, at their real centre distance.</>,
  <>Extrude each layer to the thickness you want and add a shaft hole.</>,
];

/** "What is a Geneva drive?" and the Fusion 360 steps. */
export function About({ n }: { n: number }) {
  // The pin is inside a slot for (180 − 360/n)° of each crank turn.
  const motion = Math.round(180 - 360 / n);

  return (
    <section className="px-5 pb-24 pt-[88px] sm:px-8">
      <div className="mx-auto flex max-w-[1200px] flex-wrap gap-x-[72px] gap-y-14">
        <div id="what" className="min-w-0 flex-[1_1_420px]">
          <h2 className="mb-5 font-sans text-[38px] font-extrabold leading-tight tracking-[-0.01em] text-moon">What is a Geneva drive?</h2>
          <p className="mb-4 text-[17px] leading-[1.75] text-mist">
            It turns a steady spin into a step, a pause, a step. The pin on the crank drops into a
            slot, nudges the wheel one position on and slips out again; between steps the round
            stop disc holds the wheel still.
          </p>
          <p className="mb-7 text-[17px] leading-[1.75] text-mist">
            You’ll find one in film projectors, indexing tables, watch movements and the machines
            that fill yogurt cups.
          </p>
          <p className="rounded-2xl bg-dusk px-6 py-5 text-[19px] font-bold leading-[1.55] text-moon">
            With your {n} slots, the wheel moves through <span className="text-glow">{motion}°</span>{' '}
            of each crank turn and rests for the other <span className="text-glow">{360 - motion}°</span>.
          </p>
        </div>

        <div id="fusion" className="min-w-0 flex-[1_1_420px]">
          <h2 className="mb-5 font-sans text-[38px] font-extrabold leading-tight tracking-[-0.01em] text-moon">Into Fusion 360</h2>
          <ol className="flex flex-col gap-[18px]">
            {FUSION_STEPS.map((step, i) => (
              <li key={i} className="flex items-start gap-4">
                <span aria-hidden className="flex size-[34px] flex-none items-center justify-center rounded-full bg-lamp font-bold text-[#1D1630] shadow-[0_0_18px_rgba(242,180,90,0.4)]">
                  {i + 1}
                </span>
                <span className="pt-1 text-[17px] leading-relaxed text-mist">{step}</span>
              </li>
            ))}
          </ol>
          <p className="mt-7 text-sm leading-[1.7] text-haze">
            The math comes from Ronald A. Walsh’s <i>Handbook of Machining and Metalworking
            Calculations</i>, by way of J. E. Johnson’s{' '}
            <a className="text-glow hover:text-moon" href="https://web.archive.org/web/20141016211828/http://newgottland.com/2012/01/08/make-geneva-wheels-of-any-size/">New Gottland post</a>{' '}
            and Ben Brandt’s{' '}
            <a className="text-glow hover:text-moon" href="https://github.com/benbrandt22/genevaGen">genevaGen</a>.
          </p>
        </div>
      </div>
    </section>
  );
}
