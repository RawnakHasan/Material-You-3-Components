import { ArrowDownToLine, Bookmark, ChevronRight, Plus } from "lucide-react";
import { Fragment, type ReactNode } from "react";
import { Link } from "react-router";

import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import { Button, ToggleButton } from "@/components/ui/Button";

const sections = [
  ["variants", "Styles"],
  ["configurations", "Configurations"],
  ["tokens", "Tokens & specs"],
  ["color", "Color"],
  ["states", "States"],
  ["measurements", "Measurements"],
] as const;

const styles = [
  { label: "Elevated", variant: "elevated" as const, icon: true },
  { label: "Filled", variant: "filled" as const },
  { label: "Filled tonal", variant: "tonal" as const },
  { label: "Outlined", variant: "outlined" as const },
  { label: "Text", variant: "text" as const },
];

const sizes = [
  { label: "Extra small", size: "xs" as const, height: "32px", padding: "12px" },
  { label: "Small", size: "sm" as const, height: "40px", padding: "16px" },
  { label: "Medium", size: "md" as const, height: "56px", padding: "24px" },
  { label: "Large", size: "lg" as const, height: "96px", padding: "48px" },
  { label: "Extra large", size: "xl" as const, height: "136px", padding: "64px" },
];

const specs = [
  ["Container", "Height", "32px", "40px", "56px", "96px", "136px"],
  ["Container", "Horizontal padding", "12px", "16px", "24px", "48px", "64px"],
  ["Container", "Round corner", "16px", "20px", "28px", "48px", "68px"],
  ["Container", "Square corner", "12px", "12px", "16px", "28px", "28px"],
  ["Icon", "Size", "20px", "20px", "24px", "32px", "40px"],
  ["Icon", "Label gap", "8px", "8px", "8px", "12px", "16px"],
];

const buttonStates = ["Enabled", "Disabled", "Hovered", "Focused", "Pressed"] as const;
type ButtonVariant = (typeof styles)[number]["variant"];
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
    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-surface-container-highest font-mono text-xs text-on-surface">
      {children}
    </span>
  );
}

function StateButton({
  variant,
  state,
  toggle = false,
  selected = false,
}: {
  variant: ButtonVariant;
  state: ButtonState;
  toggle?: boolean;
  selected?: boolean;
}) {
  const disabled = state === "Disabled";
  const pressed = state === "Pressed";
  const className =
    state === "Hovered"
      ? `after:opacity-[0.08] ${variant === "elevated" ? "shadow-md" : ""}`
      : state === "Focused"
        ? "outline-2 outline-offset-2 outline-secondary"
        : pressed
          ? [
              "rounded-(--r-square) after:opacity-10",
              variant === "elevated" || variant === "filled"
                ? "bg-primary text-on-primary"
                : variant === "tonal"
                  ? "bg-secondary text-on-secondary"
                  : variant === "outlined"
                    ? "border-transparent bg-inverse-surface text-inverse-on-surface"
                    : "text-primary",
            ].join(" ")
          : undefined;

  if (toggle) {
    if (variant === "text") return null;

    return (
      <ToggleButton
        variant={variant}
        defaultPressed={selected || pressed}
        disabled={disabled}
        className={className}
      >
        {state}
      </ToggleButton>
    );
  }

  return (
    <Button variant={variant} disabled={disabled} className={className}>
      {state}
    </Button>
  );
}

function StateSamples({ variant, toggle = false }: { variant: ButtonVariant; toggle?: boolean }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-outline-variant/50">
      <div className="min-w-160">
        {(["light", "dark"] as const).map((theme) => (
          <div
            key={theme}
            className={`${theme} bg-surface px-4 py-7 sm:px-8 sm:py-9 ${theme === "dark" ? "border-t border-outline-variant/50" : ""}`}
          >
            {toggle ? (
              <div className="grid grid-cols-[28px_repeat(5,minmax(0,1fr))] items-center gap-x-2 gap-y-4 sm:gap-x-4">
                <span />
                {buttonStates.map((state, index) => (
                  <div key={state} className="flex justify-center">
                    <span className="grid size-5 place-items-center rounded-full bg-on-surface text-[10px] text-surface">
                      {index + 1}
                    </span>
                  </div>
                ))}
                {([false, true] as const).map((selected) => (
                  <Fragment key={String(selected)}>
                    <span className="grid size-5 place-items-center rounded-full bg-on-surface text-[10px] text-surface">
                      {selected ? "B" : "A"}
                    </span>
                    {buttonStates.map((state) => (
                      <div key={state} className="flex justify-center">
                        <StateButton variant={variant} state={state} toggle selected={selected} />
                      </div>
                    ))}
                  </Fragment>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-5 gap-2 sm:gap-4">
                {buttonStates.map((state, index) => (
                  <div key={state} className="flex min-w-0 flex-col items-center gap-5">
                    <span className="grid size-5 place-items-center rounded-full bg-on-surface text-[10px] text-surface">
                      {index + 1}
                    </span>
                    <StateButton variant={variant} state={state} />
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

function ButtonPageHeader() {
  return (
    <header className="border-b border-outline-variant/50">
      <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-8 px-6 py-7">
        <div>
          <Link
            to="/components"
            className="mb-3 inline-flex items-center gap-1 text-sm text-on-surface-variant hover:text-primary"
          >
            <ChevronRight className="size-4 rotate-180" /> All components
          </Link>
          <p className="mb-2 font-mono text-xs uppercase text-primary">Material You 3 · Actions</p>
          <h1 className="text-4xl font-medium tracking-normal text-on-surface">Buttons</h1>
        </div>
        <ThemeSwitcher />
      </div>
    </header>
  );
}

export default function ButtonsPage() {
  return (
    <main className="min-h-screen bg-background text-on-background">
      <ButtonPageHeader />

      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-10 lg:grid-cols-[minmax(0,1fr)_160px]">
        <div className="min-w-0 space-y-20">
          <section id="variants" aria-labelledby="variants-heading" className="scroll-mt-8">
            <SectionTitle id="variants-heading" title="Styles" />
            <div className="grid gap-px overflow-hidden rounded-2xl border border-outline-variant/50 bg-outline-variant/50 sm:grid-cols-2 lg:grid-cols-5">
              {styles.map((style, index) => (
                <div
                  key={style.label}
                  className="flex min-h-56 flex-col justify-between bg-surface p-6"
                >
                  <div className="flex items-center justify-between">
                    <IndexLabel>{index + 1}</IndexLabel>
                    <span className="text-sm text-on-surface-variant">{style.label}</span>
                  </div>
                  <div className="flex justify-center">
                    <Button variant={style.variant}>
                      {style.icon && <Plus />}
                      {style.label}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 grid gap-2 text-sm text-on-surface-variant sm:grid-cols-2">
              <p>
                <b className="mr-2 font-medium text-on-surface">1</b>Elevated
              </p>
              <p>
                <b className="mr-2 font-medium text-on-surface">2</b>Filled
              </p>
              <p>
                <b className="mr-2 font-medium text-on-surface">3</b>Filled tonal
              </p>
              <p>
                <b className="mr-2 font-medium text-on-surface">4</b>Outlined
              </p>
              <p>
                <b className="mr-2 font-medium text-on-surface">5</b>Text
              </p>
            </div>
          </section>

          <section
            id="configurations"
            aria-labelledby="configurations-heading"
            className="scroll-mt-8"
          >
            <SectionTitle id="configurations-heading" title="Configurations" />
            <div className="grid gap-8 rounded-2xl bg-surface-container-low p-6 md:p-10">
              <div>
                <p className="mb-5 text-sm font-medium text-on-surface">Expressive sizes</p>
                <div className="grid items-center gap-5 sm:grid-cols-2">
                  {sizes.map((item, index) => (
                    <div
                      key={item.size}
                      className="flex min-h-44 flex-col items-center justify-between gap-5"
                    >
                      <IndexLabel>{index + 1}</IndexLabel>
                      <Button size={item.size}>{item.label}</Button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-8 border-t border-outline-variant/50 pt-7 md:grid-cols-2">
                <div>
                  <p className="mb-5 text-sm font-medium text-on-surface">Shapes</p>
                  <div className="flex min-h-28 flex-wrap items-center justify-center gap-5">
                    <Button shape="round" variant="tonal">
                      Round
                    </Button>
                    <Button shape="square" variant="tonal">
                      Square
                    </Button>
                  </div>
                </div>
                <div className="border-t border-outline-variant/50 pt-7 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                  <p className="mb-5 text-sm font-medium text-on-surface">Toggle selection</p>
                  <div className="flex min-h-28 flex-wrap items-center justify-center gap-5">
                    <ToggleButton variant="filled" aria-label="Save item">
                      <Bookmark /> Save
                    </ToggleButton>
                    <ToggleButton variant="filled" aria-label="Save item selected" defaultPressed>
                      <Bookmark /> Saved
                    </ToggleButton>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 border-t border-outline-variant/50 pt-7 sm:grid-cols-2">
                <div className="flex min-h-24 items-center justify-center rounded-xl bg-surface p-5">
                  <Button>
                    <Plus /> Add item
                  </Button>
                </div>
                <div className="flex min-h-24 items-center justify-center rounded-xl bg-surface p-5">
                  <Button variant="tonal">
                    <ArrowDownToLine /> Download
                  </Button>
                </div>
              </div>
            </div>
            <div className="mt-4 grid gap-2 text-sm text-on-surface-variant sm:grid-cols-2">
              <p>Round and square corners morph while pressed.</p>
              <p>Toggle buttons retain their selected state.</p>
              <p>Icons sit before the label and reinforce its action.</p>
              <p>Text buttons are for low-emphasis actions.</p>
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
                    {sizes.map((item) => (
                      <th
                        key={item.size}
                        className="border-l border-outline-variant/50 px-4 py-4 font-medium"
                      >
                        {item.label}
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

          <section id="color" aria-labelledby="color-heading" className="scroll-mt-8">
            <SectionTitle id="color-heading" title="Color" />
            <div className="grid overflow-hidden rounded-2xl border border-outline-variant/50 md:grid-cols-2">
              <div className="light space-y-8 bg-surface p-8">
                <h3 className="text-sm font-medium text-on-surface">Light</h3>
                <div className="flex flex-wrap items-center gap-4">
                  <Button>Filled</Button>
                  <Button variant="tonal">Tonal</Button>
                  <Button variant="outlined">Outlined</Button>
                  <Button variant="text">Text</Button>
                </div>
              </div>
              <div className="dark space-y-8 bg-surface p-8">
                <h3 className="text-sm font-medium text-on-surface">Dark</h3>
                <div className="flex flex-wrap items-center gap-4">
                  <Button>Filled</Button>
                  <Button variant="tonal">Tonal</Button>
                  <Button variant="outlined">Outlined</Button>
                  <Button variant="text">Text</Button>
                </div>
              </div>
            </div>
            <p className="mt-3 text-sm text-on-surface-variant">
              Button colors use primary, secondary-container, and surface roles.
            </p>
          </section>

          <section id="states" aria-labelledby="states-heading" className="scroll-mt-8">
            <SectionTitle id="states-heading" title="States" />
            <div className="space-y-16">
              {styles.map((style) => (
                <article key={style.label} className="space-y-6">
                  <div>
                    <h3 className="text-xl font-medium text-on-surface">
                      {style.label} button states
                    </h3>
                    {style.variant === "elevated" && (
                      <p className="mt-2 text-sm text-on-surface-variant">
                        Elevated buttons use a subtle shadow when enabled; the shadow is removed
                        when disabled.
                      </p>
                    )}
                  </div>
                  <div>
                    <h4 className="mb-4 text-base font-medium text-on-surface">Default</h4>
                    <StateSamples variant={style.variant} />
                  </div>
                  {style.variant !== "text" && (
                    <div>
                      <h4 className="mb-4 text-base font-medium text-on-surface">Toggle</h4>
                      <StateSamples variant={style.variant} toggle />
                      <p className="mt-3 text-sm text-on-surface-variant">
                        A. Unselected, B. Selected
                      </p>
                    </div>
                  )}
                  <div className="grid gap-2 text-sm text-on-surface-variant sm:grid-cols-2 lg:grid-cols-5">
                    {buttonStates.map((state, index) => (
                      <p key={state} className="flex items-center gap-2">
                        <span className="grid size-5 place-items-center rounded-full bg-surface-container-highest text-[10px] text-on-surface">
                          {index + 1}
                        </span>
                        {state}
                      </p>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="measurements" aria-labelledby="measurements-heading" className="scroll-mt-8">
            <SectionTitle id="measurements-heading" title="Measurements" />
            <div className="rounded-2xl border border-outline-variant/50 bg-surface-container-low p-8">
              <div className="grid gap-8 sm:grid-cols-2">
                {sizes.map((item, index) => (
                  <div key={item.size} className="flex items-center gap-4">
                    <IndexLabel>{index + 1}</IndexLabel>
                    <div className="flex min-w-0 flex-1 items-center justify-center">
                      <Button size={item.size}>{item.label}</Button>
                    </div>
                    <span className="min-w-16 text-right font-mono text-xs text-on-surface-variant">
                      {item.height}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-3 text-sm text-on-surface-variant">
              Heights are shown with their default horizontal padding:{" "}
              {sizes.map((item) => item.padding).join(", ")}.
            </p>
          </section>
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-8">
            <p className="mb-2 text-xs text-on-surface-variant">On this page</p>
            <p className="mb-3 text-lg font-medium text-on-surface">Buttons</p>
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
