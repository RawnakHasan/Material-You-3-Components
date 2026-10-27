import { MaterialShape } from "@/components/MaterialShape";
import { LoadingIndicator } from "@/components/ui/LoadingIndicator";
import { materialShapeNames, type MaterialShapeName } from "@/lib/shapes/materialShapes";
import { PageHeader } from "@/pages/ComponentsPage/PageHeader";

const sections = [
  ["variants", "Variants"],
  ["configurations", "Configurations"],
  ["color", "Color"],
  ["material-shapes", "Material shapes"],
] as const;

const sequences: { label: string; description: string; shapes: readonly MaterialShapeName[] }[] = [
  {
    label: "Organic",
    description: "A soft, varied morph sequence.",
    shapes: ["heart", "puffy", "flower", "clover4"],
  },
  {
    label: "Geometric",
    description: "A sequence with more defined edges.",
    shapes: ["pentagon", "cookie4", "diamond", "sunny"],
  },
];

function SectionTitle({ id, title }: { id: string; title: string }) {
  return (
    <h2 id={id} className="mb-6 text-3xl font-medium tracking-normal text-on-surface">
      {title}
    </h2>
  );
}

export default function LoadingIndicatorPage() {
  return (
    <main className="min-h-screen bg-background text-on-background">
      <PageHeader title="Loading indicator" category="Feedback" />
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-10 lg:grid-cols-[minmax(0,1fr)_170px]">
        <div className="min-w-0 space-y-20">
          <section id="variants" aria-labelledby="variants-heading" className="scroll-mt-8">
            <SectionTitle id="variants-heading" title="Variants" />
            <div className="grid gap-px overflow-hidden rounded-2xl border border-outline-variant/50 bg-outline-variant/50 sm:grid-cols-2">
              <div className="flex min-h-56 flex-col items-center justify-between gap-6 bg-surface p-7">
                <span className="text-sm text-on-surface-variant">Uncontained</span>
                <LoadingIndicator aria-label="Uncontained loading indicator" />
              </div>
              <div className="flex min-h-56 flex-col items-center justify-between gap-6 bg-surface p-7">
                <span className="text-sm text-on-surface-variant">Contained</span>
                <LoadingIndicator contained aria-label="Contained loading indicator" />
              </div>
            </div>
          </section>

          <section
            id="configurations"
            aria-labelledby="configurations-heading"
            className="scroll-mt-8"
          >
            <SectionTitle id="configurations-heading" title="Configurations" />
            <div className="space-y-10 rounded-2xl bg-surface-container-low p-6 md:p-10">
              <div>
                <h3 className="mb-5 text-sm font-medium text-on-surface">Sizes</h3>
                <div className="grid gap-5 sm:grid-cols-3">
                  {[48, 72, 96].map((size) => (
                    <div
                      key={size}
                      className="flex min-h-40 flex-col items-center justify-between gap-5"
                    >
                      <span className="text-sm text-on-surface-variant">{size}px</span>
                      <LoadingIndicator
                        size={size}
                        contained
                        aria-label={`${size}px loading indicator`}
                      />
                    </div>
                  ))}
                </div>
              </div>
              <div className="border-t border-outline-variant/50 pt-8">
                <h3 className="mb-5 text-sm font-medium text-on-surface">Shape sequences</h3>
                <div className="grid gap-6 sm:grid-cols-2">
                  {sequences.map((sequence) => (
                    <div
                      key={sequence.label}
                      className="flex min-h-44 flex-col items-center justify-between gap-5 rounded-xl bg-surface p-6"
                    >
                      <div className="text-center">
                        <h4 className="font-medium text-on-surface">{sequence.label}</h4>
                        <p className="mt-1 text-sm text-on-surface-variant">
                          {sequence.description}
                        </p>
                      </div>
                      <LoadingIndicator
                        contained
                        shapes={sequence.shapes}
                        size={64}
                        aria-label={`${sequence.label} loading sequence`}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section id="color" aria-labelledby="color-heading" className="scroll-mt-8">
            <SectionTitle id="color-heading" title="Color" />
            <div className="grid overflow-hidden rounded-2xl border border-outline-variant/50 md:grid-cols-2">
              {(["light", "dark"] as const).map((theme) => (
                <div key={theme} className={`${theme} space-y-8 bg-surface p-8`}>
                  <h3 className="text-sm font-medium text-on-surface">
                    {theme === "light" ? "Light" : "Dark"}
                  </h3>
                  <div className="flex flex-wrap items-center justify-center gap-10">
                    <div className="flex flex-col items-center gap-3">
                      <LoadingIndicator aria-label={`${theme} uncontained loading indicator`} />
                      <span className="text-xs text-on-surface-variant">Uncontained</span>
                    </div>
                    <div className="flex flex-col items-center gap-3">
                      <LoadingIndicator
                        contained
                        aria-label={`${theme} contained loading indicator`}
                      />
                      <span className="text-xs text-on-surface-variant">Contained</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section
            id="material-shapes"
            aria-labelledby="material-shapes-heading"
            className="scroll-mt-8"
          >
            <SectionTitle id="material-shapes-heading" title="Material shapes" />
            <p className="mb-6 max-w-2xl text-sm text-on-surface-variant">
              The indicator can morph through the Material shape library. Each shape below is also
              available as a custom sequence.
            </p>
            <div className="rounded-2xl bg-surface-container-low p-5 md:p-8">
              <div className="grid grid-cols-[repeat(auto-fill,minmax(6rem,1fr))] gap-4 text-primary">
                {materialShapeNames.map((name) => (
                  <div key={name} className="flex flex-col items-center gap-2 rounded-xl py-4">
                    <MaterialShape name={name} className="size-16" />
                    <span className="text-center text-xs text-on-surface-variant">{name}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-8">
            <p className="mb-2 text-xs text-on-surface-variant">On this page</p>
            <p className="mb-3 text-lg font-medium text-on-surface">Loading indicator</p>
            <nav aria-label="On this page" className="flex flex-col gap-1">
              {sections.map(([id, title]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="rounded-full px-3 py-2 text-sm text-on-surface-variant transition-colors hover:bg-surface-container-high hover:text-on-surface"
                >
                  {title}
                </a>
              ))}
            </nav>
          </div>
        </aside>
      </div>
    </main>
  );
}
