import { LayoutGrid, List } from "lucide-react";
import type { ReactNode } from "react";

import { SegmentedButton, SegmentedButtonGroup } from "@/components/ui/SegmentedButton";
import { PageHeader } from "@/pages/ComponentsPage/PageHeader";

const sections = [
  ["anatomy", "Anatomy"],
  ["configurations", "Configurations"],
  ["color", "Color"],
  ["states", "States"],
  ["measurements", "Measurements"],
  ["density", "Density"],
] as const;

const unselectedStates = ["Enabled", "Disabled", "Hovered", "Focused", "Pressed"] as const;
const selectedStates = ["Selected", "Hovered", "Focused", "Pressed"] as const;

function SectionTitle({ id, title }: { id: string; title: string }) {
  return (
    <h2 id={id} className="mb-6 text-3xl font-medium tracking-normal text-on-surface">
      {title}
    </h2>
  );
}

function IndexLabel({ children }: { children: ReactNode }) {
  return (
    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-surface-container-highest font-mono text-xs text-on-surface">
      {children}
    </span>
  );
}

function SpecimenSurface({ children }: { children: ReactNode }) {
  return (
    <div
      className="rounded-xl bg-surface-container-low p-6 md:p-10"
      style={{
        backgroundImage:
          "radial-gradient(color-mix(in srgb, var(--md-sys-color-outline-variant) 45%, transparent) 0.65px, transparent 0.65px)",
        backgroundSize: "8px 8px",
      }}
    >
      {children}
    </div>
  );
}

function SegmentSet({ density = 0 }: { density?: 0 | -1 | -2 | -3 }) {
  return (
    <SegmentedButtonGroup aria-label="View options" defaultValue={["week"]} density={density}>
      <SegmentedButton value="day">Day</SegmentedButton>
      <SegmentedButton value="week">Week</SegmentedButton>
      <SegmentedButton value="month">Month</SegmentedButton>
    </SegmentedButtonGroup>
  );
}

function StateRow({ selected, state }: { selected: boolean; state: string }) {
  const targetValue = selected ? "first" : "middle";
  const className =
    state === "Hovered"
      ? "after:opacity-[0.08]"
      : state === "Focused"
        ? "outline-2 outline-offset-2 outline-secondary"
        : state === "Pressed"
          ? `after:opacity-10 ${selected ? "" : "bg-on-surface/10"}`
          : undefined;

  return (
    <SegmentedButtonGroup
      aria-label={`${selected ? "Selected" : "Unselected"} button ${state} state`}
      defaultValue={selected ? [targetValue] : []}
      size="xs"
    >
      <SegmentedButton value="first" className={selected ? className : undefined}>
        {selected ? state : "Enabled"}
      </SegmentedButton>
      <SegmentedButton
        value="middle"
        disabled={state === "Disabled"}
        className={!selected ? className : undefined}
      >
        {!selected && state !== "Disabled" ? state : "Enabled"}
      </SegmentedButton>
      <SegmentedButton value="last">Enabled</SegmentedButton>
    </SegmentedButtonGroup>
  );
}

function StateMatrix({ selected }: { selected: boolean }) {
  const states = selected ? selectedStates : unselectedStates;

  return (
    <div className="grid gap-px overflow-hidden rounded-xl border border-outline-variant/50 bg-outline-variant/50 md:grid-cols-2">
      {(["light", "dark"] as const).map((theme) => (
        <div key={theme} className={`${theme} space-y-5 bg-surface p-5 md:p-7`}>
          {states.map((state, index) => (
            <div key={state} className="grid grid-cols-[28px_minmax(0,1fr)] items-center gap-3">
              <IndexLabel>{index + 1}</IndexLabel>
              <div className="flex justify-center overflow-x-auto py-1">
                <StateRow selected={selected} state={state} />
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default function SegmentedButtonsPage() {
  return (
    <main className="min-h-screen bg-background text-on-background">
      <PageHeader title="Segmented buttons" category="Actions" />

      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-10 lg:grid-cols-[minmax(0,1fr)_170px]">
        <div className="min-w-0 space-y-20">
          <section id="anatomy" aria-labelledby="anatomy-heading" className="scroll-mt-8">
            <SectionTitle id="anatomy-heading" title="Anatomy" />
            <SpecimenSurface>
              <div className="flex min-h-28 flex-wrap items-center justify-center gap-x-4 gap-y-3">
                <IndexLabel>1</IndexLabel>
                <SegmentedButtonGroup
                  aria-label="Example segmented buttons"
                  defaultValue={["third"]}
                >
                  <SegmentedButton value="first">Enabled</SegmentedButton>
                  <SegmentedButton value="second">Enabled</SegmentedButton>
                  <SegmentedButton value="third">Selected</SegmentedButton>
                </SegmentedButtonGroup>
                <IndexLabel>2</IndexLabel>
              </div>
            </SpecimenSurface>
            <div className="mt-4 grid gap-2 text-sm text-on-surface-variant sm:grid-cols-2">
              <p>
                <b className="mr-2 font-medium text-on-surface">1</b>Connected container
              </p>
              <p>
                <b className="mr-2 font-medium text-on-surface">2</b>Selected icon and label
              </p>
            </div>
          </section>

          <section
            id="configurations"
            aria-labelledby="configurations-heading"
            className="scroll-mt-8"
          >
            <SectionTitle id="configurations-heading" title="Configurations" />
            <div className="grid gap-px overflow-hidden rounded-xl border border-outline-variant/50 bg-outline-variant/50 sm:grid-cols-2">
              <div className="flex min-h-48 flex-col items-center justify-center gap-5 bg-surface p-6">
                <SegmentSet />
                <span className="text-sm text-on-surface-variant">Labels</span>
              </div>
              <div className="flex min-h-48 flex-col items-center justify-center gap-5 bg-surface p-6">
                <SegmentedButtonGroup aria-label="Icon view options" defaultValue={["list"]}>
                  <SegmentedButton value="list" aria-label="List view" showSelectedIcon={false}>
                    <span className="sr-only">List</span>
                    <List aria-hidden="true" />
                  </SegmentedButton>
                  <SegmentedButton value="grid" aria-label="Grid view" showSelectedIcon={false}>
                    <span className="sr-only">Grid</span>
                    <LayoutGrid aria-hidden="true" />
                  </SegmentedButton>
                </SegmentedButtonGroup>
                <span className="text-sm text-on-surface-variant">Icon labels</span>
              </div>
            </div>
          </section>

          <section id="color" aria-labelledby="color-heading" className="scroll-mt-8">
            <SectionTitle id="color-heading" title="Color" />
            <div className="grid overflow-hidden rounded-xl border border-outline-variant/50 md:grid-cols-2">
              {(["light", "dark"] as const).map((theme) => (
                <div
                  key={theme}
                  className={`${theme} flex min-h-52 items-center justify-center bg-surface p-6`}
                >
                  <SegmentSet />
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm text-on-surface-variant">
              Unselected segments use the surface and outline roles. Selection uses the secondary
              container roles.
            </p>
          </section>

          <section id="states" aria-labelledby="states-heading" className="scroll-mt-8">
            <SectionTitle id="states-heading" title="States" />
            <div className="space-y-10">
              <div>
                <h3 className="mb-4 text-lg font-medium text-on-surface">Unselected</h3>
                <StateMatrix selected={false} />
              </div>
              <div>
                <h3 className="mb-4 text-lg font-medium text-on-surface">Selected</h3>
                <StateMatrix selected />
              </div>
            </div>
          </section>

          <section id="measurements" aria-labelledby="measurements-heading" className="scroll-mt-8">
            <SectionTitle id="measurements-heading" title="Measurements" />
            <SpecimenSurface>
              <div className="flex min-h-28 items-center justify-center overflow-x-auto py-3">
                <SegmentSet />
              </div>
            </SpecimenSurface>
            <div className="mt-6 overflow-x-auto rounded-xl border border-outline-variant/50">
              <table className="w-full min-w-120 border-collapse text-left text-sm">
                <thead className="bg-surface-container-low text-on-surface">
                  <tr>
                    <th
                      scope="col"
                      className="border-b border-outline-variant/50 px-4 py-3 font-medium"
                    >
                      Attribute
                    </th>
                    <th
                      scope="col"
                      className="border-b border-outline-variant/50 px-4 py-3 font-medium"
                    >
                      Value
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/40 text-on-surface-variant">
                  {[
                    ["Container width", "Dynamic, based on segment labels"],
                    ["Segment width", "Equal within the group"],
                    ["Height", "40dp"],
                    ["Outline", "1dp"],
                    ["Label alignment", "Centered"],
                    ["Horizontal padding", "At least 12dp"],
                    ["Icon and label gap", "8dp"],
                    ["Touch target", "48dp minimum"],
                  ].map(([attribute, value]) => (
                    <tr key={attribute}>
                      <th scope="row" className="px-4 py-3 font-normal">
                        {attribute}
                      </th>
                      <td className="px-4 py-3">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="density" aria-labelledby="density-heading" className="scroll-mt-8">
            <SectionTitle id="density-heading" title="Density" />
            <div className="grid gap-px overflow-hidden rounded-xl border border-outline-variant/50 bg-outline-variant/50 sm:grid-cols-2">
              {([0, -1, -2, -3] as const).map((density) => (
                <div
                  key={density}
                  className="flex min-h-36 items-center justify-center gap-6 bg-surface p-6"
                >
                  <span className="w-8 font-mono text-sm text-on-surface-variant">{density}</span>
                  <SegmentSet density={density} />
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm text-on-surface-variant">
              Each density step reduces the segment height by 4dp.
            </p>
          </section>
        </div>

        <aside className="hidden lg:block">
          <nav aria-label="On this page" className="sticky top-8 space-y-1">
            <p className="mb-3 text-xs text-on-surface-variant">On this page</p>
            <p className="mb-4 text-lg font-medium leading-6 text-on-surface">Segmented buttons</p>
            {sections.map(([id, title]) => (
              <a
                key={id}
                href={`#${id}`}
                className="block rounded-full px-3 py-2 text-sm text-on-surface-variant transition-colors hover:bg-surface-container-low hover:text-on-surface"
              >
                {title}
              </a>
            ))}
          </nav>
        </aside>
      </div>
    </main>
  );
}
