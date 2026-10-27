import { Briefcase, Compass, FileText, Plane, ShoppingCart } from "lucide-react";
import type { ReactNode } from "react";

import { Tabs, TabsList, TabsPanel, TabsTab } from "@/components/ui/Tabs";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/pages/ComponentsPage/PageHeader";

const sections = [
  ["tokens", "Tokens & specs"],
  ["primary", "Primary tabs"],
  ["secondary", "Secondary tabs"],
  ["measurements", "Measurements"],
] as const;

type TabVariantName = "primary" | "secondary";

const specs = [
  ["Container", "Color", "Surface", "Surface"],
  ["Container", "Height", "48dp label, 64dp icon and label", "48dp"],
  ["Divider", "Color", "Outline variant", "Outline variant"],
  ["Divider", "Height", "1dp", "1dp"],
  ["Active indicator", "Color", "Primary", "Primary"],
  ["Active indicator", "Height", "3dp", "2dp"],
  ["Active indicator", "Width", "Content width, min 24dp", "Full tab width"],
  ["Active indicator", "Shape", "3dp top corners", "Square"],
  ["Active label", "Color", "Primary", "On surface"],
  ["Inactive label", "Color", "On surface variant", "On surface variant"],
  ["Icon", "Size", "24dp", "24dp"],
  ["Icon", "Layout", "Above the label", "Before the label"],
  ["Badge", "Color", "Error, on error", "Error, on error"],
  ["State layer", "Hover, focus, press", "8%, 10%, 10%", "8%, 10%, 10%"],
  ["State layer", "Color", "Primary (active), on surface", "Primary (active), on surface"],
];

const measurements = [
  ["Container height (label text only)", "48dp"],
  ["Container height (icon and label text)", "64dp"],
  ["Icon size", "24dp"],
  ["Divider height", "1dp"],
  ["Primary active indicator height", "3dp"],
  ["Secondary active indicator height", "2dp"],
  ["Active indicator shape", "3, 3, 0, 0"],
  ["Active indicator minimum length", "24dp"],
  ["Padding between inline icon and text", "8dp"],
  ["Padding between inline text and badge", "4dp"],
  ["Overlap of badge on stacked icon", "6dp"],
];

const states: [string, boolean][] = [
  ["Enabled", true],
  ["Hover", true],
  ["Focused", true],
  ["Pressed", true],
  ["Enabled", false],
  ["Hover", false],
  ["Focused", false],
  ["Pressed", false],
];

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

function Legend({ title, items }: { title?: string; items: string[] }) {
  return (
    <div className="mt-4 space-y-2 text-sm text-on-surface-variant">
      {title && <p>{title}</p>}
      {items.map((text, index) => (
        <p key={text + index} className="flex items-center gap-3">
          <IndexLabel>{index + 1}</IndexLabel>
          {text}
        </p>
      ))}
    </div>
  );
}

function SpecTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-outline-variant/60">
      <table className="w-full min-w-120 border-collapse text-left text-sm">
        <thead className="bg-surface-container-low text-xs uppercase text-on-surface-variant">
          <tr>
            {head.map((heading) => (
              <th
                key={heading}
                className="border-l border-outline-variant/50 px-5 py-4 font-medium first:border-l-0"
              >
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.join("-")} className="border-t border-outline-variant/40">
              {row.map((cell, index) => (
                <td
                  key={index}
                  className={cn(
                    "px-5 py-4",
                    index === 0
                      ? "text-on-surface"
                      : "border-l border-outline-variant/50 text-on-surface-variant",
                  )}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ---- Specimens ----

function Marker({ n, className }: { n: number; className: string }) {
  return (
    <span className={cn("absolute", className)}>
      <IndexLabel>{n}</IndexLabel>
    </span>
  );
}

function PrimaryTabs({ badge }: { badge?: boolean }) {
  return (
    <Tabs variant="primary" defaultValue="flights">
      <TabsList>
        <TabsTab value="flights" icon={<Plane />} badge={badge ? 3 : undefined}>
          Flights
        </TabsTab>
        <TabsTab value="trips" icon={<Briefcase />}>
          Trips
        </TabsTab>
        <TabsTab value="explore" icon={<Compass />}>
          Explore
        </TabsTab>
      </TabsList>
    </Tabs>
  );
}

function SecondaryTabs({ badge }: { badge?: boolean }) {
  return (
    <Tabs variant="secondary" defaultValue="overview">
      <TabsList>
        <TabsTab value="overview" badge={badge ? 3 : undefined}>
          Overview
        </TabsTab>
        <TabsTab value="specifications">Specifications</TabsTab>
      </TabsList>
    </Tabs>
  );
}

type MarkerSpec = [number, string];

const LEFT = "top-1/2 -left-11 -translate-y-1/2";

const primaryAnatomy: MarkerSpec[] = [
  [1, LEFT],
  [2, "-top-10 left-[calc(16.667%+0.75rem)] -translate-x-1/2"],
  [3, "-top-10 left-1/2 -translate-x-1/2"],
  [4, "top-3/4 -right-11 -translate-y-1/2"],
  [5, "-bottom-10 left-2/3 -translate-x-1/2"],
  [6, "-bottom-10 left-1/6 -translate-x-1/2"],
];

const primaryColor: MarkerSpec[] = [
  [1, LEFT],
  [2, "-top-10 left-[calc(16.667%-1rem)] -translate-x-1/2"],
  [3, "-top-10 left-[calc(16.667%+1rem)] -translate-x-1/2"],
  [4, "-top-10 left-[calc(83.333%-1rem)] -translate-x-1/2"],
  [5, "-top-10 left-[calc(83.333%+1rem)] -translate-x-1/2"],
  [6, "-bottom-10 left-2/3 -translate-x-1/2"],
  [7, "-bottom-10 left-1/6 -translate-x-1/2"],
];

const secondaryAnatomy: MarkerSpec[] = [
  [1, LEFT],
  [2, "-top-10 left-[calc(25%+2.5rem)] -translate-x-1/2"],
  [3, "top-1/2 -right-11 -translate-y-1/2"],
  [4, "-bottom-10 left-3/4 -translate-x-1/2"],
  [5, "-bottom-10 left-1/4 -translate-x-1/2"],
];

const secondaryColor: MarkerSpec[] = [
  [1, LEFT],
  [2, "-top-10 left-1/4 -translate-x-1/2"],
  [3, "-top-10 left-3/4 -translate-x-1/2"],
  [4, "-bottom-10 left-3/4 -translate-x-1/2"],
  [5, "-bottom-10 left-1/4 -translate-x-1/2"],
];

function Specimen({
  variant,
  badge,
  markers,
}: {
  variant: TabVariantName;
  badge?: boolean;
  markers: MarkerSpec[];
}) {
  return (
    <div className="relative mx-auto w-96 max-w-full">
      {variant === "primary" ? <PrimaryTabs badge={badge} /> : <SecondaryTabs badge={badge} />}
      {markers.map(([n, className]) => (
        <Marker key={n} n={n} className={className} />
      ))}
    </div>
  );
}

function ColorPanels({ variant, markers }: { variant: TabVariantName; markers: MarkerSpec[] }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-outline-variant/50">
      {(["light", "dark"] as const).map((theme) => (
        <div
          key={theme}
          className={`${theme} overflow-x-auto bg-surface-container-low px-16 py-16`}
        >
          <Specimen variant={variant} markers={markers} />
        </div>
      ))}
    </div>
  );
}

function StateGrid({ variant }: { variant: TabVariantName }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-outline-variant/50">
      <div className="min-w-250">
        {(["light", "dark"] as const).map((theme) => (
          <div
            key={theme}
            className={`${theme} grid grid-cols-4 gap-px bg-outline-variant/50 ${theme === "dark" ? "border-t border-outline-variant/50" : ""}`}
          >
            {states.map(([state, active], index) => {
              // Hover, focus and press are forced with classes so they show without interaction
              const forced =
                state === "Hover"
                  ? "after:opacity-[0.08]"
                  : state === "Focused"
                    ? "rounded-xl outline-3 -outline-offset-3 outline-secondary after:opacity-10"
                    : state === "Pressed"
                      ? "after:opacity-10"
                      : undefined;

              return (
                <div key={index} className="flex flex-col items-center gap-8 bg-surface px-5 py-8">
                  <IndexLabel>{index + 1}</IndexLabel>
                  <Tabs variant={variant} defaultValue={active ? "one" : "two"} className="w-56">
                    <TabsList>
                      <TabsTab
                        value="one"
                        icon={variant === "primary" ? <Plane /> : undefined}
                        className={forced}
                      >
                        {variant === "primary" ? "Flights" : "Overview"}
                      </TabsTab>
                      <TabsTab value="two" icon={variant === "primary" ? <Briefcase /> : undefined}>
                        {variant === "primary" ? "Trips" : "Details"}
                      </TabsTab>
                    </TabsList>
                  </Tabs>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

const stateLegend = [
  "Enabled (active destination)",
  "Hover (active destination)",
  "Focused (active destination)",
  "Pressed (active destination)",
  "Enabled (inactive destination)",
  "Hover (inactive destination)",
  "Focused (inactive destination)",
  "Pressed (inactive destination)",
];

// A bracket and a number, next to something with a height
function HeightDim({ value }: { value: string }) {
  return (
    <span className="flex items-center gap-2 self-stretch">
      <span className="w-2 self-stretch border-y border-r border-tertiary/60" />
      <span className="font-mono text-xs text-on-surface-variant">{value}</span>
    </span>
  );
}

function MeasureRow({ height, children }: { height: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-4">
      <div className="w-96 shrink-0">{children}</div>
      <HeightDim value={height} />
    </div>
  );
}

const badgeSamples: [true | number, string][] = [
  [true, "Small"],
  [3, "Large (single digit)"],
  [32, "Large (multiple digits)"],
  [1000, "Large (999+)"],
];

function BadgeSamples() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-[minmax(0,1fr)_7rem_8rem] items-center gap-4 text-xs text-on-surface-variant">
        <span>Badge sizing</span>
        <span>Stacked icon</span>
        <span>Inline label</span>
      </div>
      {badgeSamples.map(([value, label]) => (
        <div key={label} className="grid grid-cols-[minmax(0,1fr)_7rem_8rem] items-center gap-4">
          <span className="text-sm text-on-surface">{label}</span>
          <Tabs variant="primary" defaultValue="a">
            <TabsList>
              <TabsTab value="a" icon={<Plane />} badge={value}>
                Flights
              </TabsTab>
            </TabsList>
          </Tabs>
          <Tabs variant="primary" defaultValue="a">
            <TabsList>
              <TabsTab value="a" badge={value}>
                Label
              </TabsTab>
            </TabsList>
          </Tabs>
        </div>
      ))}
    </div>
  );
}

// ---- Live examples ----

function PrimaryExample() {
  return (
    <Tabs defaultValue="flights" className="w-full max-w-lg">
      <TabsList>
        <TabsTab value="flights" icon={<Plane />} badge={3}>
          Flights
        </TabsTab>
        <TabsTab value="trips" icon={<Briefcase />}>
          Trips
        </TabsTab>
        <TabsTab value="explore" icon={<Compass />}>
          Explore
        </TabsTab>
        <TabsTab value="buy" icon={<ShoppingCart />} disabled>
          Buy
        </TabsTab>
      </TabsList>
      <TabsPanel value="flights" className="p-4 text-sm text-on-surface-variant">
        Three flights are coming up. Your next one leaves on Friday.
      </TabsPanel>
      <TabsPanel value="trips" className="p-4 text-sm text-on-surface-variant">
        Your trips will show up here once you book one.
      </TabsPanel>
      <TabsPanel value="explore" className="p-4 text-sm text-on-surface-variant">
        Find places to go next.
      </TabsPanel>
    </Tabs>
  );
}

function SecondaryExample() {
  return (
    <Tabs variant="secondary" defaultValue="overview" className="w-full max-w-lg">
      <TabsList>
        <TabsTab value="overview" badge={3}>
          Overview
        </TabsTab>
        <TabsTab value="specifications">Specifications</TabsTab>
        <TabsTab value="reviews" icon={<FileText />}>
          Reviews
        </TabsTab>
      </TabsList>
      <TabsPanel value="overview" className="p-4 text-sm text-on-surface-variant">
        A short summary of the product and what is new in this version.
      </TabsPanel>
      <TabsPanel value="specifications" className="p-4 text-sm text-on-surface-variant">
        Sizes, materials and everything else you would want to compare.
      </TabsPanel>
      <TabsPanel value="reviews" className="p-4 text-sm text-on-surface-variant">
        What other people say about it.
      </TabsPanel>
    </Tabs>
  );
}

export default function TabsPage() {
  return (
    <main className="min-h-screen bg-background text-on-background">
      <PageHeader title="Tabs" category="Navigation" />
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-10 lg:grid-cols-[minmax(0,1fr)_170px]">
        <div className="min-w-0 space-y-20">
          <section id="tokens" aria-labelledby="tokens-heading" className="scroll-mt-8">
            <SectionTitle id="tokens-heading" title="Tokens & specs" />
            <SpecTable head={["Element", "Attribute", "Primary", "Secondary"]} rows={specs} />
          </section>

          <section id="primary" aria-labelledby="primary-heading" className="scroll-mt-8">
            <SectionTitle id="primary-heading" title="Primary tabs" />
            <div className="space-y-14">
              <div>
                <h3 className="mb-3 text-xl font-medium text-on-surface">Try it</h3>
                <p className="mb-5 max-w-2xl text-sm text-on-surface-variant">
                  Tab into the list, then use the arrow keys to move between tabs. The disabled tab
                  is skipped.
                </p>
                <div className="rounded-2xl bg-surface-container-low p-6">
                  <PrimaryExample />
                </div>
              </div>

              <div>
                <h3 className="mb-5 text-xl font-medium text-on-surface">Anatomy</h3>
                <div className="overflow-x-auto rounded-2xl bg-surface-container-low px-16 py-16">
                  <Specimen variant="primary" badge markers={primaryAnatomy} />
                </div>
                <Legend
                  items={[
                    "Container",
                    "Badge (optional)",
                    "Icon (optional)",
                    "Label",
                    "Divider",
                    "Active indicator",
                  ]}
                />
              </div>

              <div>
                <h3 className="mb-3 text-xl font-medium text-on-surface">Primary tabs color</h3>
                <p className="mb-6 max-w-2xl text-sm text-on-surface-variant">
                  Colors come from design tokens, so each role changes with the theme and contrast
                  level.
                </p>
                <ColorPanels variant="primary" markers={primaryColor} />
                <Legend
                  title="Primary tab color roles used for light and dark schemes:"
                  items={[
                    "Surface",
                    "Primary",
                    "Primary",
                    "On surface variant",
                    "On surface variant",
                    "Outline variant",
                    "Primary",
                  ]}
                />
              </div>

              <div>
                <h3 className="mb-3 text-xl font-medium text-on-surface">Primary tabs states</h3>
                <p className="mb-6 max-w-2xl text-sm text-on-surface-variant">
                  The active tab uses the primary color for its state layer, inactive tabs use on
                  surface.
                </p>
                <StateGrid variant="primary" />
                <Legend items={stateLegend} />
              </div>
            </div>
          </section>

          <section id="secondary" aria-labelledby="secondary-heading" className="scroll-mt-8">
            <SectionTitle id="secondary-heading" title="Secondary tabs" />
            <div className="space-y-14">
              <div>
                <h3 className="mb-3 text-xl font-medium text-on-surface">Try it</h3>
                <p className="mb-5 max-w-2xl text-sm text-on-surface-variant">
                  Secondary tabs sit inside a page or section. The icon, when there is one, goes
                  before the label.
                </p>
                <div className="rounded-2xl bg-surface-container-low p-6">
                  <SecondaryExample />
                </div>
              </div>

              <div>
                <h3 className="mb-5 text-xl font-medium text-on-surface">Anatomy</h3>
                <div className="overflow-x-auto rounded-2xl bg-surface-container-low px-16 py-16">
                  <Specimen variant="secondary" badge markers={secondaryAnatomy} />
                </div>
                <Legend
                  items={["Container", "Badge (optional)", "Label", "Divider", "Active indicator"]}
                />
              </div>

              <div>
                <h3 className="mb-3 text-xl font-medium text-on-surface">Secondary tabs color</h3>
                <p className="mb-6 max-w-2xl text-sm text-on-surface-variant">
                  Colors come from design tokens, so each role changes with the theme and contrast
                  level.
                </p>
                <ColorPanels variant="secondary" markers={secondaryColor} />
                <Legend
                  title="Secondary tab color roles used for light and dark schemes:"
                  items={[
                    "Surface",
                    "On surface",
                    "On surface variant",
                    "Outline variant",
                    "Primary",
                  ]}
                />
              </div>

              <div>
                <h3 className="mb-3 text-xl font-medium text-on-surface">Secondary tabs states</h3>
                <p className="mb-6 max-w-2xl text-sm text-on-surface-variant">
                  The active indicator stays as wide as the tab, and the state layer covers the
                  whole tab.
                </p>
                <StateGrid variant="secondary" />
                <Legend items={stateLegend} />
              </div>
            </div>
          </section>

          <section id="measurements" aria-labelledby="measurements-heading" className="scroll-mt-8">
            <SectionTitle id="measurements-heading" title="Measurements" />
            <div className="space-y-10">
              <div className="space-y-8 overflow-x-auto rounded-2xl bg-surface-container-low p-8 md:p-12">
                <MeasureRow height="64">
                  <Tabs defaultValue="flights">
                    <TabsList>
                      <TabsTab value="flights" icon={<Plane />} badge={3}>
                        Flights
                      </TabsTab>
                      <TabsTab value="trips" icon={<Briefcase />}>
                        Trips
                      </TabsTab>
                      <TabsTab value="explore" icon={<Compass />}>
                        Explore
                      </TabsTab>
                      <TabsTab value="buy" icon={<ShoppingCart />}>
                        Buy
                      </TabsTab>
                    </TabsList>
                  </Tabs>
                </MeasureRow>
                <MeasureRow height="48">
                  <Tabs defaultValue="flights">
                    <TabsList>
                      <TabsTab value="flights" badge={3}>
                        Flights
                      </TabsTab>
                      <TabsTab value="trips">Trips</TabsTab>
                      <TabsTab value="explore">Explore</TabsTab>
                      <TabsTab value="buy">Buy</TabsTab>
                    </TabsList>
                  </Tabs>
                </MeasureRow>
                <MeasureRow height="48">
                  <Tabs variant="secondary" defaultValue="overview">
                    <TabsList>
                      <TabsTab value="overview" badge={3}>
                        Overview
                      </TabsTab>
                      <TabsTab value="specifications">Specifications</TabsTab>
                    </TabsList>
                  </Tabs>
                </MeasureRow>
                <MeasureRow height="48">
                  <Tabs variant="secondary" defaultValue="overview">
                    <TabsList>
                      <TabsTab value="overview" icon={<FileText />} badge={3}>
                        Overview
                      </TabsTab>
                      <TabsTab value="specifications">Specifications</TabsTab>
                    </TabsList>
                  </Tabs>
                </MeasureRow>
              </div>
              <p className="text-sm text-on-surface-variant">
                Tabs are divided into equal sections, with labels and icons positioned vertically
                centered. The divider is included in the height, placed inside the container.
              </p>

              <div className="rounded-2xl bg-surface-container-low p-8 md:p-12">
                <BadgeSamples />
              </div>

              <div>
                <div className="grid items-end gap-6 rounded-2xl bg-surface-container-low p-8 sm:grid-cols-3 md:p-12">
                  <Tabs defaultValue="search">
                    <TabsList>
                      <TabsTab value="search" className="text-base">
                        Search
                      </TabsTab>
                    </TabsList>
                  </Tabs>
                  <Tabs defaultValue="flights">
                    <TabsList>
                      <TabsTab value="flights" badge={3} className="text-base">
                        Flights
                      </TabsTab>
                    </TabsList>
                  </Tabs>
                  <div className="mx-auto w-16">
                    <Tabs defaultValue="all">
                      <TabsList>
                        <TabsTab value="all" className="text-base">
                          All
                        </TabsTab>
                      </TabsList>
                    </Tabs>
                  </div>
                </div>
                <p className="mt-3 text-sm text-on-surface-variant">
                  Primary tab active indicators are inset 2dp on each side, have a rounded top, and
                  a minimum length of 24dp.
                </p>
              </div>

              <SpecTable head={["Attribute", "Value"]} rows={measurements} />
            </div>
          </section>
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-8">
            <p className="mb-2 text-xs text-on-surface-variant">On this page</p>
            <p className="mb-3 text-lg font-medium text-on-surface">Tabs</p>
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
