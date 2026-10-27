import { ArrowDownToLine, Check, ChevronDown, Copy, Pencil } from "lucide-react";

import { SplitButton, SplitButtonItem } from "@/components/ui/SplitButton";
import { PageHeader } from "@/pages/ComponentsPage/PageHeader";

const sections = [
  ["variants", "Variants"],
  ["configurations", "Configurations"],
  ["anatomy", "Anatomy"],
  ["color", "Color"],
  ["states", "States"],
  ["measurements", "Measurements"],
] as const;

const variants = [
  { label: "Elevated", value: "elevated" as const },
  { label: "Filled", value: "filled" as const },
  { label: "Tonal", value: "tonal" as const },
  { label: "Outlined", value: "outlined" as const },
];

const sizes = [
  { label: "Extra small", value: "xs" as const, height: "32px", trigger: "46px", inner: "4px" },
  { label: "Small", value: "sm" as const, height: "40px", trigger: "46px", inner: "4px" },
  { label: "Medium", value: "md" as const, height: "56px", trigger: "54px", inner: "4px" },
  { label: "Large", value: "lg" as const, height: "96px", trigger: "90px", inner: "8px" },
  { label: "Extra large", value: "xl" as const, height: "136px", trigger: "126px", inner: "12px" },
];

function SectionTitle({ id, title }: { id: string; title: string }) {
  return (
    <h2 id={id} className="mb-6 text-3xl font-medium tracking-normal text-on-surface">
      {title}
    </h2>
  );
}

function MenuItems() {
  return (
    <>
      <SplitButtonItem>
        <Copy /> Save a copy
      </SplitButtonItem>
      <SplitButtonItem>
        <ArrowDownToLine /> Export
      </SplitButtonItem>
      <SplitButtonItem disabled>Unavailable</SplitButtonItem>
    </>
  );
}

function SplitDemo({
  label = "Save",
  variant = "filled",
  size = "sm",
  defaultOpen,
  disabled,
}: {
  label?: string;
  variant?: (typeof variants)[number]["value"];
  size?: (typeof sizes)[number]["value"];
  defaultOpen?: boolean;
  disabled?: boolean;
}) {
  return (
    <SplitButton
      variant={variant}
      size={size}
      menuLabel={`More ${label.toLowerCase()} options`}
      menu={<MenuItems />}
      defaultOpen={defaultOpen}
      disabled={disabled}
    >
      <Check /> {label}
    </SplitButton>
  );
}

export default function SplitButtonsPage() {
  return (
    <main className="min-h-screen bg-background text-on-background">
      <PageHeader title="Split buttons" category="Actions" />
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-10 lg:grid-cols-[minmax(0,1fr)_170px]">
        <div className="min-w-0 space-y-20">
          <section id="variants" aria-labelledby="variants-heading" className="scroll-mt-8">
            <SectionTitle id="variants-heading" title="Variants" />
            <div className="grid gap-px overflow-hidden rounded-2xl border border-outline-variant/50 bg-outline-variant/50 sm:grid-cols-2">
              {variants.map((variant, index) => (
                <div
                  key={variant.value}
                  className="flex min-h-52 flex-col justify-between bg-surface p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid size-7 place-items-center rounded-full bg-surface-container-highest font-mono text-xs text-on-surface">
                      {index + 1}
                    </span>
                    <span className="text-sm text-on-surface-variant">{variant.label}</span>
                  </div>
                  <div className="flex justify-center">
                    <SplitDemo variant={variant.value} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section
            id="configurations"
            aria-labelledby="configurations-heading"
            className="scroll-mt-8"
          >
            <SectionTitle id="configurations-heading" title="Configurations" />
            <div className="space-y-7 rounded-2xl bg-surface-container-low p-6 md:p-8">
              <p className="text-sm text-on-surface-variant">
                Five sizes, with a primary action and a trailing menu trigger.
              </p>
              {sizes.map((size, index) => (
                <div
                  key={size.value}
                  className="grid gap-5 border-b border-outline-variant/40 pb-7 last:border-b-0 last:pb-0 sm:grid-cols-[36px_minmax(0,1fr)] sm:items-center"
                >
                  <span className="grid size-7 place-items-center rounded-full bg-surface-container-highest font-mono text-xs text-on-surface">
                    {index + 1}
                  </span>
                  <div className="flex min-w-0 flex-wrap items-center justify-between gap-4">
                    <span className="text-xs text-on-surface-variant">{size.label}</span>
                    <div className="overflow-x-auto py-1">
                      <SplitDemo size={size.value} />
                    </div>
                  </div>
                </div>
              ))}
              <div className="grid gap-5 border-t border-outline-variant/50 pt-7 sm:grid-cols-2">
                <div className="flex flex-col items-center gap-4">
                  <SplitButton menuLabel="More edit options" menu={<MenuItems />}>
                    <Pencil /> Edit
                  </SplitButton>
                  <span className="text-sm text-on-surface-variant">Leading icon and label</span>
                </div>
                <div className="flex flex-col items-center gap-4">
                  <SplitButton menuLabel="More action options" menu={<MenuItems />}>
                    Continue
                  </SplitButton>
                  <span className="text-sm text-on-surface-variant">Label only</span>
                </div>
              </div>
            </div>
          </section>

          <section id="anatomy" aria-labelledby="anatomy-heading" className="scroll-mt-8">
            <SectionTitle id="anatomy-heading" title="Anatomy" />
            <div className="rounded-2xl bg-surface-container-low p-8 md:p-12">
              <div className="flex min-h-36 flex-wrap items-center justify-center gap-5">
                <span className="grid size-7 place-items-center rounded-full bg-surface-container-highest font-mono text-xs text-on-surface">
                  1
                </span>
                <SplitButton menuLabel="More anatomy options" menu={<MenuItems />}>
                  <Pencil /> Edit item
                </SplitButton>
                <span className="grid size-7 place-items-center rounded-full bg-surface-container-highest font-mono text-xs text-on-surface">
                  2
                </span>
                <Pencil className="size-5 text-on-surface-variant" />
                <span className="grid size-7 place-items-center rounded-full bg-surface-container-highest font-mono text-xs text-on-surface">
                  3
                </span>
                <span className="text-sm text-on-surface-variant">Edit item</span>
                <span className="grid size-7 place-items-center rounded-full bg-surface-container-highest font-mono text-xs text-on-surface">
                  4
                </span>
                <ChevronDown className="size-5 text-on-surface-variant" />
              </div>
              <div className="mt-5 grid gap-2 text-sm text-on-surface-variant sm:grid-cols-2">
                <p>
                  <b className="mr-2 text-on-surface">1</b>Leading button
                </p>
                <p>
                  <b className="mr-2 text-on-surface">2</b>Leading icon (optional)
                </p>
                <p>
                  <b className="mr-2 text-on-surface">3</b>Label text
                </p>
                <p>
                  <b className="mr-2 text-on-surface">4</b>Trailing menu trigger
                </p>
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
                  <div className="flex flex-wrap items-center justify-center gap-5">
                    {variants.map((variant) => (
                      <SplitDemo key={variant.value} variant={variant.value} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm text-on-surface-variant">
              The primary segment sets the emphasis; the trailing segment opens related actions.
            </p>
          </section>

          <section id="states" aria-labelledby="states-heading" className="scroll-mt-8">
            <SectionTitle id="states-heading" title="States" />
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex min-h-44 flex-col justify-between rounded-xl border border-outline-variant/50 bg-surface p-6">
                <span className="text-sm text-on-surface-variant">Enabled · menu closed</span>
                <div className="flex justify-center">
                  <SplitDemo />
                </div>
              </div>
              <div className="flex min-h-44 flex-col justify-between rounded-xl border border-outline-variant/50 bg-surface p-6">
                <span className="text-sm text-on-surface-variant">Disabled</span>
                <div className="flex justify-center">
                  <SplitDemo disabled />
                </div>
              </div>
              <div className="flex min-h-52 flex-col justify-between rounded-xl border border-outline-variant/50 bg-surface p-6">
                <span className="text-sm text-on-surface-variant">Menu open</span>
                <div className="flex justify-center">
                  <SplitDemo defaultOpen />
                </div>
              </div>
              <div className="flex min-h-44 flex-col justify-between rounded-xl border border-outline-variant/50 bg-surface p-6">
                <span className="text-sm text-on-surface-variant">Keyboard focus</span>
                <div className="flex justify-center">
                  <SplitDemo />
                </div>
                <p className="text-center text-xs text-on-surface-variant">
                  Tab to the main action or menu trigger; Enter or Space activates it.
                </p>
              </div>
            </div>
          </section>

          <section id="measurements" aria-labelledby="measurements-heading" className="scroll-mt-8">
            <SectionTitle id="measurements-heading" title="Measurements" />
            <div className="overflow-x-auto rounded-2xl border border-outline-variant/50">
              <table className="w-full min-w-120 border-collapse text-left text-sm">
                <thead className="bg-surface-container-low text-xs uppercase text-on-surface-variant">
                  <tr>
                    {["Size", "Height", "Menu trigger", "Inner corner", "Segment gap"].map(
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
                  {sizes.map((size) => (
                    <tr key={size.value} className="border-t border-outline-variant/40">
                      <td className="px-4 py-4 text-on-surface">{size.label}</td>
                      {[size.height, size.trigger, size.inner, "2px"].map((value, index) => (
                        <td
                          key={index}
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
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-8">
            <p className="mb-2 text-xs text-on-surface-variant">On this page</p>
            <p className="mb-3 text-lg font-medium text-on-surface">Split buttons</p>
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
