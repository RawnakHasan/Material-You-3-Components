import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import { Slider } from "@/components/ui/Slider";
import { ChevronRight, Volume2 } from "lucide-react";
import { Link } from "react-router";
import type { ReactNode } from "react";

const sections = [
  ["variants", "Variants"],
  ["configurations", "Configurations"],
  ["tokens", "Tokens & specs"],
  ["anatomy", "Anatomy"],
  ["color", "Color"],
  ["states", "States"],
  ["measurements", "Measurements"],
] as const;

const sizes = ["xs", "s", "m", "l", "xl"] as const;

const specs = [
  ["Track", "Height", "16dp", "24dp", "40dp", "56dp", "96dp"],
  ["Track", "Shape", "8dp", "8dp", "12dp", "16dp", "28dp"],
  ["Label container", "Height", "44dp", "44dp", "44dp", "44dp", "44dp"],
  ["Label container", "Width", "48dp", "48dp", "48dp", "48dp", "48dp"],
  ["Handle", "Height", "44dp", "44dp", "52dp", "68dp", "108dp"],
  ["Handle", "Width", "4dp", "4dp", "4dp", "4dp", "4dp"],
  ["Inset icon", "Size", "--", "--", "24dp", "24dp", "32dp"],
  ["Target", "Minimum touch size", "48dp", "48dp", "48dp", "48dp", "48dp"],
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
    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-surface-container-highest font-mono text-xs text-on-surface">
      {children}
    </span>
  );
}

export function SliderPage() {
  return (
    <main className="min-h-screen bg-background text-on-background">
      <header className="border-b border-outline-variant/50">
        <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-8 px-6 py-7">
          <div>
            <Link
              to="/components"
              className="mb-3 inline-flex items-center gap-1 text-sm text-on-surface-variant hover:text-primary"
            >
              <ChevronRight className="size-4 rotate-180" /> All components
            </Link>
            <p className="mb-2 font-mono text-xs uppercase text-primary">
              Material You 3 · Controls
            </p>
            <h1 className="text-4xl font-medium tracking-normal text-on-surface">Sliders</h1>
          </div>
          <ThemeSwitcher />
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-10 lg:grid-cols-[minmax(0,1fr)_160px]">
        <div className="min-w-0 space-y-20">
          <section id="variants" aria-labelledby="variants-heading" className="scroll-mt-8">
            <SectionTitle id="variants-heading" title="Variants" />
            <div className="grid gap-px overflow-hidden rounded-2xl border border-outline-variant/50 bg-outline-variant/50 md:grid-cols-3">
              {[
                { label: "Standard", variant: "standard" as const, defaultValue: 62 },
                { label: "Centered", variant: "centered" as const, defaultValue: 34 },
                { label: "Range", variant: "range" as const, defaultValue: [28, 76] },
              ].map((item, index) => (
                <div
                  key={item.label}
                  className="flex min-h-64 flex-col justify-between bg-surface p-7"
                >
                  <div className="flex justify-between">
                    <IndexLabel>{index + 1}</IndexLabel>
                    <span className="text-sm text-on-surface-variant">{item.label}</span>
                  </div>
                  <Slider
                    aria-label={`${item.label} slider example`}
                    variant={item.variant}
                    defaultValue={item.defaultValue}
                  />
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-sm text-on-surface-variant">
              <span>
                <b className="mr-2 font-medium text-on-surface">1</b>Standard
              </span>
              <span>
                <b className="mr-2 font-medium text-on-surface">2</b>Centered
              </span>
              <span>
                <b className="mr-2 font-medium text-on-surface">3</b>Range
              </span>
            </div>
          </section>

          <section
            id="configurations"
            aria-labelledby="configurations-heading"
            className="scroll-mt-8"
          >
            <SectionTitle id="configurations-heading" title="Configurations" />
            <div
              className="grid min-h-150 gap-6 rounded-2xl bg-background p-8 md:grid-cols-2 md:p-12"
              style={{
                backgroundImage:
                  "radial-gradient(color-mix(in srgb, var(--md-sys-color-outline-variant) 55%, transparent) 0.7px, transparent 0.7px)",
                backgroundSize: "8px 8px",
              }}
            >
              <div className="grid grid-rows-[32px_minmax(0,1fr)] justify-items-center">
                <IndexLabel>1</IndexLabel>
                <div className="flex h-full items-center justify-center">
                  <Slider
                    aria-label="Vertical slider"
                    orientation="vertical"
                    size="m"
                    defaultValue={50}
                    className="h-80 w-12"
                  />
                </div>
              </div>
              <div className="grid grid-rows-[32px_minmax(0,1fr)]">
                <IndexLabel>2</IndexLabel>
                <div className="flex w-full max-w-100 flex-col justify-center gap-5 md:gap-6">
                  {sizes.map((size) => (
                    <Slider
                      key={size}
                      aria-label={`${size.toUpperCase()} size slider`}
                      size={size}
                      defaultValue={50}
                      className="w-full"
                      thumbClassName="focus-visible:outline-offset-4"
                    />
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-4 grid gap-2 text-sm text-on-surface-variant sm:grid-cols-2">
              <p>
                <b className="mr-2 font-medium text-on-surface">1</b>Orientation: horizontal,
                vertical
              </p>
              <p>
                <b className="mr-2 font-medium text-on-surface">2</b>Size: XS, S, M, L, XL
              </p>
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              <div className="flex min-h-32 flex-col justify-between rounded-xl border border-outline-variant/50 p-5">
                <IndexLabel>1</IndexLabel>
                <Slider
                  aria-label="Slider with inset icon"
                  size="s"
                  defaultValue={66}
                  insetIcon={<Volume2 />}
                />
                <span className="text-sm text-on-surface-variant">Inset icon</span>
              </div>
              <div className="flex min-h-32 flex-col justify-between rounded-xl border border-outline-variant/50 p-5">
                <IndexLabel>2</IndexLabel>
                <Slider
                  aria-label="Slider with stop markers"
                  size="s"
                  defaultValue={60}
                  stops={[20, 40, 60, 80]}
                />
                <span className="text-sm text-on-surface-variant">Stops</span>
              </div>
              <div className="flex min-h-32 flex-col justify-between rounded-xl border border-outline-variant/50 p-5">
                <IndexLabel>3</IndexLabel>
                <Slider
                  aria-label="Slider with value indicator"
                  size="s"
                  defaultValue={50}
                  valueIndicator
                />
                <span className="text-sm text-on-surface-variant">Value indicator</span>
              </div>
            </div>
          </section>

          <section id="tokens" aria-labelledby="tokens-heading" className="scroll-mt-8">
            <SectionTitle id="tokens-heading" title="Tokens & specs" />
            <div className="overflow-x-auto rounded-2xl border border-outline-variant/60">
              <table className="w-full min-w-180 border-collapse text-left text-sm">
                <thead className="bg-surface-container-low text-xs uppercase text-on-surface-variant">
                  <tr>
                    <th className="px-5 py-4 font-medium">Element</th>
                    <th className="border-l border-outline-variant/50 px-5 py-4 font-medium">
                      Attribute
                    </th>
                    {sizes.map((size) => (
                      <th
                        key={size}
                        className="border-l border-outline-variant/50 px-4 py-4 font-medium uppercase"
                      >
                        {size}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {specs.map(([element, attribute, ...values], index) => (
                    <tr
                      key={`${element}-${attribute}`}
                      className="border-t border-outline-variant/40"
                    >
                      <td className="px-5 py-4 text-on-surface">{element}</td>
                      <td className="border-l border-outline-variant/50 px-5 py-4 text-on-surface-variant">
                        {attribute}
                      </td>
                      {values.map((value, valueIndex) => (
                        <td
                          key={`${index}-${valueIndex}`}
                          className="border-l border-outline-variant/50 px-4 py-4 font-mono text-xs text-on-surface"
                        >
                          {value}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="anatomy" aria-labelledby="anatomy-heading" className="scroll-mt-8">
            <SectionTitle id="anatomy-heading" title="Anatomy" />
            <div className="rounded-2xl bg-surface-container-low p-8 md:p-12">
              <div className="mx-auto flex max-w-2xl flex-col gap-10">
                <div className="relative rounded-xl bg-surface-container-highest/50 px-8 py-12">
                  <Slider
                    aria-label="Slider anatomy example"
                    defaultValue={58}
                    stops={[20, 40, 60, 80]}
                    valueIndicator
                  />
                  <span className="absolute left-[58%] top-3 -translate-x-1/2 font-mono text-xs text-on-surface-variant">
                    1
                  </span>
                </div>
                <div className="relative rounded-xl bg-surface-container-highest/50 px-8 py-12">
                  <Slider
                    aria-label="Slider inset icon anatomy example"
                    defaultValue={58}
                    insetIcon={<Volume2 />}
                  />
                  <span className="absolute left-8 top-3 font-mono text-xs text-on-surface-variant">
                    2
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-4 grid gap-2 text-sm text-on-surface-variant sm:grid-cols-2">
              <p>
                <b className="mr-2 font-medium text-on-surface">1</b>Value indicator and stop
                markers (optional)
              </p>
              <p>
                <b className="mr-2 font-medium text-on-surface">2</b>Active track, handle, inactive
                track, inset icon (optional)
              </p>
            </div>
          </section>

          <section id="color" aria-labelledby="color-heading" className="scroll-mt-8">
            <SectionTitle id="color-heading" title="Color" />
            <div className="grid overflow-hidden rounded-2xl border border-outline-variant/50 md:grid-cols-2">
              <div className="light space-y-12 bg-surface p-8">
                <h3 className="text-sm font-medium text-on-surface">Light</h3>
                <Slider aria-label="Light theme standard slider" defaultValue={64} />
                <Slider
                  aria-label="Light theme range slider"
                  variant="range"
                  defaultValue={[24, 76]}
                  stops={[20, 40, 60, 80]}
                />
              </div>
              <div className="dark space-y-12 bg-surface p-8">
                <h3 className="text-sm font-medium text-on-surface">Dark</h3>
                <Slider aria-label="Dark theme standard slider" defaultValue={64} />
                <Slider
                  aria-label="Dark theme range slider"
                  variant="range"
                  defaultValue={[24, 76]}
                  stops={[20, 40, 60, 80]}
                />
              </div>
            </div>
            <p className="mt-3 text-sm text-on-surface-variant">
              Slider colors use primary, on-primary, secondary-container, and on-surface roles.
            </p>
          </section>

          <section id="states" aria-labelledby="states-heading" className="scroll-mt-8">
            <SectionTitle id="states-heading" title="States" />
            <div className="overflow-x-auto rounded-2xl border border-outline-variant/50 bg-surface-container-low">
              <div className="min-w-180">
                <div className="grid grid-cols-[120px_repeat(5,minmax(100px,1fr))] border-b border-outline-variant/50 px-6 py-4 text-center text-sm text-on-surface-variant">
                  <span />
                  {["Enabled", "Disabled", "Hovered", "Focused", "Pressed"].map((label) => (
                    <span key={label}>{label}</span>
                  ))}
                </div>
                <div className="grid grid-cols-[120px_repeat(5,minmax(100px,1fr))] items-center gap-y-5 px-6 py-6">
                  <span className="text-sm text-on-surface-variant">Standard</span>
                  <div className="px-2">
                    <Slider aria-label="Enabled slider state" size="xs" defaultValue={56} />
                  </div>
                  <div className="px-2">
                    <Slider
                      aria-label="Disabled slider state"
                      size="xs"
                      defaultValue={56}
                      disabled
                    />
                  </div>
                  <div className="px-2">
                    <Slider
                      aria-label="Hover slider state"
                      size="xs"
                      defaultValue={56}
                      thumbClassName="transition-transform hover:scale-125"
                    />
                  </div>
                  <div className="px-2">
                    <Slider aria-label="Focus slider state" size="xs" defaultValue={56} />
                  </div>
                  <div className="px-2">
                    <Slider
                      aria-label="Pressed slider state"
                      size="xs"
                      defaultValue={56}
                      thumbClassName="active:scale-125"
                    />
                  </div>
                  <span className="text-sm text-on-surface-variant">Range</span>
                  <div className="px-2">
                    <Slider
                      aria-label="Enabled range state"
                      size="xs"
                      variant="range"
                      defaultValue={[28, 72]}
                    />
                  </div>
                  <div className="px-2">
                    <Slider
                      aria-label="Disabled range state"
                      size="xs"
                      variant="range"
                      defaultValue={[28, 72]}
                      disabled
                    />
                  </div>
                  <div className="px-2">
                    <Slider
                      aria-label="Hover range state"
                      size="xs"
                      variant="range"
                      defaultValue={[28, 72]}
                      thumbClassName="transition-transform hover:scale-125"
                    />
                  </div>
                  <div className="px-2">
                    <Slider
                      aria-label="Focus range state"
                      size="xs"
                      variant="range"
                      defaultValue={[28, 72]}
                    />
                  </div>
                  <div className="px-2">
                    <Slider
                      aria-label="Pressed range state"
                      size="xs"
                      variant="range"
                      defaultValue={[28, 72]}
                      thumbClassName="active:scale-125"
                    />
                  </div>
                </div>
              </div>
            </div>
            <p className="mt-3 text-sm text-on-surface-variant">
              Focus a handle with Tab, then use the arrow keys. Drag a handle to inspect hover and
              pressed states.
            </p>
          </section>

          <section id="measurements" aria-labelledby="measurements-heading" className="scroll-mt-8">
            <SectionTitle id="measurements-heading" title="Measurements" />
            <div className="rounded-2xl border border-outline-variant/50 bg-surface-container-low p-8">
              <div className="grid gap-7 sm:grid-cols-2">
                {sizes.map((size, index) => (
                  <div key={size} className="flex items-center gap-4">
                    <IndexLabel>{index + 1}</IndexLabel>
                    <div className="flex-1">
                      <Slider
                        aria-label={`${size.toUpperCase()} track measurement`}
                        size={size}
                        defaultValue={58}
                      />
                    </div>
                    <span className="font-mono text-xs text-on-surface-variant">
                      {["16", "24", "40", "56", "96"][index]}dp
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-3 text-sm text-on-surface-variant">
              Track and handle dimensions scale with the selected size.
            </p>
          </section>
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-8">
            <p className="mb-2 text-xs text-on-surface-variant">On this page</p>
            <p className="mb-3 text-lg font-medium text-on-surface">Sliders</p>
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

export default SliderPage;
