import { useEffect, useRef, useState, type ReactNode } from "react";

import { Button } from "@/components/ui/Button";
import {
  CircularProgressIndicator,
  LinearProgressIndicator,
} from "@/components/ui/ProgressIndicator";
import { Slider } from "@/components/ui/Slider";
import { Switch } from "@/components/ui/Switch";
import { PageHeader } from "@/pages/ComponentsPage/PageHeader";

const sections = [
  ["variants", "Variants"],
  ["configurations", "Configurations"],
  ["tokens", "Tokens & specs"],
  ["anatomy", "Anatomy"],
  ["color", "Color"],
  ["measurements", "Measurements"],
] as const;

// height: linear track height in dp (wave included), size: circular width and height in dp
const configs = [
  { label: "Flat, thin", shape: "flat", thickness: "thin", height: 4, size: 48 },
  { label: "Flat, thick", shape: "flat", thickness: "thick", height: 8, size: 52 },
  { label: "Wavy, thin", shape: "wavy", thickness: "thin", height: 10, size: 48 },
  { label: "Wavy, thick", shape: "wavy", thickness: "thick", height: 14, size: 52 },
] as const;

const specs = [
  ["Active indicator", "Color", "Primary", "Primary"],
  ["Active indicator", "Thickness", "4dp thin, 8dp thick", "4dp thin, 8dp thick"],
  ["Track", "Color", "Secondary container", "Secondary container"],
  ["Track", "Gap to indicator", "4dp", "4dp"],
  ["Track", "Radius", "--", "18dp flat, 22dp wavy"],
  ["Stop indicator", "Size", "4dp, determinate only", "--"],
  ["Wave", "Amplitude", "3dp", "1.6dp"],
  ["Wave", "Wavelength", "40dp determinate, 20dp indeterminate", "15dp"],
  ["Size", "Height", "4dp, 8dp flat; 10dp, 14dp wavy", "48dp thin, 52dp thick"],
  ["Size", "Width", "Container width", "48dp thin, 52dp thick"],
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

// A marker that sits on top of an indicator, for the anatomy section
function Marker({ className, children }: { className: string; children: ReactNode }) {
  return (
    <span className={`absolute font-mono text-xs text-on-surface-variant ${className}`}>
      {children}
    </span>
  );
}

function Playground() {
  const [value, setValue] = useState(64);
  const [wavy, setWavy] = useState(true);
  const [thick, setThick] = useState(false);
  const [indeterminate, setIndeterminate] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearInterval(timer.current), []);

  const stop = () => window.clearInterval(timer.current);

  // Fills the indicator in uneven steps, like a real download would
  const simulate = () => {
    stop();
    setIndeterminate(false);
    let next = 0;
    setValue(0);
    timer.current = window.setInterval(() => {
      next = Math.min(100, next + 10 + Math.random() * 15);
      setValue(Math.round(next));
      if (next >= 100) stop();
    }, 700);
  };

  const shape = wavy ? "wavy" : "flat";
  const thickness = thick ? "thick" : "thin";
  const progress = indeterminate ? null : value;

  const toggles = [
    ["Wavy", wavy, setWavy],
    ["Thick", thick, setThick],
    ["Indeterminate", indeterminate, setIndeterminate],
  ] as const;

  return (
    <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_250px]">
      <div className="flex min-h-64 flex-col justify-center gap-10 rounded-xl bg-surface p-8">
        <LinearProgressIndicator
          aria-label="Playground linear progress"
          value={progress}
          shape={shape}
          thickness={thickness}
        />
        <div className="flex justify-center">
          <CircularProgressIndicator
            aria-label="Playground circular progress"
            value={progress}
            shape={shape}
            thickness={thickness}
          />
        </div>
      </div>

      <div className="flex flex-col justify-center gap-6">
        <div className="space-y-3">
          <div className="flex items-baseline justify-between text-sm text-on-surface">
            <span>Progress</span>
            <span className="font-mono text-xs tabular-nums text-on-surface-variant">
              {indeterminate ? "--" : `${value}%`}
            </span>
          </div>
          <Slider
            aria-label="Progress value"
            size="xs"
            value={value}
            disabled={indeterminate}
            onValueChange={(next) => {
              stop();
              setValue(typeof next === "number" ? next : (next[0] ?? 0));
            }}
          />
        </div>
        {toggles.map(([label, checked, onChange]) => (
          <div key={label} className="flex items-center justify-between text-sm text-on-surface">
            <span>{label}</span>
            <Switch aria-label={label} checked={checked} onCheckedChange={onChange} />
          </div>
        ))}
        <Button variant="tonal" size="xs" onClick={simulate} className="self-start">
          Simulate loading
        </Button>
      </div>
    </div>
  );
}

export default function ProgressIndicatorPage() {
  return (
    <main className="min-h-screen bg-background text-on-background">
      <PageHeader title="Progress indicator" category="Feedback" />
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-10 lg:grid-cols-[minmax(0,1fr)_170px]">
        <div className="min-w-0 space-y-20">
          <section id="variants" aria-labelledby="variants-heading" className="scroll-mt-8">
            <SectionTitle id="variants-heading" title="Variants" />
            <div className="grid gap-px overflow-hidden rounded-2xl border border-outline-variant/50 bg-outline-variant/50 sm:grid-cols-2">
              {[
                {
                  label: "Linear, determinate",
                  node: (
                    <LinearProgressIndicator
                      aria-label="Linear determinate progress"
                      value={64}
                      shape="wavy"
                    />
                  ),
                },
                {
                  label: "Linear, indeterminate",
                  node: (
                    <LinearProgressIndicator
                      aria-label="Linear indeterminate progress"
                      shape="wavy"
                    />
                  ),
                },
                {
                  label: "Circular, determinate",
                  node: (
                    <CircularProgressIndicator
                      aria-label="Circular determinate progress"
                      value={64}
                      shape="wavy"
                    />
                  ),
                },
                {
                  label: "Circular, indeterminate",
                  node: (
                    <CircularProgressIndicator
                      aria-label="Circular indeterminate progress"
                      shape="wavy"
                    />
                  ),
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex min-h-56 flex-col justify-between gap-6 bg-surface p-7"
                >
                  <span className="text-sm text-on-surface-variant">{item.label}</span>
                  <div className="flex items-center justify-center">{item.node}</div>
                </div>
              ))}
            </div>
            <p className="mt-3 text-sm text-on-surface-variant">
              Use determinate when you know how much is left, and indeterminate when you don't.
              Every indicator needs an accessible name, so pass an aria-label.
            </p>
          </section>

          <section
            id="configurations"
            aria-labelledby="configurations-heading"
            className="scroll-mt-8"
          >
            <SectionTitle id="configurations-heading" title="Configurations" />
            <div className="space-y-10 rounded-2xl bg-surface-container-low p-6 md:p-10">
              <div>
                <h3 className="mb-5 text-sm font-medium text-on-surface">Playground</h3>
                <Playground />
              </div>
              <div className="border-t border-outline-variant/50 pt-8">
                <h3 className="mb-5 text-sm font-medium text-on-surface">Shape and thickness</h3>
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {configs.map((config) => (
                    <div
                      key={config.label}
                      className="flex flex-col gap-7 rounded-xl bg-surface p-6"
                    >
                      <span className="text-sm text-on-surface-variant">{config.label}</span>
                      <LinearProgressIndicator
                        aria-label={`${config.label} linear progress`}
                        value={60}
                        shape={config.shape}
                        thickness={config.thickness}
                      />
                      <div className="flex justify-center">
                        <CircularProgressIndicator
                          aria-label={`${config.label} circular progress`}
                          value={60}
                          shape={config.shape}
                          thickness={config.thickness}
                        />
                      </div>
                    </div>
                  ))}
                </div>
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
                    <th className="border-l border-outline-variant/50 px-5 py-4 font-medium">
                      Linear
                    </th>
                    <th className="border-l border-outline-variant/50 px-5 py-4 font-medium">
                      Circular
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {specs.map(([element, attribute, linear, circular]) => (
                    <tr
                      key={`${element}-${attribute}`}
                      className="border-t border-outline-variant/40"
                    >
                      <td className="px-5 py-4 text-on-surface">{element}</td>
                      <td className="border-l border-outline-variant/50 px-5 py-4 text-on-surface-variant">
                        {attribute}
                      </td>
                      <td className="border-l border-outline-variant/50 px-5 py-4 font-mono text-xs text-on-surface">
                        {linear}
                      </td>
                      <td className="border-l border-outline-variant/50 px-5 py-4 font-mono text-xs text-on-surface">
                        {circular}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="anatomy" aria-labelledby="anatomy-heading" className="scroll-mt-8">
            <SectionTitle id="anatomy-heading" title="Anatomy" />
            <div className="rounded-2xl bg-surface-container-low p-8 md:p-12">
              <div className="mx-auto grid max-w-3xl gap-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
                <div className="rounded-xl bg-surface-container-highest/50 px-8 pb-10 pt-14">
                  <div className="relative">
                    <LinearProgressIndicator
                      aria-label="Linear progress anatomy example"
                      value={64}
                      shape="wavy"
                    />
                    <Marker className="-top-8 left-[32%]">1</Marker>
                    <Marker className="-top-8 left-[82%]">2</Marker>
                    <Marker className="-top-8 right-0">3</Marker>
                  </div>
                </div>
                <div className="flex justify-center rounded-xl bg-surface-container-highest/50 px-16 py-12">
                  <div className="relative">
                    <CircularProgressIndicator
                      aria-label="Circular progress anatomy example"
                      value={64}
                      shape="wavy"
                    />
                    <Marker className="-right-6 top-1/2 -translate-y-1/2">1</Marker>
                    <Marker className="-left-6 top-1/2 -translate-y-1/2">2</Marker>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-4 grid gap-2 text-sm text-on-surface-variant sm:grid-cols-3">
              <p>
                <b className="mr-2 font-medium text-on-surface">1</b>Active indicator
              </p>
              <p>
                <b className="mr-2 font-medium text-on-surface">2</b>Track
              </p>
              <p>
                <b className="mr-2 font-medium text-on-surface">3</b>Stop indicator (linear,
                determinate)
              </p>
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
                  <LinearProgressIndicator
                    aria-label={`${theme} theme determinate linear progress`}
                    value={64}
                  />
                  <LinearProgressIndicator
                    aria-label={`${theme} theme indeterminate linear progress`}
                    shape="wavy"
                  />
                  <div className="flex items-center justify-center gap-10">
                    <CircularProgressIndicator
                      aria-label={`${theme} theme determinate circular progress`}
                      value={64}
                    />
                    <CircularProgressIndicator
                      aria-label={`${theme} theme indeterminate circular progress`}
                      shape="wavy"
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-3 text-sm text-on-surface-variant">
              The active indicator and stop indicator use primary. The track uses secondary
              container.
            </p>
          </section>

          <section id="measurements" aria-labelledby="measurements-heading" className="scroll-mt-8">
            <SectionTitle id="measurements-heading" title="Measurements" />
            <div className="space-y-8 rounded-2xl border border-outline-variant/50 bg-surface-container-low p-8">
              <div className="grid gap-7 sm:grid-cols-2">
                {configs.map((config, index) => (
                  <div key={config.label} className="flex items-center gap-4">
                    <IndexLabel>{index + 1}</IndexLabel>
                    <div className="flex-1">
                      <LinearProgressIndicator
                        aria-label={`${config.label} linear measurement`}
                        value={58}
                        shape={config.shape}
                        thickness={config.thickness}
                      />
                    </div>
                    <span className="font-mono text-xs text-on-surface-variant">
                      {config.height}dp
                    </span>
                  </div>
                ))}
              </div>
              <div className="grid gap-7 border-t border-outline-variant/50 pt-8 sm:grid-cols-2">
                {(["thin", "thick"] as const).map((thickness, index) => (
                  <div key={thickness} className="flex items-center gap-4">
                    <IndexLabel>{index + 1}</IndexLabel>
                    <div className="flex flex-1 justify-center">
                      <CircularProgressIndicator
                        aria-label={`${thickness} circular measurement`}
                        value={58}
                        thickness={thickness}
                      />
                    </div>
                    <span className="font-mono text-xs text-on-surface-variant">
                      {thickness === "thin" ? 48 : 52}dp
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-3 text-sm text-on-surface-variant">
              Linear heights include the wave. Circular indicators are square, and the wavy shape
              fits inside the same size.
            </p>
          </section>
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-8">
            <p className="mb-2 text-xs text-on-surface-variant">On this page</p>
            <p className="mb-3 text-lg font-medium text-on-surface">Progress indicator</p>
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
