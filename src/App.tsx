import { useEffect } from 'react';
import { Header } from './components/Header';
import { Hero, Cat } from './components/Hero';
import { ParameterPanel } from './components/ParameterPanel';
import { DerivedValuesCard } from './components/DerivedValuesCard';
import { Preview } from './components/Preview';
import { PreviewControls } from './components/PreviewControls';
import { ExportBar } from './components/ExportBar';
import { About } from './components/About';
import { StatusNote } from './components/StatusNote';
import { useGenevaParams } from './hooks/useGenevaParams';
import { useUrlState, parseUrl } from './hooks/useUrlState';
import { useAnimation } from './hooks/useAnimation';

export default function App() {
  const { state, dispatch, params } = useGenevaParams();
  const { driveAngleDeg, wheelAngleDeg, engaged, position } = useAnimation(params, state.animate);

  useEffect(() => {
    const fromUrl = parseUrl(window.location.search);
    // The wheel turns on its own unless the visitor asked for less motion.
    const calm = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (fromUrl?.input || calm) {
      const next = { ...state, ...fromUrl } as typeof state;
      dispatch({ type: 'replaceAll', state: { ...next, animate: next.animate && !calm } });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useUrlState(state);

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Header />
      <Hero params={params} wheelAngleDeg={wheelAngleDeg} />

      <section id="bench" className="bg-rooftop px-5 pb-[88px] pt-14 sm:px-8">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-6">
          <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h2 className="font-sans text-[38px] font-extrabold leading-tight tracking-[-0.01em] text-moon">The bench</h2>
            <p className="text-[15px] text-haze">
              Millimetres throughout. The address bar keeps your numbers, so a link brings them back.
            </p>
          </div>

          <div className="flex flex-wrap items-stretch gap-6">
            <ParameterPanel
              state={state}
              derivedA={params.a}
              derivedB={params.b}
              dispatch={dispatch}
            />

            <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-3 rounded-[22px] border border-line bg-window px-5 py-[18px]">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5">
                <span className="text-base font-bold text-moon">Seen from above</span>
                <span className="text-sm text-haze">
                  position {position} of {params.n} · {engaged ? 'turning' : 'resting'}
                </span>
              </div>
              <div className="relative h-[clamp(260px,62vw,470px)]">
                <Preview
                  params={params}
                  showDimensions={state.showDimensions}
                  driveAngleDeg={driveAngleDeg}
                  wheelAngleDeg={wheelAngleDeg}
                />
                <StatusNote warnings={params.warnings} stopped={state.stopped} />
              </div>
              <PreviewControls state={state} dispatch={dispatch} n={params.n} position={position} />
            </div>
          </div>

          <div className="flex flex-wrap items-stretch gap-6">
            <DerivedValuesCard params={params} mode={state.input.mode} />
            <ExportBar params={params} />
          </div>
        </div>
      </section>

      <About n={params.n} />

      <footer className="relative border-t border-[#222B5C] px-5 pb-10 pt-7 sm:px-8">
        <Cat color="#2A3466" className="absolute -top-[45px] right-[14%] h-[50px] w-[26px]" />
        <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-x-6 gap-y-2.5 text-sm text-haze">
          <span>
            Made in the evenings by{' '}
            <a className="text-glow hover:text-moon" href="https://github.com/SindiSekkas">SindiSekkas</a>.
          </span>
          <span>
            MIT licence ·{' '}
            <a className="text-glow hover:text-moon" href="https://github.com/SindiSekkas/geneva-drive-generator">source</a>
          </span>
        </div>
      </footer>
    </div>
  );
}
