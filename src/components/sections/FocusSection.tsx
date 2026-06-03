import { lazy, Suspense } from 'react'
import { currentFocus } from '../../data/portfolio'

const InteractiveObject = lazy(() =>
  import('../InteractiveObject').then((module) => ({ default: module.InteractiveObject })),
)

export function FocusSection() {
  return (
    <section id="focus" className="bg-[#d9ff61] px-5 py-20 text-[#070807] md:flex md:h-screen md:min-h-0 md:items-center md:px-8 md:py-14">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="font-mono text-sm uppercase tracking-[0.2em] text-[#070807]/62">Interior systems</p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight md:text-5xl">The abstract inputs behind the work.</h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-[#070807]/66">
            Some parts of the craft come from production pressure. The rest comes from quiet obsessions: models, puzzles,
            games, painting, and long-form reading.
          </p>
          <Suspense fallback={<div className="mt-8 h-72 w-full md:h-96" aria-hidden="true" />}>
            <InteractiveObject
              variant="tech-stack"
              label="Interactive abstract systems object"
              className="mt-6 h-[24rem] w-full md:h-[22rem]"
              accent="#070807"
              secondary="#ff8f62"
            />
          </Suspense>
        </div>
        <div className="grid gap-px bg-[#070807]/18">
          {currentFocus.map((focus, index) => (
            <article key={focus.label} className="grid gap-5 bg-[#d9ff61] p-5 md:grid-cols-[120px_1fr] md:p-5">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#070807]/48">0{index + 1}</p>
              <div>
                <h3 className="text-2xl font-semibold">{focus.label}</h3>
                <p className="mt-3 text-sm leading-6 text-[#070807]/66">{focus.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
