import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Check,
  MousePointer2,
  SlidersHorizontal,
  ToggleRight,
} from "lucide-react";
import { Link } from "react-router";

import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import { Button } from "@/components/ui/Button";
import { Slider } from "@/components/ui/Slider";
import { Switch } from "@/components/ui/Switch";
import { componentList } from "@/pages/componentList";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-on-background">
      <header className="border-b border-outline-variant/50">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-5 px-6 py-5">
          <Link to="/" className="flex items-center gap-3 text-on-surface">
            <span className="grid size-10 place-items-center rounded-xl bg-primary text-on-primary">
              <Blocks className="size-5" />
            </span>
            <span>
              <span className="block text-sm font-semibold">Material You 3</span>
              <span className="block text-xs text-on-surface-variant">Design system</span>
            </span>
          </Link>
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link
              to="/components"
              className="inline-flex items-center gap-2 text-sm font-medium text-on-surface hover:text-primary"
            >
              Components <ArrowUpRight className="size-4" />
            </Link>
            <ThemeSwitcher />
          </nav>
        </div>
      </header>

      <section className="overflow-hidden border-b border-outline-variant/50 bg-surface-container-low">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-14 md:grid-cols-[0.9fr_1.1fr] md:items-center md:gap-16 md:py-20">
          <div className="max-w-xl">
            <p className="mb-5 inline-flex items-center gap-2 font-mono text-xs uppercase text-primary">
              <span className="size-2 rounded-full bg-primary" /> A living component library
            </p>
            <h1 className="text-5xl font-medium leading-[1.04] text-on-surface sm:text-6xl">
              Design that
              <br />
              feels <span className="text-primary">right.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-on-surface-variant sm:text-lg">
              A hands-on collection of Material 3 components. Explore the details, try the states,
              and make the system your own.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                to="/components"
                className="inline-flex min-h-12 items-center gap-3 rounded-full bg-primary px-6 text-sm font-medium text-on-primary transition-opacity hover:opacity-90"
              >
                Explore components <ArrowRight className="size-4" />
              </Link>
              <span className="text-sm text-on-surface-variant">
                {componentList.length} components and counting
              </span>
            </div>
          </div>

          <div className="relative rounded-3xl bg-surface p-5 shadow-[0_24px_70px_-40px_var(--md-sys-color-shadow)] sm:p-8">
            <div className="flex items-center justify-between border-b border-outline-variant/60 pb-5">
              <div>
                <p className="font-mono text-[11px] uppercase text-on-surface-variant">
                  Try it out
                </p>
                <h2 className="mt-1 text-xl font-medium text-on-surface">
                  A few details, your way
                </h2>
              </div>
              <span className="grid size-10 place-items-center rounded-full bg-tertiary-container text-on-tertiary-container">
                <ToggleRight className="size-5" />
              </span>
            </div>

            <div className="mt-5 divide-y divide-outline-variant/50">
              <div className="flex items-center justify-between gap-4 py-4">
                <div>
                  <p className="text-sm font-medium text-on-surface">Email updates</p>
                  <p className="mt-1 text-xs text-on-surface-variant">A switch with a live state</p>
                </div>
                <Switch aria-label="Email updates" defaultChecked />
              </div>
              <div className="py-4">
                <div className="mb-3 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-on-surface">Corner radius</p>
                    <p className="mt-1 text-xs text-on-surface-variant">Tune a component value</p>
                  </div>
                  <span className="text-sm tabular-nums text-on-surface-variant">48</span>
                </div>
                <Slider aria-label="Corner radius" defaultValue={48} />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
                <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                  <Check className="size-4 text-primary" /> Updates instantly
                </div>
                <Button size="sm">Apply settings</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 sm:py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase text-primary">The collection</p>
            <h2 className="mt-2 text-3xl font-medium text-on-surface">Start with a component</h2>
          </div>
          <Link
            to="/components"
            className="inline-flex items-center gap-2 pb-1 text-sm font-medium text-primary hover:underline"
          >
            View all components <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {componentList.map((component, index) => {
            const Icon = component.category === "Actions" ? MousePointer2 : SlidersHorizontal;

            return (
              <Link
                key={component.slug}
                to={`/components/${component.slug}`}
                className="group flex min-h-48 flex-col justify-between rounded-2xl border border-outline-variant/60 bg-surface p-5 transition-colors hover:border-primary/50 hover:bg-surface-container-low sm:p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={`grid size-10 place-items-center rounded-xl ${index % 2 === 0 ? "bg-primary-container text-on-primary-container" : "bg-secondary-container text-on-secondary-container"}`}
                  >
                    <Icon className="size-5" />
                  </span>
                  <ArrowUpRight className="size-4 text-on-surface-variant transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                </div>
                <span className="mt-8">
                  <span className="block text-xs text-on-surface-variant">
                    {component.category}
                  </span>
                  <span className="mt-1 block text-lg font-medium text-on-surface group-hover:text-primary">
                    {component.title}
                  </span>
                  <span className="mt-1 block text-sm leading-5 text-on-surface-variant">
                    {component.description}
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <footer className="border-t border-outline-variant/50">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-6 text-xs text-on-surface-variant">
          <span>Material You 3</span>
          <span>Built for exploration, tuned for every theme.</span>
        </div>
      </footer>
    </main>
  );
}
