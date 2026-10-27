import { Heart, Pencil, Play, Settings, Star, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { IconButton, ToggleIconButton } from "@/components/ui/IconButton";
import { PageHeader } from "@/pages/ComponentsPage/PageHeader";

const sections = [
  ["variants", "Variants"],
  ["configurations", "Configurations"],
  ["anatomy", "Anatomy"],
  ["color", "Color"],
  ["states", "States"],
  ["shape-morph", "Shape morph"],
  ["measurements", "Measurements"],
  ["baseline-tokens", "Baseline tokens"],
] as const;

const variants = [
  { label: "Filled", value: "filled" as const },
  { label: "Tonal", value: "tonal" as const },
  { label: "Outlined", value: "outlined" as const },
  { label: "Standard", value: "standard" as const },
];

const sizes = [
  {
    label: "Extra small",
    value: "xs" as const,
    height: "32px",
    icon: "20px",
    narrow: "28px",
    standard: "32px",
    wide: "40px",
    round: "16px",
    square: "12px",
  },
  {
    label: "Small",
    value: "sm" as const,
    height: "40px",
    icon: "24px",
    narrow: "32px",
    standard: "40px",
    wide: "52px",
    round: "20px",
    square: "12px",
  },
  {
    label: "Medium",
    value: "md" as const,
    height: "56px",
    icon: "24px",
    narrow: "48px",
    standard: "56px",
    wide: "72px",
    round: "28px",
    square: "16px",
  },
  {
    label: "Large",
    value: "lg" as const,
    height: "96px",
    icon: "32px",
    narrow: "64px",
    standard: "96px",
    wide: "128px",
    round: "48px",
    square: "28px",
  },
  {
    label: "Extra large",
    value: "xl" as const,
    height: "136px",
    icon: "40px",
    narrow: "104px",
    standard: "136px",
    wide: "184px",
    round: "68px",
    square: "28px",
  },
];

const states = ["Enabled", "Disabled", "Hovered", "Focused", "Pressed"] as const;
type IconVariant = (typeof variants)[number]["value"];
type IconState = (typeof states)[number];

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

function IconState({
  variant,
  state,
  toggle = false,
  selected = false,
  shape = "round",
  icon: Icon = Settings,
}: {
  variant: IconVariant;
  state: IconState;
  toggle?: boolean;
  selected?: boolean;
  shape?: "round" | "square";
  icon?: LucideIcon;
}) {
  const className =
    state === "Hovered"
      ? "after:opacity-[0.08]"
      : state === "Focused"
        ? "outline-2 outline-offset-2 outline-secondary"
        : state === "Pressed"
          ? [
              "rounded-(--r-square) after:opacity-10",
              variant === "filled"
                ? "bg-primary text-on-primary"
                : variant === "tonal"
                  ? "bg-secondary text-on-secondary"
                  : variant === "outlined"
                    ? "border-transparent bg-inverse-surface text-inverse-on-surface"
                    : "text-primary",
            ].join(" ")
          : undefined;
  const label = `${variant} icon button ${state.toLowerCase()}`;

  if (toggle) {
    return (
      <ToggleIconButton
        aria-label={label}
        variant={variant}
        shape={shape}
        defaultPressed={selected || state === "Pressed"}
        disabled={state === "Disabled"}
        className={className}
      >
        <Icon />
      </ToggleIconButton>
    );
  }

  return (
    <IconButton
      aria-label={label}
      variant={variant}
      shape={shape}
      disabled={state === "Disabled"}
      className={className}
    >
      <Icon />
    </IconButton>
  );
}

function StateSamples({ variant, toggle = false }: { variant: IconVariant; toggle?: boolean }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-outline-variant/50">
      <div className="min-w-160">
        {(["light", "dark"] as const).map((theme) => (
          <div key={theme} className={`${theme} space-y-4 bg-surface px-4 py-7 sm:px-8 sm:py-9`}>
            {toggle ? (
              <>
                <div className="grid grid-cols-[28px_repeat(5,minmax(0,1fr))] gap-3">
                  <span />
                  {states.map((state, index) => (
                    <span
                      key={state}
                      className="mx-auto grid size-5 place-items-center rounded-full bg-on-surface text-[10px] text-surface"
                    >
                      {index + 1}
                    </span>
                  ))}
                </div>
                {([false, true] as const).map((selected) => (
                  <div
                    key={String(selected)}
                    className="grid grid-cols-[28px_repeat(5,minmax(0,1fr))] items-center gap-3"
                  >
                    <span className="grid size-5 place-items-center rounded-full bg-on-surface text-[10px] text-surface">
                      {selected ? "B" : "A"}
                    </span>
                    {states.map((state) => (
                      <div key={state} className="flex justify-center">
                        <IconState variant={variant} state={state} toggle selected={selected} />
                      </div>
                    ))}
                  </div>
                ))}
              </>
            ) : (
              <div className="grid grid-cols-5 gap-2 sm:gap-4">
                {states.map((state, index) => (
                  <div key={state} className="flex min-w-0 flex-col items-center gap-5">
                    <span className="grid size-5 place-items-center rounded-full bg-on-surface text-[10px] text-surface">
                      {index + 1}
                    </span>
                    <IconState variant={variant} state={state} />
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function IconButtonsPage() {
  return (
    <main className="min-h-screen bg-background text-on-background">
      <PageHeader title="Icon buttons" category="Actions" />
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-10 lg:grid-cols-[minmax(0,1fr)_170px]">
        <div className="min-w-0 space-y-20">
          <section id="variants" aria-labelledby="variants-heading" className="scroll-mt-8">
            <SectionTitle id="variants-heading" title="Variants" />
            <SpecimenSurface>
              <div className="grid gap-10 sm:grid-cols-2">
                <div className="flex flex-col items-center gap-5">
                  <IconButton variant="filled" aria-label="Edit">
                    <Pencil />
                  </IconButton>
                  <IndexLabel>1</IndexLabel>
                  <span className="text-sm text-on-surface-variant">Default icon button</span>
                </div>
                <div className="flex flex-col items-center gap-5">
                  <div className="flex items-center gap-2">
                    <ToggleIconButton variant="filled" aria-label="Favorite off">
                      <Heart />
                    </ToggleIconButton>
                    <ToggleIconButton variant="filled" aria-label="Favorite on" defaultPressed>
                      <Heart />
                    </ToggleIconButton>
                  </div>
                  <IndexLabel>2</IndexLabel>
                  <span className="text-sm text-on-surface-variant">Toggle icon button</span>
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
              <div className="space-y-10">
                <div>
                  <h3 className="mb-5 text-sm font-medium text-on-surface">Five sizes</h3>
                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {sizes.map((size, index) => (
                      <div
                        key={size.value}
                        className="flex min-h-44 flex-col items-center justify-between gap-5"
                      >
                        <IndexLabel>{index + 1}</IndexLabel>
                        <IconButton
                          size={size.value}
                          variant="filled"
                          aria-label={`${size.label} play`}
                        >
                          <Play />
                        </IconButton>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="grid gap-8 border-t border-outline-variant/50 pt-8 md:grid-cols-2">
                  <div>
                    <h3 className="mb-5 text-sm font-medium text-on-surface">Two shapes</h3>
                    <div className="flex min-h-28 items-center justify-center gap-6">
                      <IconButton variant="tonal" aria-label="Round settings" shape="round">
                        <Settings />
                      </IconButton>
                      <IconButton variant="tonal" aria-label="Square settings" shape="square">
                        <Settings />
                      </IconButton>
                    </div>
                  </div>
                  <div className="border-t border-outline-variant/50 pt-7 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                    <h3 className="mb-5 text-sm font-medium text-on-surface">Four color styles</h3>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                      {variants.map((variant) => (
                        <IconButton
                          key={variant.value}
                          variant={variant.value}
                          aria-label={`${variant.label} style`}
                        >
                          <Settings />
                        </IconButton>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="border-t border-outline-variant/50 pt-8">
                  <h3 className="mb-5 text-sm font-medium text-on-surface">Three widths</h3>
                  <div className="grid gap-5 sm:grid-cols-3">
                    {(["narrow", "default", "wide"] as const).map((width, index) => (
                      <div key={width} className="flex flex-col items-center gap-4">
                        <IndexLabel>{index + 1}</IndexLabel>
                        <IconButton
                          variant="filled"
                          width={width}
                          aria-label={`${width} width play`}
                        >
                          <Play />
                        </IconButton>
                        <span className="text-sm capitalize text-on-surface-variant">{width}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </SpecimenSurface>
          </section>

          <section id="anatomy" aria-labelledby="anatomy-heading" className="scroll-mt-8">
            <SectionTitle id="anatomy-heading" title="Anatomy" />
            <SpecimenSurface>
              <div className="flex min-h-40 flex-wrap items-center justify-center gap-12">
                <div className="flex flex-col items-center gap-4">
                  <IndexLabel>1</IndexLabel>
                  <Settings className="size-6 text-on-surface-variant" />
                  <span className="text-sm text-on-surface-variant">Icon</span>
                </div>
                <div className="flex flex-col items-center gap-4">
                  <IndexLabel>2</IndexLabel>
                  <IconButton size="md" variant="filled" aria-label="Icon button anatomy">
                    <Settings />
                  </IconButton>
                  <span className="text-sm text-on-surface-variant">Container</span>
                </div>
              </div>
            </SpecimenSurface>
          </section>

          <section id="color" aria-labelledby="color-heading" className="scroll-mt-8">
            <SectionTitle id="color-heading" title="Color" />
            <div className="grid overflow-hidden rounded-2xl border border-outline-variant/50 md:grid-cols-2">
              {(["light", "dark"] as const).map((theme) => (
                <div key={theme} className={`${theme} space-y-7 bg-surface p-6 md:p-8`}>
                  <h3 className="text-sm font-medium text-on-surface">
                    {theme === "light" ? "Light" : "Dark"}
                  </h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-[minmax(88px,1fr)_repeat(3,minmax(0,1fr))] gap-3 text-center text-xs text-on-surface-variant">
                      <span />
                      <span>Default</span>
                      <span>Unselected</span>
                      <span>Selected</span>
                    </div>
                    {variants.map((variant, index) => (
                      <div
                        key={variant.value}
                        className="grid grid-cols-[minmax(88px,1fr)_repeat(3,minmax(0,1fr))] items-center gap-3"
                      >
                        <span className="flex items-center gap-2 text-xs text-on-surface">
                          <IndexLabel>{String.fromCharCode(65 + index)}</IndexLabel>
                          {variant.label}
                        </span>
                        <div className="flex justify-center">
                          <IconButton
                            variant={variant.value}
                            aria-label={`${variant.label} default`}
                          >
                            <Settings />
                          </IconButton>
                        </div>
                        <div className="flex justify-center">
                          <ToggleIconButton
                            variant={variant.value}
                            aria-label={`${variant.label} unselected`}
                          >
                            <Star />
                          </ToggleIconButton>
                        </div>
                        <div className="flex justify-center">
                          <ToggleIconButton
                            variant={variant.value}
                            aria-label={`${variant.label} selected`}
                            defaultPressed
                          >
                            <Star />
                          </ToggleIconButton>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm text-on-surface-variant">
              A. Filled, B. Tonal, C. Outlined, D. Standard.
            </p>
          </section>

          <section id="states" aria-labelledby="states-heading" className="scroll-mt-8">
            <SectionTitle id="states-heading" title="States" />
            <div className="space-y-12">
              {variants.map((variant) => (
                <article key={variant.value} className="space-y-6">
                  <h3 className="text-xl font-medium text-on-surface">
                    {variant.label} icon button states
                  </h3>
                  <div>
                    <h4 className="mb-4 text-base font-medium text-on-surface">Default</h4>
                    <StateSamples variant={variant.value} />
                  </div>
                  <div>
                    <h4 className="mb-4 text-base font-medium text-on-surface">Toggle</h4>
                    <StateSamples variant={variant.value} toggle />
                    <p className="mt-3 text-sm text-on-surface-variant">
                      A. Unselected, B. Selected
                    </p>
                  </div>
                  <div className="grid gap-2 text-sm text-on-surface-variant sm:grid-cols-2 lg:grid-cols-5">
                    {states.map((state, index) => (
                      <p key={state} className="flex items-center gap-2">
                        <IndexLabel>{index + 1}</IndexLabel>
                        {state}
                      </p>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="shape-morph" aria-labelledby="shape-morph-heading" className="scroll-mt-8">
            <SectionTitle id="shape-morph-heading" title="Shape morph" />
            <div className="space-y-10">
              <div>
                <h3 className="mb-5 text-xl font-medium text-on-surface">Pressed state</h3>
                <p className="mb-6 text-sm text-on-surface-variant">
                  While pressed, icon buttons morph toward a squarer shape.
                </p>
                <SpecimenSurface>
                  <div className="grid gap-8 sm:grid-cols-2">
                    {(["round", "square"] as const).map((shape, index) => (
                      <div key={shape} className="flex flex-col items-center gap-5">
                        <span className="text-sm text-on-surface-variant">
                          {index === 0 ? "A. Round" : "B. Square"}
                        </span>
                        <div className="flex gap-5">
                          <IconButton variant="tonal" shape={shape} aria-label={`${shape} enabled`}>
                            <Pencil />
                          </IconButton>
                          <IconButton
                            variant="tonal"
                            shape={shape}
                            className="after:opacity-[0.08]"
                            aria-label={`${shape} hovered`}
                          >
                            <Pencil />
                          </IconButton>
                          <IconButton
                            variant="tonal"
                            shape={shape}
                            className="rounded-(--r-square) after:opacity-10 bg-secondary text-on-secondary"
                            aria-label={`${shape} pressed`}
                          >
                            <Pencil />
                          </IconButton>
                        </div>
                      </div>
                    ))}
                  </div>
                </SpecimenSurface>
              </div>
              <div>
                <h3 className="mb-5 text-xl font-medium text-on-surface">When selected</h3>
                <p className="mb-6 text-sm text-on-surface-variant">
                  Unselected buttons are round by default; selected buttons morph to square.
                </p>
                <SpecimenSurface>
                  <div className="grid gap-8 sm:grid-cols-2">
                    {(["round", "square"] as const).map((shape, index) => (
                      <div key={shape} className="flex flex-col items-center gap-5">
                        <span className="text-sm text-on-surface-variant">
                          {index === 0 ? "A. Round" : "B. Square"}
                        </span>
                        <div className="flex flex-wrap justify-center gap-4">
                          <ToggleIconButton
                            variant="tonal"
                            shape={shape}
                            aria-label={`${shape} toggle off`}
                          >
                            <Heart />
                          </ToggleIconButton>
                          <ToggleIconButton
                            variant="tonal"
                            shape={shape}
                            aria-label={`${shape} toggle on`}
                            defaultPressed
                          >
                            <Heart />
                          </ToggleIconButton>
                        </div>
                      </div>
                    ))}
                  </div>
                </SpecimenSurface>
              </div>
            </div>
          </section>

          <section id="measurements" aria-labelledby="measurements-heading" className="scroll-mt-8">
            <SectionTitle id="measurements-heading" title="Measurements" />
            <div className="overflow-x-auto rounded-2xl border border-outline-variant/50">
              <table className="w-full min-w-190 border-collapse text-left text-sm">
                <thead className="bg-surface-container-low text-xs uppercase text-on-surface-variant">
                  <tr>
                    {["Size", "Height", "Icon", "Narrow", "Default", "Wide", "Round", "Square"].map(
                      (heading) => (
                        <th
                          key={heading}
                          className="border-l border-outline-variant/50 px-4 py-4 font-medium first:border-l-0"
                        >
                          {heading}
                        </th>
                      ),
                    )}
                  </tr>
                </thead>
                <tbody>
                  {sizes.map((size, index) => (
                    <tr key={size.value} className="border-t border-outline-variant/40">
                      <td className="px-4 py-4 text-on-surface">
                        <span className="mr-3 inline-flex align-middle">
                          <IndexLabel>{index + 1}</IndexLabel>
                        </span>
                        {size.label}
                      </td>
                      {[
                        size.height,
                        size.icon,
                        size.narrow,
                        size.standard,
                        size.wide,
                        size.round,
                        size.square,
                      ].map((value, valueIndex) => (
                        <td
                          key={valueIndex}
                          className="border-l border-outline-variant/50 px-4 py-4 font-mono text-xs text-on-surface-variant"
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

          <section
            id="baseline-tokens"
            aria-labelledby="baseline-tokens-heading"
            className="scroll-mt-8"
          >
            <SectionTitle id="baseline-tokens-heading" title="Baseline tokens" />
            <div className="overflow-x-auto rounded-2xl border border-outline-variant/50">
              <table className="w-full min-w-160 border-collapse text-left text-sm">
                <thead className="bg-surface-container-low text-xs uppercase text-on-surface-variant">
                  <tr>
                    <th className="px-5 py-4 font-medium">Style</th>
                    <th className="border-l border-outline-variant/50 px-5 py-4 font-medium">
                      Default
                    </th>
                    <th className="border-l border-outline-variant/50 px-5 py-4 font-medium">
                      Toggle, unselected
                    </th>
                    <th className="border-l border-outline-variant/50 px-5 py-4 font-medium">
                      Toggle, selected
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    [
                      "Filled",
                      "Primary / On primary",
                      "Surface container / On surface variant",
                      "Primary / On primary",
                    ],
                    [
                      "Tonal",
                      "Secondary container / On secondary container",
                      "Secondary container / On secondary container",
                      "Secondary / On secondary",
                    ],
                    [
                      "Outlined",
                      "Outline variant / On surface variant",
                      "Outline variant / On surface variant",
                      "Inverse surface / Inverse on surface",
                    ],
                    [
                      "Standard",
                      "No container / On surface variant",
                      "No container / On surface variant",
                      "No container / Primary",
                    ],
                  ].map(([style, ...roles]) => (
                    <tr key={style} className="border-t border-outline-variant/40">
                      <td className="px-5 py-4 text-on-surface">{style}</td>
                      {roles.map((role, index) => (
                        <td
                          key={`${style}-${index}`}
                          className="border-l border-outline-variant/50 px-5 py-4 text-on-surface-variant"
                        >
                          {role}
                        </td>
                      ))}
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
            <p className="mb-3 text-lg font-medium text-on-surface">Icon buttons</p>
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
