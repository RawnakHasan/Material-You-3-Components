import { CircleX, Search } from "lucide-react";
import type { ReactNode } from "react";

import { TextArea, TextField } from "@/components/ui/TextField";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/pages/ComponentsPage/PageHeader";

const sections = [
  ["tokens", "Tokens & specs"],
  ["filled", "Filled text field"],
  ["outlined", "Outlined text field"],
] as const;

type FieldVariant = "filled" | "outlined";
type DemoState = "enabled" | "focused" | "hovered" | "disabled";

const specs = [
  ["Container", "Color", "Surface container highest", "Transparent"],
  ["Container", "Shape", "4dp, top corners", "4dp"],
  ["Container", "Height", "56dp", "56dp"],
  ["Container", "Disabled color", "On surface, 4%", "--"],
  ["Indicator / outline", "Enabled", "On surface variant, 1dp", "Outline, 1dp"],
  ["Indicator / outline", "Hovered", "On surface, 1dp", "On surface, 1dp"],
  ["Indicator / outline", "Focused", "Primary, 3dp", "Primary, 3dp"],
  ["Indicator / outline", "Disabled", "On surface, 38%", "On surface, 12%"],
  ["Label", "Enabled, populated", "On surface variant", "On surface variant"],
  ["Label", "Focused", "Primary", "Primary"],
  ["Input text", "Color", "On surface", "On surface"],
  ["Supporting text", "Color", "On surface variant", "On surface variant"],
  ["Icons", "Color", "On surface variant", "On surface variant"],
  ["State layer", "Hovered", "On surface, 8%", "--"],
  ["Error", "Indicator / outline, label, icon, supporting text", "Error", "Error"],
  ["Error", "Hovered", "On error container", "On error container"],
  ["Disabled", "Content", "On surface, 38%", "On surface, 38%"],
];

const filledMeasurements = [
  ["Default container height", "56dp"],
  ["Label alignment (unpopulated)", "Vertically centered"],
  ["Top/bottom padding", "8dp"],
  ["Left/right padding without icons", "16dp"],
  ["Left/right padding with icons", "12dp"],
  ["Icon alignment", "Vertically centered"],
  ["Padding between icons and text", "16dp"],
  ["Supporting text and character counter top padding", "4dp"],
  ["Padding between supporting text and character counter", "16dp"],
  ["Target size", "56dp"],
];

const outlinedMeasurements = [
  ["Container height", "56dp"],
  ["Left/right padding without icons", "16dp"],
  ["Left/right padding with icons", "12dp"],
  ["Padding between icons and text", "16dp"],
  ["Icon alignment", "Vertically centered"],
  ["Supporting text and character counter top padding", "4dp"],
  ["Padding between supporting text and character counter", "16dp"],
  ["Label alignment", "Vertically centered"],
  ["Left/right padding populated label text", "4dp"],
  ["Target size", "56dp"],
];

const anatomy: Record<FieldVariant, string[]> = {
  filled: [
    "Container",
    "Leading icon (optional)",
    "Label text in empty field",
    "Label text in populated field",
    "Trailing icon (optional)",
    "Focused active indicator",
    "Caret",
    "Input text",
    "Supporting text (optional)",
    "Enabled active indicator",
  ],
  outlined: [
    "Enabled container outline",
    "Leading icon (optional)",
    "Label text in empty field",
    "Label text in populated field",
    "Trailing icon (optional)",
    "Focused container outline",
    "Caret",
    "Input text",
    "Supporting text (optional)",
  ],
};

const colorRoles: Record<FieldVariant, string[]> = {
  filled: [
    "Surface container highest",
    "On surface variant",
    "On surface variant",
    "Primary",
    "On surface variant",
    "Primary",
    "Primary",
    "On surface",
    "On surface variant",
    "On surface variant",
  ],
  outlined: [
    "Outline",
    "On surface variant",
    "On surface variant",
    "Primary",
    "On surface variant",
    "Primary",
    "Primary",
    "On surface",
    "On surface variant",
  ],
};

// The demo fields are real, so hover and focus are forced with classes to show them without interaction.
// Class names are written out in full so Tailwind can find them.
const forcedStates: Record<
  FieldVariant,
  Record<"focused" | "hovered", { normal: string; error: string }>
> = {
  filled: {
    focused: {
      normal:
        "[--f:1] [--tf-line:var(--md-sys-color-primary)] [--tf-label:var(--md-sys-color-primary)] [&_[data-slot=text-field-container]]:[--bw:3px]",
      error: "[--f:1] [&_[data-slot=text-field-container]]:[--bw:3px]",
    },
    hovered: {
      normal:
        "[--tf-line:var(--md-sys-color-on-surface)] [&_[data-slot=text-field-container]]:before:opacity-[0.08]",
      error:
        "data-invalid:[--tf-line:var(--md-sys-color-on-error-container)] data-invalid:[--tf-label:var(--md-sys-color-on-error-container)] data-invalid:[--tf-trail:var(--md-sys-color-on-error-container)] [&_[data-slot=text-field-container]]:before:opacity-[0.08]",
    },
  },
  outlined: {
    focused: {
      normal:
        "[--f:1] [--tf-line:var(--md-sys-color-primary)] [--tf-label:var(--md-sys-color-primary)] [&_[data-slot=text-field-container]]:after:border-[3px]",
      error: "[--f:1] [&_[data-slot=text-field-container]]:after:border-[3px]",
    },
    hovered: {
      normal: "[--tf-line:var(--md-sys-color-on-surface)]",
      error:
        "data-invalid:[--tf-line:var(--md-sys-color-on-error-container)] data-invalid:[--tf-label:var(--md-sys-color-on-error-container)] data-invalid:[--tf-trail:var(--md-sys-color-on-error-container)]",
    },
  },
};

const normalStates: [string, DemoState, boolean][] = [
  ["Enabled (empty)", "enabled", false],
  ["Focused (empty)", "focused", false],
  ["Hovered (empty)", "hovered", false],
  ["Disabled (empty)", "disabled", false],
  ["Enabled (populated)", "enabled", true],
  ["Focused (populated)", "focused", true],
  ["Hovered (populated)", "hovered", true],
  ["Disabled (populated)", "disabled", true],
];

const errorStates: [string, DemoState, boolean][] = [
  ["Enabled (empty)", "enabled", false],
  ["Focused (empty)", "focused", false],
  ["Hovered (empty)", "hovered", false],
  ["Enabled (populated)", "enabled", true],
  ["Focused (populated)", "focused", true],
  ["Hovered (populated)", "hovered", true],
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

function Legend({ title, items }: { title?: string; items: string[] }) {
  return (
    <div className="mt-4 space-y-2 text-sm text-on-surface-variant">
      {title && <p>{title}</p>}
      {items.map((text, index) => (
        <p key={`${text}-${index}`} className="flex items-center gap-3">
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

function DemoField({
  variant,
  state,
  populated,
  error = false,
}: {
  variant: FieldVariant;
  state: DemoState;
  populated: boolean;
  error?: boolean;
}) {
  const forced =
    state === "focused" || state === "hovered"
      ? forcedStates[variant][state][error ? "error" : "normal"]
      : undefined;

  return (
    <TextField
      variant={variant}
      label="Label text"
      supportingText="Supporting text"
      leadingIcon={<Search />}
      trailingIcon={<CircleX />}
      defaultValue={populated ? "Input text" : undefined}
      disabled={state === "disabled"}
      error={error}
      className={forced}
    />
  );
}

function StateGrid({ variant, error }: { variant: FieldVariant; error: boolean }) {
  const states = error ? errorStates : normalStates;

  return (
    <div className="overflow-x-auto rounded-2xl border border-outline-variant/50">
      <div className="min-w-180">
        {(["light", "dark"] as const).map((theme) => (
          <div
            key={theme}
            className={cn(
              theme,
              "grid gap-px bg-outline-variant/50",
              error ? "grid-cols-3" : "grid-cols-4",
              theme === "dark" && "border-t border-outline-variant/50",
            )}
          >
            {states.map(([label, state, populated], index) => (
              <div key={label} className="flex flex-col items-center gap-6 bg-surface px-5 py-8">
                <IndexLabel>{index + 1}</IndexLabel>
                <div className="w-full max-w-60">
                  <DemoField variant={variant} state={state} populated={populated} error={error} />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="grid gap-2 border-t border-outline-variant/50 p-5 text-sm text-on-surface-variant sm:grid-cols-2">
        {states.map(([label], index) => (
          <p key={label} className="flex items-center gap-3">
            <IndexLabel>{index + 1}</IndexLabel>
            {label}
          </p>
        ))}
      </div>
    </div>
  );
}

function Configurations({ variant }: { variant: FieldVariant }) {
  const rows: { label: string; render: (populated: boolean) => ReactNode }[] = [
    {
      label: "Supporting text",
      render: (p) => (
        <TextField
          variant={variant}
          label="Label"
          supportingText="Supporting text"
          defaultValue={p ? "Input" : undefined}
        />
      ),
    },
    {
      label: "Trailing icon",
      render: (p) => (
        <TextField
          variant={variant}
          label="Label"
          trailingIcon={<CircleX />}
          defaultValue={p ? "Input" : undefined}
        />
      ),
    },
    {
      label: "Leading icon",
      render: (p) => (
        <TextField
          variant={variant}
          label="Label"
          leadingIcon={<Search />}
          defaultValue={p ? "Input" : undefined}
        />
      ),
    },
    {
      label: "Leading and trailing icons",
      render: (p) => (
        <TextField
          variant={variant}
          label="Label"
          leadingIcon={<Search />}
          trailingIcon={<CircleX />}
          defaultValue={p ? "Input" : undefined}
        />
      ),
    },
    {
      label: "Prefix",
      render: (p) => (
        <TextField
          variant={variant}
          label="Label"
          prefixText="$"
          defaultValue={p ? "1.43" : undefined}
        />
      ),
    },
    {
      label: "Suffix",
      render: (p) => (
        <TextField
          variant={variant}
          label="Label"
          suffixText="lbs"
          defaultValue={p ? "25" : undefined}
        />
      ),
    },
    {
      label: "Multi-line text field",
      render: (p) => (
        <TextArea
          variant={variant}
          label="Label"
          defaultValue={
            p
              ? "This is a long input in a multi-line text field that wraps overflow text onto a new line"
              : undefined
          }
        />
      ),
    },
  ];

  return (
    <>
      <SpecimenSurface>
        <div className="mx-auto max-w-xl space-y-6">
          {rows.map((row, index) => (
            <div key={row.label} className="grid grid-cols-[28px_1fr_1fr] items-start gap-4">
              <IndexLabel>{index + 1}</IndexLabel>
              {row.render(false)}
              {row.render(true)}
            </div>
          ))}
        </div>
      </SpecimenSurface>
      <Legend
        title={`Empty and populated ${variant} text fields with:`}
        items={rows.map((row) => row.label)}
      />
    </>
  );
}

function VariantSection({ variant }: { variant: FieldVariant }) {
  const title = variant === "filled" ? "Filled text field" : "Outlined text field";

  return (
    <section id={variant} aria-labelledby={`${variant}-heading`} className="scroll-mt-8">
      <SectionTitle id={`${variant}-heading`} title={title} />

      <div className="space-y-14">
        <div>
          <h3 className="mb-5 text-xl font-medium text-on-surface">Anatomy</h3>
          <SpecimenSurface>
            <div className="mx-auto grid max-w-xl gap-8 sm:grid-cols-2">
              <TextField
                variant={variant}
                label="Label text"
                leadingIcon={<Search />}
                supportingText="Supporting text"
              />
              <TextField
                variant={variant}
                label="Label text"
                leadingIcon={<Search />}
                trailingIcon={<CircleX />}
                supportingText="Supporting text"
                defaultValue="Input text"
              />
            </div>
          </SpecimenSurface>
          <Legend items={anatomy[variant]} />
        </div>

        <div>
          <h3 className="mb-3 text-xl font-medium text-on-surface">{title} color</h3>
          <p className="mb-6 max-w-2xl text-sm text-on-surface-variant">
            Colors come from design tokens, so each role changes with the theme, contrast level and
            the palette you generate.
          </p>
          <div className="overflow-hidden rounded-2xl border border-outline-variant/50">
            {(["light", "dark"] as const).map((theme) => (
              <div key={theme} className={cn(theme, "bg-surface px-6 py-10 md:px-10")}>
                <div className="mx-auto grid max-w-xl gap-8 sm:grid-cols-2">
                  <TextField
                    variant={variant}
                    label="Label text"
                    leadingIcon={<Search />}
                    supportingText="Supporting text"
                  />
                  <TextField
                    variant={variant}
                    label="Label text"
                    leadingIcon={<Search />}
                    trailingIcon={<CircleX />}
                    supportingText="Supporting text"
                    defaultValue="Input text"
                  />
                </div>
              </div>
            ))}
          </div>
          <Legend
            title={`${title} color roles used for light and dark schemes:`}
            items={colorRoles[variant]}
          />
        </div>

        <div>
          <h3 className="mb-3 text-xl font-medium text-on-surface">{title} states</h3>
          <p className="mb-6 max-w-2xl text-sm text-on-surface-variant">
            Hover, focus and type in any of these fields. Hover and focus are also shown forced on,
            so the states can be compared side by side.
          </p>
          <StateGrid variant={variant} error={false} />
        </div>

        <div>
          <h3 className="mb-3 text-xl font-medium text-on-surface">{title} error states</h3>
          <p className="mb-6 max-w-2xl text-sm text-on-surface-variant">
            Set <code className="font-mono">error</code> and put the message in{" "}
            <code className="font-mono">supportingText</code>. The error icon replaces the trailing
            icon.
          </p>
          <StateGrid variant={variant} error />
        </div>

        <div>
          <h3 className="mb-5 text-xl font-medium text-on-surface">{title} configurations</h3>
          <Configurations variant={variant} />
        </div>

        <div>
          <h3 className="mb-5 text-xl font-medium text-on-surface">{title} measurements</h3>
          <SpecTable
            head={["Attribute", "Value"]}
            rows={variant === "filled" ? filledMeasurements : outlinedMeasurements}
          />
        </div>
      </div>
    </section>
  );
}

export default function TextFieldsPage() {
  return (
    <main className="min-h-screen bg-background text-on-background">
      <PageHeader title="Text fields" category="Inputs" />
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-10 lg:grid-cols-[minmax(0,1fr)_170px]">
        <div className="min-w-0 space-y-20">
          <section id="tokens" aria-labelledby="tokens-heading" className="scroll-mt-8">
            <SectionTitle id="tokens-heading" title="Tokens & specs" />
            <SpecTable head={["Element", "Attribute", "Filled", "Outlined"]} rows={specs} />
          </section>

          <VariantSection variant="filled" />
          <VariantSection variant="outlined" />
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-8">
            <p className="mb-2 text-xs text-on-surface-variant">On this page</p>
            <p className="mb-3 text-lg font-medium text-on-surface">Text fields</p>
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
