import { Heart, Shapes } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/Button";
import {
  Card,
  CardActions,
  CardContent,
  CardHeader,
  CardMedia,
  CardSubhead,
  CardTitle,
} from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/pages/ComponentsPage/PageHeader";

const sections = [
  ["tokens", "Tokens & specs"],
  ["elevated", "Elevated card"],
  ["filled", "Filled card"],
  ["outlined", "Outlined card"],
  ["measurements", "Measurements"],
] as const;

type CardVariantName = "elevated" | "filled" | "outlined";

const variants: {
  value: CardVariantName;
  label: string;
  // Button style that goes with the card, as in the M3 examples
  action: "filled" | "outlined" | "tonal";
  roles: string[];
}[] = [
  { value: "elevated", label: "Elevated card", action: "filled", roles: ["Surface container low"] },
  {
    value: "filled",
    label: "Filled card",
    action: "outlined",
    roles: ["Surface container highest"],
  },
  {
    value: "outlined",
    label: "Outlined card",
    action: "tonal",
    roles: ["Surface", "Outline variant"],
  },
];

const states = ["Hovered", "Focused", "Pressed", "Dragged", "Disabled"] as const;
type CardState = (typeof states)[number];

const specs = [
  ["Container", "Color", "Surface container low", "Surface container highest", "Surface"],
  ["Container", "Elevation", "1dp", "0dp", "0dp"],
  ["Container", "Shape", "12dp", "12dp", "12dp"],
  ["Outline", "Color", "--", "--", "Outline variant"],
  ["Outline", "Width", "--", "--", "1dp"],
  ["Hovered", "Elevation", "2dp", "1dp", "1dp"],
  ["Focused", "Elevation", "1dp", "0dp", "0dp"],
  ["Pressed", "Elevation", "1dp", "0dp", "0dp"],
  ["Dragged", "Elevation", "4dp", "3dp", "3dp"],
  [
    "State layer",
    "Hover, focus, press, drag",
    "8%, 10%, 10%, 16%",
    "8%, 10%, 10%, 16%",
    "8%, 10%, 10%, 16%",
  ],
  ["Disabled", "Container", "Surface, 38%", "Surface variant, 38%", "Outline, 12%"],
  ["Disabled", "Content", "38%", "38%", "38%"],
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

function SpecimenSurface({ children }: { children: ReactNode }) {
  return (
    <div
      className="rounded-2xl bg-surface-container-lowest p-6 md:p-10"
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

// The card used in the anatomy specimens
function SongCard({
  variant,
  action,
}: {
  variant: CardVariantName;
  action: "filled" | "outlined" | "tonal";
}) {
  return (
    <Card variant={variant} className="w-72">
      <CardTitle>
        Play
        <br />
        relaxing songs
      </CardTitle>
      <CardSubhead>From your recent favorites</CardSubhead>
      <CardActions>
        <Button variant={action} size="xs">
          Get started
        </Button>
      </CardActions>
    </Card>
  );
}

// The card used in the color specimens
function ProfileCard({ variant }: { variant: CardVariantName }) {
  return (
    <Card variant={variant} className="w-full max-w-xs">
      <CardHeader>
        <span className="grid size-10 place-items-center rounded-full bg-primary-container text-on-primary-container">
          A
        </span>
        <Heart className="size-5 text-on-surface-variant" aria-hidden="true" />
      </CardHeader>
      <CardTitle>Title</CardTitle>
      <CardSubhead>Subhead</CardSubhead>
      <CardContent>
        Material is a design system, backed by open source code, that helps teams build high-quality
        digital experiences.
      </CardContent>
    </Card>
  );
}

function StateCard({ variant, state }: { variant: CardVariantName; state: CardState }) {
  // Hover, focus and press are forced with classes so they show without interaction
  const forced =
    state === "Hovered"
      ? cn("after:opacity-[0.08]", variant === "elevated" ? "shadow-md" : "shadow-sm")
      : state === "Focused"
        ? "outline-3 outline-offset-2 outline-secondary after:opacity-10"
        : state === "Pressed"
          ? "after:opacity-10"
          : undefined;

  return (
    <Card
      variant={variant}
      interactive
      dragged={state === "Dragged"}
      disabled={state === "Disabled"}
      className={cn("h-24 w-36 justify-end", forced)}
    >
      <span className="p-3 text-xs font-medium">{state}</span>
    </Card>
  );
}

function VariantSection({ info }: { info: (typeof variants)[number] }) {
  const { value, label, action, roles } = info;

  return (
    <section id={value} aria-labelledby={`${value}-heading`} className="scroll-mt-8">
      <SectionTitle id={`${value}-heading`} title={label} />

      <div className="space-y-14">
        <div>
          <SpecimenSurface>
            <div className="flex min-h-56 items-center justify-center gap-4">
              <SongCard variant={value} action={action} />
              <IndexLabel>1</IndexLabel>
            </div>
          </SpecimenSurface>
          <div className="mt-4 space-y-2 text-sm text-on-surface-variant">
            <p className="flex items-center gap-3">
              <IndexLabel>1</IndexLabel>Container
            </p>
            {value === "outlined" && (
              <p className="flex items-center gap-3">
                <IndexLabel>2</IndexLabel>Outline
              </p>
            )}
          </div>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-medium text-on-surface">{label} color</h3>
          <p className="mb-6 max-w-2xl text-sm text-on-surface-variant">
            Colors come from design tokens, so each role changes with the theme and contrast level.
          </p>
          <div className="grid overflow-hidden rounded-2xl border border-outline-variant/50 md:grid-cols-2">
            {(["light", "dark"] as const).map((theme) => (
              <div key={theme} className={`${theme} flex justify-center bg-surface p-6 md:p-8`}>
                <ProfileCard variant={value} />
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-2 text-sm text-on-surface-variant">
            <p>{label} color roles used for light and dark themes:</p>
            {roles.map((role, index) => (
              <p key={role} className="flex items-center gap-3">
                <IndexLabel>{index + 1}</IndexLabel>
                {role}
              </p>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-medium text-on-surface">{label} states</h3>
          <p className="mb-6 max-w-2xl text-sm text-on-surface-variant">
            States show the status of a card. Hover or tab to these cards to see the real thing.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-outline-variant/50">
            <div className="min-w-180">
              {(["light", "dark"] as const).map((theme) => (
                <div
                  key={theme}
                  className={`${theme} bg-surface px-6 py-8 ${theme === "dark" ? "border-t border-outline-variant/50" : ""}`}
                >
                  <div className="grid grid-cols-5 gap-4">
                    {states.map((state, index) => (
                      <div key={state} className="flex flex-col items-center gap-5">
                        <IndexLabel>{index + 1}</IndexLabel>
                        <StateCard variant={value} state={state} />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-4 space-y-2 text-sm text-on-surface-variant">
            <p>{label} states:</p>
            {states.map((state, index) => (
              <p key={state} className="flex items-center gap-3">
                <IndexLabel>{index + 1}</IndexLabel>
                {state}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function CardsPage() {
  return (
    <main className="min-h-screen bg-background text-on-background">
      <PageHeader title="Cards" category="Containment" />
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-10 lg:grid-cols-[minmax(0,1fr)_170px]">
        <div className="min-w-0 space-y-20">
          <section id="tokens" aria-labelledby="tokens-heading" className="scroll-mt-8">
            <SectionTitle id="tokens-heading" title="Tokens & specs" />
            <div className="overflow-x-auto rounded-2xl border border-outline-variant/60">
              <table className="w-full min-w-180 border-collapse text-left text-sm">
                <thead className="bg-surface-container-low text-xs uppercase text-on-surface-variant">
                  <tr>
                    {["Element", "Attribute", "Elevated", "Filled", "Outlined"].map((heading) => (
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
                  {specs.map(([element, attribute, ...values]) => (
                    <tr
                      key={`${element}-${attribute}`}
                      className="border-t border-outline-variant/40"
                    >
                      <td className="px-5 py-4 text-on-surface">{element}</td>
                      <td className="border-l border-outline-variant/50 px-5 py-4 text-on-surface-variant">
                        {attribute}
                      </td>
                      {values.map((value, index) => (
                        <td
                          key={`${attribute}-${index}`}
                          className="border-l border-outline-variant/50 px-5 py-4 font-mono text-xs text-on-surface"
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

          {variants.map((info) => (
            <VariantSection key={info.value} info={info} />
          ))}

          <section id="measurements" aria-labelledby="measurements-heading" className="scroll-mt-8">
            <SectionTitle id="measurements-heading" title="Measurements" />
            <SpecimenSurface>
              <div className="flex justify-center overflow-x-auto py-2">
                <div className="flex gap-2">
                  <Card variant="outlined" className="w-44">
                    <CardMedia className="h-28 aspect-auto">
                      <Shapes aria-hidden="true" />
                    </CardMedia>
                    <CardActions>
                      <Button variant="tonal" size="xs">
                        Action
                      </Button>
                    </CardActions>
                  </Card>
                  <Card variant="outlined" className="w-44">
                    <CardTitle className="text-base leading-6">Title</CardTitle>
                    <CardSubhead>Subhead</CardSubhead>
                    <CardContent>
                      Material is a design system, backed by open source code, that helps teams
                      build high-quality digital experiences.
                    </CardContent>
                  </Card>
                </div>
              </div>
            </SpecimenSurface>
            <p className="mt-3 text-sm text-on-surface-variant">
              Card padding and size measurements
            </p>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-outline-variant/50">
              <table className="w-full min-w-100 border-collapse text-left text-sm">
                <thead className="bg-surface-container-low text-xs uppercase text-on-surface-variant">
                  <tr>
                    {["Attribute", "Value"].map((heading) => (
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
                    ["Shape", "12dp corner radius"],
                    ["Left/right padding", "16dp"],
                    ["Padding between cards", "8dp max"],
                    ["Label text alignment", "Start-aligned"],
                  ].map(([attribute, value]) => (
                    <tr key={attribute} className="border-t border-outline-variant/40">
                      <td className="px-5 py-4 text-on-surface">{attribute}</td>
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
            <p className="mb-3 text-lg font-medium text-on-surface">Cards</p>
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
