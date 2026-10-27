import {
  AlarmClock,
  Bluetooth,
  Bold,
  Grid2X2,
  Italic,
  Link,
  List,
  MapPin,
  Pencil,
  Play,
  Share2,
  SkipBack,
  SkipForward,
  Star,
  Underline,
  Wifi,
} from "lucide-react";
import type { ReactNode } from "react";

import { Button, ToggleButton } from "@/components/ui/Button";
import { ButtonGroup, ToggleButtonGroup } from "@/components/ui/ButtonGroup";
import { IconButton, ToggleIconButton } from "@/components/ui/IconButton";
import { PageHeader } from "@/pages/ComponentsPage/PageHeader";

const sections = [
  ["variants", "Variants"],
  ["configurations", "Configurations"],
  ["anatomy", "Anatomy"],
  ["layouts", "Common layouts"],
  ["color", "Color"],
  ["selection", "Selection & activation"],
  ["states", "States"],
  ["measurements", "Measurements"],
  ["density", "Density"],
] as const;

const groupSizes = ["xs", "sm", "md", "lg", "xl"] as const;
const buttonStates = ["Enabled", "Disabled", "Hovered", "Focused", "Pressed"] as const;
type GroupType = "standard" | "connected";
type ButtonState = (typeof buttonStates)[number];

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
      className="rounded-2xl bg-surface-container-low p-6 md:p-10"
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

function IconSet({
  variant = "tonal",
}: {
  variant?: "standard" | "filled" | "tonal" | "outlined";
}) {
  return (
    <>
      <IconButton variant={variant} aria-label="Bluetooth">
        <Bluetooth />
      </IconButton>
      <IconButton variant={variant} aria-label="Alarm">
        <AlarmClock />
      </IconButton>
      <IconButton variant={variant} aria-label="Link">
        <Link />
      </IconButton>
      <IconButton variant={variant} aria-label="Wi-Fi">
        <Wifi />
      </IconButton>
    </>
  );
}

function StateRow({ type, state }: { type: GroupType; state: ButtonState }) {
  const disabled = state === "Disabled";
  const className =
    state === "Hovered"
      ? "after:opacity-[0.08]"
      : state === "Focused"
        ? "outline-2 outline-offset-2 outline-secondary"
        : state === "Pressed"
          ? "after:opacity-10 bg-secondary text-on-secondary rounded-(--r-square)"
          : undefined;

  return (
    <ButtonGroup type={type} size="xs" aria-label={`${type} group ${state} state`}>
      <Button variant="tonal" disabled={disabled} className={className}>
        {state}
      </Button>
      <Button variant="tonal">Label</Button>
      <Button variant="tonal">Label</Button>
    </ButtonGroup>
  );
}

function StateMatrix({ type }: { type: GroupType }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-outline-variant/50">
      <div className="grid min-w-150 gap-px bg-outline-variant/50 md:grid-cols-2">
        {(["light", "dark"] as const).map((theme) => (
          <div key={theme} className={`${theme} space-y-4 bg-surface p-5 md:p-6`}>
            {buttonStates.map((state, index) => (
              <div key={state} className="grid grid-cols-[28px_minmax(0,1fr)] items-center gap-3">
                <IndexLabel>{index + 1}</IndexLabel>
                <div className="flex justify-center overflow-hidden">
                  <StateRow type={type} state={state} />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ButtonGroupPage() {
  return (
    <main className="min-h-screen bg-background text-on-background">
      <PageHeader title="Button groups" category="Actions" />

      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-10 lg:grid-cols-[minmax(0,1fr)_170px]">
        <div className="min-w-0 space-y-20">
          <section id="variants" aria-labelledby="variants-heading" className="scroll-mt-8">
            <SectionTitle id="variants-heading" title="Variants" />
            <SpecimenSurface>
              <div className="grid gap-10 md:grid-cols-2">
                <div className="flex flex-col items-center gap-8">
                  <div className="flex flex-wrap justify-center gap-3">
                    <IconSet variant="filled" />
                  </div>
                  <ButtonGroup aria-label="Standard label actions">
                    <Button variant="tonal">Label</Button>
                    <Button variant="filled">
                      <Pencil /> Label
                    </Button>
                    <Button variant="tonal">Label</Button>
                  </ButtonGroup>
                  <ToggleButtonGroup type="standard" aria-label="Standard options">
                    <ToggleIconButton variant="tonal" aria-label="Select star" value="star">
                      <Star />
                    </ToggleIconButton>
                    <ToggleIconButton variant="tonal" aria-label="Select link" value="link">
                      <Link />
                    </ToggleIconButton>
                    <ToggleIconButton variant="tonal" aria-label="Select wifi" value="wifi">
                      <Wifi />
                    </ToggleIconButton>
                  </ToggleButtonGroup>
                  <span className="text-sm text-on-surface-variant">1. Standard button group</span>
                </div>
                <div className="flex flex-col items-center gap-8">
                  <ToggleButtonGroup
                    type="connected"
                    aria-label="Connected filters"
                    defaultValue={["star"]}
                  >
                    <ToggleButton variant="tonal" value="star">
                      <Star />
                    </ToggleButton>
                    <ToggleButton variant="tonal" value="link">
                      <Link />
                    </ToggleButton>
                    <ToggleButton variant="tonal" value="wifi">
                      <Wifi />
                    </ToggleButton>
                  </ToggleButtonGroup>
                  <ButtonGroup type="connected" aria-label="Connected label actions">
                    <Button variant="tonal">
                      <Star /> Label
                    </Button>
                    <Button variant="filled">
                      <Star /> Label
                    </Button>
                    <Button variant="tonal">
                      <Star /> Label
                    </Button>
                  </ButtonGroup>
                  <ButtonGroup type="connected" aria-label="Connected text actions">
                    <Button variant="tonal">Label</Button>
                    <Button variant="filled">Label</Button>
                    <Button variant="tonal">Label</Button>
                  </ButtonGroup>
                  <span className="text-sm text-on-surface-variant">2. Connected button group</span>
                </div>
              </div>
            </SpecimenSurface>
          </section>

          <section
            id="configurations"
            aria-labelledby="configurations-heading"
            className="scroll-mt-8"
          >
            <SectionTitle id="configurations-heading" title="Configurations" />
            <SpecimenSurface>
              <p className="mb-6 text-sm text-on-surface-variant">
                Both group types inherit button size and shape.
              </p>
              <div className="space-y-8">
                {groupSizes.map((size, index) => (
                  <div
                    key={size}
                    className="grid gap-5 border-b border-outline-variant/40 pb-8 last:border-b-0 last:pb-0 sm:grid-cols-[36px_minmax(0,1fr)] sm:items-center"
                  >
                    <IndexLabel>{index + 1}</IndexLabel>
                    <div
                      className={`grid min-w-0 gap-6 ${size === "xl" ? "" : size === "lg" ? "2xl:grid-cols-2" : "lg:grid-cols-2"}`}
                    >
                      <div className="min-w-0 space-y-3">
                        <p className="text-xs text-on-surface-variant">Standard · {size}</p>
                        <div className="overflow-x-auto py-1">
                          <ButtonGroup size={size} aria-label={`Standard ${size} icon group`}>
                            <IconButton variant="tonal" aria-label="Bluetooth">
                              <Bluetooth />
                            </IconButton>
                            <IconButton variant="tonal" aria-label="Alarm">
                              <AlarmClock />
                            </IconButton>
                            <IconButton variant="tonal" aria-label="Link">
                              <Link />
                            </IconButton>
                          </ButtonGroup>
                        </div>
                      </div>
                      <div className="min-w-0 space-y-3">
                        <p className="text-xs text-on-surface-variant">Connected · {size}</p>
                        <div className="overflow-x-auto py-1">
                          <ButtonGroup
                            type="connected"
                            size={size}
                            aria-label={`Connected ${size} group`}
                          >
                            <Button variant="tonal">One</Button>
                            <Button variant="tonal">Two</Button>
                            <Button variant="tonal">Three</Button>
                          </ButtonGroup>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-10 grid gap-8 border-t border-outline-variant/50 pt-8 md:grid-cols-2">
                <div className="space-y-5">
                  <h3 className="text-base font-medium text-on-surface">Single-select</h3>
                  <ToggleButtonGroup
                    type="connected"
                    aria-label="Single select view"
                    defaultValue={["week"]}
                  >
                    <ToggleButton variant="tonal" value="day">
                      Day
                    </ToggleButton>
                    <ToggleButton variant="tonal" value="week">
                      Week
                    </ToggleButton>
                    <ToggleButton variant="tonal" value="month">
                      Month
                    </ToggleButton>
                  </ToggleButtonGroup>
                </div>
                <div className="space-y-5 border-t border-outline-variant/50 pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                  <h3 className="text-base font-medium text-on-surface">Multi-select</h3>
                  <ToggleButtonGroup
                    type="connected"
                    multiple
                    aria-label="Multiple layout options"
                    defaultValue={["grid"]}
                  >
                    <ToggleButton variant="tonal" value="grid">
                      <Grid2X2 /> Grid
                    </ToggleButton>
                    <ToggleButton variant="tonal" value="list">
                      <List /> List
                    </ToggleButton>
                  </ToggleButtonGroup>
                </div>
              </div>
            </SpecimenSurface>
          </section>

          <section id="anatomy" aria-labelledby="anatomy-heading" className="scroll-mt-8">
            <SectionTitle id="anatomy-heading" title="Anatomy" />
            <SpecimenSurface>
              <div className="flex min-h-36 flex-wrap items-center justify-center gap-8">
                <IndexLabel>1</IndexLabel>
                <ButtonGroup aria-label="Button group anatomy example">
                  <Button variant="tonal">Button</Button>
                  <Button variant="filled">Button</Button>
                  <Button variant="tonal">Button</Button>
                </ButtonGroup>
              </div>
              <p className="mt-2 text-center text-sm text-on-surface-variant">
                The group is an invisible layout container. It spaces its child buttons and
                coordinates their shape and interaction.
              </p>
            </SpecimenSurface>
          </section>

          <section id="layouts" aria-labelledby="layouts-heading" className="scroll-mt-8">
            <SectionTitle id="layouts-heading" title="Common layouts" />
            <p className="mb-6 text-sm text-on-surface-variant">
              Combine labels and icons to match the action and available space.
            </p>
            <SpecimenSurface>
              <div className="grid gap-10 md:grid-cols-2">
                <div className="flex flex-col items-center gap-6">
                  <ButtonGroup aria-label="Navigation actions">
                    <Button variant="tonal">
                      <MapPin /> Start
                    </Button>
                    <Button variant="tonal">
                      <MapPin /> Directions
                    </Button>
                    <Button variant="tonal">
                      <Share2 /> Share
                    </Button>
                  </ButtonGroup>
                  <ButtonGroup aria-label="Playback controls">
                    <IconButton variant="filled" aria-label="Previous track">
                      <SkipBack />
                    </IconButton>
                    <Button variant="filled">
                      <Play /> Play
                    </Button>
                    <IconButton variant="filled" aria-label="Next track">
                      <SkipForward />
                    </IconButton>
                  </ButtonGroup>
                </div>
                <div className="flex flex-col items-center gap-8">
                  <ButtonGroup type="connected" aria-label="Connected wireless actions">
                    <IconButton variant="tonal" aria-label="Bluetooth">
                      <Bluetooth />
                    </IconButton>
                    <IconButton variant="tonal" aria-label="Alarm">
                      <AlarmClock />
                    </IconButton>
                    <IconButton variant="tonal" aria-label="Link">
                      <Link />
                    </IconButton>
                    <IconButton variant="tonal" aria-label="Wi-Fi">
                      <Wifi />
                    </IconButton>
                  </ButtonGroup>
                  <ButtonGroup type="connected" size="lg" aria-label="Large connected actions">
                    <IconButton variant="tonal" aria-label="Alarm">
                      <AlarmClock />
                    </IconButton>
                    <IconButton variant="tonal" aria-label="Link">
                      <Link />
                    </IconButton>
                    <IconButton variant="tonal" aria-label="Wi-Fi">
                      <Wifi />
                    </IconButton>
                  </ButtonGroup>
                </div>
              </div>
            </SpecimenSurface>
          </section>

          <section id="color" aria-labelledby="color-heading" className="scroll-mt-8">
            <SectionTitle id="color-heading" title="Color" />
            <p className="mb-6 max-w-2xl text-sm text-on-surface-variant">
              Groups do not define their own color. Their child buttons use the regular filled,
              tonal, or outlined styles. Text and standard icon buttons have no container treatment.
            </p>
            <div className="grid overflow-hidden rounded-2xl border border-outline-variant/50 md:grid-cols-2">
              {(["light", "dark"] as const).map((theme) => (
                <div key={theme} className={`${theme} space-y-8 bg-surface p-6 md:p-8`}>
                  <h3 className="text-sm font-medium text-on-surface">
                    {theme === "light" ? "Light" : "Dark"}
                  </h3>
                  <div className="space-y-7">
                    {(
                      [
                        ["Filled", "filled"],
                        ["Tonal", "tonal"],
                        ["Outlined", "outlined"],
                      ] as const
                    ).map(([label, variant]) => (
                      <div
                        key={variant}
                        className="flex flex-wrap items-center justify-between gap-4"
                      >
                        <span className="w-20 text-xs text-on-surface-variant">{label}</span>
                        <ButtonGroup type="connected" aria-label={`${label} group`}>
                          <Button variant={variant}>One</Button>
                          <Button variant={variant}>Two</Button>
                          <Button variant={variant}>Three</Button>
                        </ButtonGroup>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="selection" aria-labelledby="selection-heading" className="scroll-mt-8">
            <SectionTitle id="selection-heading" title="Selection & activation" />
            <div className="grid gap-8 md:grid-cols-2">
              <div className="space-y-5">
                <h3 className="text-base font-medium text-on-surface">Standard groups</h3>
                <p className="text-sm text-on-surface-variant">
                  Group related actions. Activating one does not select it or change neighboring
                  buttons.
                </p>
                <ButtonGroup aria-label="Formatting actions">
                  <Button variant="tonal">
                    <Bold /> Bold
                  </Button>
                  <Button variant="tonal">
                    <Italic /> Italic
                  </Button>
                  <Button variant="tonal">
                    <Underline /> Underline
                  </Button>
                </ButtonGroup>
              </div>
              <div className="space-y-5 border-t border-outline-variant/50 pt-7 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                <h3 className="text-base font-medium text-on-surface">Toggle groups</h3>
                <p className="text-sm text-on-surface-variant">
                  Use a single-select group for one choice, or enable multiple selection for
                  independent options.
                </p>
                <ToggleButtonGroup
                  type="connected"
                  aria-label="Text alignment"
                  defaultValue={["left"]}
                >
                  <ToggleButton variant="tonal" value="left">
                    Left
                  </ToggleButton>
                  <ToggleButton variant="tonal" value="center">
                    Center
                  </ToggleButton>
                  <ToggleButton variant="tonal" value="right">
                    Right
                  </ToggleButton>
                </ToggleButtonGroup>
              </div>
            </div>
          </section>

          <section id="states" aria-labelledby="states-heading" className="scroll-mt-8">
            <SectionTitle id="states-heading" title="States" />
            <div className="space-y-12">
              <div className="space-y-5">
                <h3 className="text-xl font-medium text-on-surface">Standard button group</h3>
                <StateMatrix type="standard" />
              </div>
              <div className="space-y-5">
                <h3 className="text-xl font-medium text-on-surface">Connected button group</h3>
                <StateMatrix type="connected" />
              </div>
            </div>
            <div className="mt-4 grid gap-2 text-sm text-on-surface-variant sm:grid-cols-2 lg:grid-cols-5">
              {buttonStates.map((state, index) => (
                <p key={state} className="flex items-center gap-2">
                  <IndexLabel>{index + 1}</IndexLabel>
                  {state}
                </p>
              ))}
            </div>
          </section>

          <section id="measurements" aria-labelledby="measurements-heading" className="scroll-mt-8">
            <SectionTitle id="measurements-heading" title="Measurements" />
            <div className="overflow-x-auto rounded-2xl border border-outline-variant/50">
              <table className="w-full min-w-160 border-collapse text-left text-sm">
                <thead className="bg-surface-container-low text-xs uppercase text-on-surface-variant">
                  <tr>
                    <th className="px-5 py-4 font-medium">Size</th>
                    <th className="border-l border-outline-variant/50 px-5 py-4 font-medium">
                      Standard spacing
                    </th>
                    <th className="border-l border-outline-variant/50 px-5 py-4 font-medium">
                      Connected spacing
                    </th>
                    <th className="border-l border-outline-variant/50 px-5 py-4 font-medium">
                      Inner corner
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {groupSizes.map((size, index) => (
                    <tr key={size} className="border-t border-outline-variant/40">
                      <td className="flex items-center gap-3 px-5 py-4 text-on-surface">
                        <IndexLabel>{index + 1}</IndexLabel>
                        {size.toUpperCase()}
                      </td>
                      <td className="border-l border-outline-variant/50 px-5 py-4 font-mono text-xs text-on-surface-variant">
                        {["18px", "12px", "8px", "8px", "8px"][index]}
                      </td>
                      <td className="border-l border-outline-variant/50 px-5 py-4 font-mono text-xs text-on-surface-variant">
                        2px
                      </td>
                      <td className="border-l border-outline-variant/50 px-5 py-4 font-mono text-xs text-on-surface-variant">
                        {["8px", "8px", "8px", "16px", "20px"][index]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-on-surface-variant">
              Standard groups preserve each button shape. Connected groups use a 2px gap and
              size-dependent inner corners.
            </p>
          </section>

          <section id="density" aria-labelledby="density-heading" className="scroll-mt-8">
            <SectionTitle id="density-heading" title="Density" />
            <p className="mb-6 max-w-2xl text-sm text-on-surface-variant">
              Group height follows its child buttons. Compare the expressive size presets to choose
              a denser arrangement without changing the grouping behavior.
            </p>
            <SpecimenSurface>
              <div className="grid gap-7 sm:grid-cols-2">
                {(
                  [
                    ["XS", "xs"],
                    ["S", "sm"],
                    ["M", "md"],
                    ["L", "lg"],
                  ] as const
                ).map(([label, size], index) => (
                  <div key={size} className="flex items-center gap-5">
                    <IndexLabel>{index + 1}</IndexLabel>
                    <ButtonGroup
                      type="connected"
                      size={size}
                      aria-label={`${label} density sample`}
                    >
                      <Button variant="tonal">One</Button>
                      <Button variant="tonal">Two</Button>
                      <Button variant="tonal">Three</Button>
                    </ButtonGroup>
                  </div>
                ))}
              </div>
            </SpecimenSurface>
          </section>
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-8">
            <p className="mb-2 text-xs text-on-surface-variant">On this page</p>
            <p className="mb-3 text-lg font-medium text-on-surface">Button groups</p>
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
