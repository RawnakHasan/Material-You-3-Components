import { Check, X } from "lucide-react";

import { Switch } from "@/components/ui/Switch";
import { PageHeader } from "@/pages/ComponentsPage/PageHeader";

const sections = [
  ["configurations", "Configurations"],
  ["anatomy", "Anatomy"],
  ["color", "Color"],
  ["states", "States"],
  ["measurements", "Measurements"],
] as const;

const states = ["Enabled", "Disabled", "Hovered", "Focused", "Pressed"] as const;
type SwitchState = (typeof states)[number];

function SectionTitle({ id, title }: { id: string; title: string }) {
  return (
    <h2 id={id} className="mb-6 text-3xl font-medium tracking-normal text-on-surface">
      {title}
    </h2>
  );
}

function IndexLabel({ children }: { children: string | number }) {
  return (
    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-surface-container-highest font-mono text-xs text-on-surface">
      {children}
    </span>
  );
}

function SwitchStateSample({ checked, state }: { checked: boolean; state: SwitchState }) {
  const className =
    state === "Hovered"
      ? "before:opacity-[0.08]"
      : state === "Focused"
        ? "outline-2 outline-offset-2 outline-secondary"
        : undefined;

  return (
    <Switch
      aria-label={`${checked ? "On" : "Off"} ${state.toLowerCase()} switch`}
      defaultChecked={checked}
      disabled={state === "Disabled"}
      className={className}
      thumbClassName={state === "Pressed" ? "h-7 w-7" : undefined}
      checkedIcon={<Check />}
      uncheckedIcon={<X />}
    />
  );
}

export default function SwitchesPage() {
  return (
    <main className="min-h-screen bg-background text-on-background">
      <PageHeader title="Switches" category="Inputs" />
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-10 lg:grid-cols-[minmax(0,1fr)_170px]">
        <div className="min-w-0 space-y-20">
          <section
            id="configurations"
            aria-labelledby="configurations-heading"
            className="scroll-mt-8"
          >
            <SectionTitle id="configurations-heading" title="Configurations" />
            <div className="grid gap-px overflow-hidden rounded-2xl border border-outline-variant/50 bg-outline-variant/50 sm:grid-cols-2">
              <div className="flex min-h-56 flex-col justify-between gap-6 bg-surface p-7">
                <span className="text-sm text-on-surface-variant">Without icons</span>
                <div className="flex items-center justify-center gap-8">
                  <Switch aria-label="Wi-Fi off" thumbClassName="left-1" />
                  <Switch aria-label="Wi-Fi on" defaultChecked />
                </div>
              </div>
              <div className="flex min-h-56 flex-col justify-between gap-6 bg-surface p-7">
                <span className="text-sm text-on-surface-variant">Checked icon</span>
                <div className="flex items-center justify-center gap-8">
                  <Switch
                    aria-label="Checked icon off"
                    checkedIcon={<Check />}
                    thumbClassName="left-1"
                  />
                  <Switch aria-label="Checked icon on" checkedIcon={<Check />} defaultChecked />
                </div>
              </div>
              <div className="flex min-h-56 flex-col justify-between gap-6 bg-surface p-7">
                <span className="text-sm text-on-surface-variant">Unchecked icon</span>
                <div className="flex items-center justify-center gap-8">
                  <Switch aria-label="Unchecked icon off" uncheckedIcon={<X />} />
                  <Switch aria-label="Unchecked icon on" uncheckedIcon={<X />} defaultChecked />
                </div>
              </div>
              <div className="flex min-h-56 flex-col justify-between gap-6 bg-surface p-7">
                <span className="text-sm text-on-surface-variant">On/off icons</span>
                <div className="flex items-center justify-center gap-8">
                  <Switch
                    aria-label="On off icons off"
                    checkedIcon={<Check />}
                    uncheckedIcon={<X />}
                  />
                  <Switch
                    aria-label="On off icons on"
                    checkedIcon={<Check />}
                    uncheckedIcon={<X />}
                    defaultChecked
                  />
                </div>
              </div>
            </div>
          </section>

          <section id="anatomy" aria-labelledby="anatomy-heading" className="scroll-mt-8">
            <SectionTitle id="anatomy-heading" title="Anatomy" />
            <div className="rounded-2xl bg-surface-container-low p-8 md:p-12">
              <div className="flex min-h-40 flex-wrap items-center justify-center gap-7">
                <div className="flex flex-col items-center gap-4">
                  <IndexLabel>1</IndexLabel>
                  <div className="h-8 w-13 rounded-full border-2 border-outline bg-surface-container-highest" />
                  <span className="text-sm text-on-surface-variant">Track</span>
                </div>
                <div className="flex flex-col items-center gap-4">
                  <IndexLabel>2</IndexLabel>
                  <Switch aria-label="Switch handle anatomy" defaultChecked />
                  <span className="text-sm text-on-surface-variant">Handle</span>
                </div>
                <div className="flex flex-col items-center gap-4">
                  <IndexLabel>3</IndexLabel>
                  <Switch aria-label="Switch icon anatomy" defaultChecked checkedIcon={<Check />} />
                  <span className="text-sm text-on-surface-variant">Optional icon</span>
                </div>
              </div>
            </div>
          </section>

          <section id="color" aria-labelledby="color-heading" className="scroll-mt-8">
            <SectionTitle id="color-heading" title="Color" />
            <div className="grid overflow-hidden rounded-2xl border border-outline-variant/50 md:grid-cols-2">
              {(["light", "dark"] as const).map((theme) => (
                <div key={theme} className={`${theme} space-y-7 bg-surface p-6 md:p-8`}>
                  <h3 className="text-sm font-medium text-on-surface">
                    {theme === "light" ? "Light" : "Dark"}
                  </h3>
                  <div className="space-y-5">
                    {[
                      ["Wi-Fi", "Network connection", true],
                      ["Bluetooth", "Nearby devices", false],
                      ["Location", "Location access", true],
                    ].map(([label, description, checked]) => (
                      <div
                        key={label as string}
                        className="flex items-center justify-between gap-5 border-b border-outline-variant/40 pb-4 last:border-b-0 last:pb-0"
                      >
                        <div>
                          <p className="text-sm font-medium text-on-surface">{label}</p>
                          <p className="mt-1 text-xs text-on-surface-variant">{description}</p>
                        </div>
                        <Switch
                          aria-label={`${theme} ${label}`}
                          defaultChecked={checked as boolean}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm text-on-surface-variant">
              Switches communicate state through track, handle, and icon color.
            </p>
          </section>

          <section id="states" aria-labelledby="states-heading" className="scroll-mt-8">
            <SectionTitle id="states-heading" title="States" />
            <div className="overflow-x-auto rounded-2xl border border-outline-variant/50">
              <div className="min-w-180">
                {(["light", "dark"] as const).map((theme) => (
                  <div
                    key={theme}
                    className={`${theme} bg-surface p-6 ${theme === "dark" ? "border-t border-outline-variant/50" : ""}`}
                  >
                    <h3 className="mb-5 text-sm font-medium text-on-surface">
                      {theme === "light" ? "Light" : "Dark"}
                    </h3>
                    <div className="space-y-6">
                      <div className="grid grid-cols-[96px_repeat(5,minmax(0,1fr))] gap-x-3">
                        <span />
                        {states.map((state) => (
                          <span key={state} className="text-center text-xs text-on-surface-variant">
                            {state}
                          </span>
                        ))}
                      </div>
                      {([false, true] as const).map((checked) => (
                        <div
                          key={String(checked)}
                          className="grid grid-cols-[96px_repeat(5,minmax(0,1fr))] items-center gap-x-3 gap-y-6"
                        >
                          <span className="text-sm text-on-surface-variant">
                            {checked ? "On" : "Off"}
                          </span>
                          {states.map((state) => (
                            <div key={state} className="flex justify-center py-1">
                              <SwitchStateSample checked={checked} state={state} />
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-4 text-sm text-on-surface-variant">
              Tab to focus a switch. Space toggles its state; changes take effect immediately.
            </p>
          </section>

          <section id="measurements" aria-labelledby="measurements-heading" className="scroll-mt-8">
            <SectionTitle id="measurements-heading" title="Measurements" />
            <div className="overflow-x-auto rounded-2xl border border-outline-variant/50">
              <table className="w-full min-w-100 border-collapse text-left text-sm">
                <thead className="bg-surface-container-low text-xs uppercase text-on-surface-variant">
                  <tr>
                    {["Element", "Measurement", "Value"].map((heading) => (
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
                  {[
                    ["Track", "Width", "52px"],
                    ["Track", "Height", "32px"],
                    ["Handle", "Off size", "16px"],
                    ["Handle", "On size", "24px"],
                    ["Icon", "Size", "16px"],
                    ["Handle", "Travel", "20px"],
                  ].map(([element, measurement, value]) => (
                    <tr
                      key={`${element}-${measurement}`}
                      className="border-t border-outline-variant/40"
                    >
                      <td className="px-5 py-4 text-on-surface">{element}</td>
                      <td className="border-l border-outline-variant/50 px-5 py-4 text-on-surface-variant">
                        {measurement}
                      </td>
                      <td className="border-l border-outline-variant/50 px-5 py-4 font-mono text-xs text-on-surface-variant">
                        {value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-8">
            <p className="mb-2 text-xs text-on-surface-variant">On this page</p>
            <p className="mb-3 text-lg font-medium text-on-surface">Switches</p>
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
