import { RotateCcw, X } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/Button";
import { buttonVariants } from "@/components/ui/Button/variant";
import {
  Dialog,
  DialogActions,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogDivider,
  DialogHeader,
  DialogIcon,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/Dialog";
import { dialogSlots, dialogVariants } from "@/components/ui/Dialog/variant";
import { IconButton } from "@/components/ui/IconButton";
import { iconButtonVariants } from "@/components/ui/IconButton/variant";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/pages/ComponentsPage/PageHeader";

const sections = [
  ["tokens", "Tokens & specs"],
  ["basic", "Basic dialogs"],
  ["fullscreen", "Full-screen dialogs"],
] as const;

const specs = [
  ["Container", "Color", "Surface container high", "Surface container high"],
  ["Container", "Shape", "28dp", "0dp"],
  ["Container", "Width", "280dp to 560dp", "Container width, max 560dp"],
  ["Icon", "Color", "Secondary", "--"],
  ["Close icon", "Color", "--", "On surface"],
  ["Headline", "Color", "On surface", "On surface"],
  ["Supporting text", "Color", "On surface variant", "On surface variant"],
  ["Text button", "Label color", "Primary", "Primary"],
  ["Scrim", "Color", "Scrim, 32%", "--"],
];

const basicMeasurements = [
  ["Container shape", "28dp corner radius"],
  ["Container height", "Dynamic"],
  ["Container width", "Min 280dp; Max 560dp"],
  ["Divider height", "1dp"],
  ["Icon size", "24dp"],
  ["Minimum width", "280dp"],
  ["Maximum width", "560dp"],
  ["Alignment with icon", "Center-aligned"],
  ["Alignment without icon", "Start-aligned"],
  ["Top/Left/right/bottom padding", "24dp"],
  ["Padding between buttons", "8dp"],
  ["Padding between title and body", "16dp"],
  ["Padding between icon and title", "16dp"],
  ["Padding between body and actions", "24dp"],
];

const fullMeasurements = [
  ["Container shape", "0dp corner radius"],
  ["Container height", "Dynamic"],
  ["Container width", "Container width; Max 560dp"],
  ["Header height", "56dp"],
  ["Header width", "Container width"],
  ["Headline text alignment", "Start-aligned"],
  ["Divider height", "1dp"],
  ["Icon (close affordance) size", "24dp"],
  ["Bottom action bar height", "56dp"],
  ["Bottom action bar width", "Container width"],
  ["Top/left/right padding", "24dp"],
  ["Padding between elements", "8dp"],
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

function Legend({ title, items }: { title?: string; items: [number, string][] }) {
  return (
    <div className="mt-4 space-y-2 text-sm text-on-surface-variant">
      {title && <p>{title}</p>}
      {items.map(([n, text]) => (
        <p key={n} className="flex items-center gap-3">
          <IndexLabel>{n}</IndexLabel>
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

// Grey panel standing in for the screen behind a dialog
function ScrimPanel({ children, theme }: { children: ReactNode; theme?: "light" | "dark" }) {
  return (
    <div className={cn("overflow-hidden rounded-2xl bg-surface", theme)}>
      <div className="flex justify-center overflow-x-auto bg-scrim/32 px-8 py-10 pr-24">
        {children}
      </div>
    </div>
  );
}

function Field({ label, defaultValue }: { label: string; defaultValue?: string }) {
  return (
    <label className="relative block">
      <span className="absolute -top-2 left-3 bg-surface-container-high px-1 text-xs text-on-surface-variant">
        {label}
      </span>
      <input
        defaultValue={defaultValue}
        className="h-14 w-full rounded border border-outline bg-transparent px-4 text-base text-on-surface outline-none focus:border-2 focus:border-primary"
      />
    </label>
  );
}

// ---- Static specimens (plain elements, so they work without an open dialog) ----

type BasicLabels = Partial<
  Record<"container" | "icon" | "title" | "body" | "divider" | "action" | "scrim", number>
>;

// A label with a short line, placed just outside the right edge of the dialog
function Callout({ n, children }: { n?: number; children: ReactNode }) {
  return (
    <div className="relative">
      {children}
      {n !== undefined && (
        <span className="absolute top-1/2 left-[calc(100%+1.5rem)] flex -translate-y-1/2 items-center">
          <span className="h-px w-6 bg-on-surface-variant/60" />
          <IndexLabel>{n}</IndexLabel>
        </span>
      )}
    </div>
  );
}

function BasicSpecimen({ labels = {} }: { labels?: BasicLabels }) {
  return (
    <div className="flex flex-col items-center">
      <div className={cn(dialogVariants({ variant: "basic" }), "relative w-80")}>
        {labels.container !== undefined && (
          <span className="absolute top-1/2 right-full mr-2 flex -translate-y-1/2 items-center">
            <IndexLabel>{labels.container}</IndexLabel>
            <span className="h-px w-5 bg-on-surface-variant/60" />
          </span>
        )}
        <Callout n={labels.icon}>
          <div data-slot="dialog-icon" className={dialogSlots.icon}>
            <RotateCcw aria-hidden="true" />
          </div>
        </Callout>
        <Callout n={labels.title}>
          <p data-slot="dialog-title" className={dialogSlots.title}>
            Reset settings?
          </p>
        </Callout>
        <Callout n={labels.body}>
          <p className={dialogSlots.description}>
            This will reset your app preferences back to their default settings.
          </p>
        </Callout>
        <Callout n={labels.divider}>
          <div role="separator" className={dialogSlots.divider} />
        </Callout>
        <Callout n={labels.action}>
          <div className={dialogSlots.actions}>
            <Button variant="text">Cancel</Button>
            <Button variant="text">Accept</Button>
          </div>
        </Callout>
      </div>
      {labels.scrim !== undefined && (
        <div className="mt-6">
          <IndexLabel>{labels.scrim}</IndexLabel>
        </div>
      )}
    </div>
  );
}

// A band that shows one measurement
function Band({ label, className }: { label: string; className?: string }) {
  return (
    <div
      className={cn(
        "grid place-items-center bg-tertiary/20 font-mono text-[10px] text-on-surface",
        className,
      )}
    >
      {label}
    </div>
  );
}

function BasicMeasured() {
  return (
    <div className={cn(dialogVariants({ variant: "basic" }), "w-80 gap-0 p-0")}>
      <Band label="24" className="h-6" />
      <div className="flex">
        <Band label="24" className="w-6" />
        <div className="flex min-w-0 flex-1 flex-col">
          <p data-slot="dialog-title" className={dialogSlots.title}>
            Basic dialog title
          </p>
          <Band label="16" className="h-4" />
          <p className={dialogSlots.description}>
            A dialog is a modal window that appears in front of app content to provide critical
            information or ask for a decision.
          </p>
          <Band label="24" className="h-6" />
          <div className={cn(dialogSlots.actions, "pt-0")}>
            <Button variant="text">Action 2</Button>
            <Button variant="text">Action 1</Button>
          </div>
        </div>
        <Band label="24" className="w-6" />
      </div>
      <Band label="24" className="h-6" />
    </div>
  );
}

type FullLabels = Partial<
  Record<"container" | "header" | "close" | "title" | "action" | "divider" | "body", number>
>;

function Badge({ n, className }: { n?: number; className: string }) {
  if (n === undefined) return null;
  return (
    <span className={cn("absolute", className)}>
      <IndexLabel>{n}</IndexLabel>
    </span>
  );
}

function FullScreenSpecimen({
  labels = {},
  measure = false,
}: {
  labels?: FullLabels;
  measure?: boolean;
}) {
  return (
    <div className="relative mx-auto w-72">
      <div className="h-112 overflow-hidden rounded-4xl border-8 border-outline-variant">
        <div className={cn(dialogVariants({ variant: "fullscreen" }), "h-full")}>
          <div className={cn(dialogSlots.header, measure && "bg-tertiary/20")}>
            <IconButton variant="standard" aria-label="Close">
              <X />
            </IconButton>
            <p data-slot="dialog-title" className={dialogSlots.title}>
              New event
            </p>
            <Button variant="text">Save</Button>
          </div>
          <div role="separator" className={dialogSlots.divider} />
          <div className="relative flex-1 space-y-4 px-6 py-6">
            {measure && (
              <>
                <Band label="24" className="absolute inset-y-0 left-0 w-6" />
                <Band label="24" className="absolute inset-y-0 right-0 w-6" />
              </>
            )}
            <Field label="Label" defaultValue="Input" />
            <Field label="Event name" defaultValue="Birthday party" />
            <p className={dialogSlots.description}>
              With the party around the corner, it is time to start planning the location and food.
            </p>
          </div>
        </div>
      </div>
      <Badge n={labels.container} className="top-1/2 -left-11 -translate-y-1/2" />
      <Badge n={labels.header} className="top-5.5 -left-11" />
      <Badge n={labels.close} className="-top-10 left-6" />
      <Badge n={labels.title} className="-top-10 left-1/2 -translate-x-1/2" />
      <Badge n={labels.action} className="-top-10 right-6" />
      <Badge n={labels.divider} className="top-12.5 -right-11" />
      <Badge n={labels.body} className="top-52 -right-11" />
      {measure && (
        <span className="absolute top-7.5 -right-9 font-mono text-xs text-on-surface-variant">
          56
        </span>
      )}
    </div>
  );
}

// ---- Live examples ----

const textButton = buttonVariants({ variant: "text" });

function BasicExample() {
  return (
    <Dialog>
      <DialogTrigger className={buttonVariants({ variant: "tonal" })}>Basic dialog</DialogTrigger>
      <DialogContent>
        <DialogTitle>Discard draft?</DialogTitle>
        <DialogDescription>
          Your draft will be deleted and cannot be restored. You can save it to finish later.
        </DialogDescription>
        <DialogActions>
          <DialogClose className={textButton}>Cancel</DialogClose>
          <DialogClose className={textButton}>Discard</DialogClose>
        </DialogActions>
      </DialogContent>
    </Dialog>
  );
}

function IconExample() {
  return (
    <Dialog>
      <DialogTrigger className={buttonVariants({ variant: "tonal" })}>
        With icon and divider
      </DialogTrigger>
      <DialogContent>
        <DialogIcon>
          <RotateCcw />
        </DialogIcon>
        <DialogTitle>Reset settings?</DialogTitle>
        <DialogDescription>
          This will reset your app preferences back to their default settings. These accounts will
          also be signed out.
        </DialogDescription>
        <DialogDivider />
        <DialogBody>
          <ul className="space-y-3 text-sm text-on-surface">
            {["alex@example.com", "sam@example.com", "jo@example.com"].map((email) => (
              <li key={email} className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-primary-container text-on-primary-container">
                  {email[0].toUpperCase()}
                </span>
                {email}
              </li>
            ))}
          </ul>
        </DialogBody>
        <DialogDivider />
        <DialogActions>
          <DialogClose className={textButton}>Cancel</DialogClose>
          <DialogClose className={textButton}>Accept</DialogClose>
        </DialogActions>
      </DialogContent>
    </Dialog>
  );
}

function FullScreenExample() {
  return (
    <Dialog>
      <DialogTrigger className={buttonVariants({ variant: "tonal" })}>
        Full-screen dialog
      </DialogTrigger>
      <DialogContent variant="fullscreen">
        <DialogHeader>
          <DialogClose aria-label="Close" className={iconButtonVariants({ variant: "standard" })}>
            <X />
          </DialogClose>
          <DialogTitle>New event</DialogTitle>
          <DialogClose className={textButton}>Save</DialogClose>
        </DialogHeader>
        <DialogDivider />
        <DialogBody className="space-y-4 px-6 py-6">
          <Field label="Label" defaultValue="Input" />
          <Field label="Event name" />
          <DialogDescription>
            Full-screen dialogs are for tasks that need more room, like filling in a form.
          </DialogDescription>
        </DialogBody>
      </DialogContent>
    </Dialog>
  );
}

export default function DialogsPage() {
  return (
    <main className="min-h-screen bg-background text-on-background">
      <PageHeader title="Dialogs" category="Containment" />
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-10 lg:grid-cols-[minmax(0,1fr)_170px]">
        <div className="min-w-0 space-y-20">
          <section id="tokens" aria-labelledby="tokens-heading" className="scroll-mt-8">
            <SectionTitle id="tokens-heading" title="Tokens & specs" />
            <SpecTable head={["Element", "Attribute", "Basic", "Full-screen"]} rows={specs} />
          </section>

          <section id="basic" aria-labelledby="basic-heading" className="scroll-mt-8">
            <SectionTitle id="basic-heading" title="Basic dialogs" />
            <div className="space-y-14">
              <div>
                <h3 className="mb-3 text-xl font-medium text-on-surface">Try it</h3>
                <p className="mb-5 max-w-2xl text-sm text-on-surface-variant">
                  Escape, a click on the scrim, or any action closes the dialog. Focus stays inside
                  while it is open.
                </p>
                <div className="flex flex-wrap gap-3 rounded-2xl bg-surface-container-low p-6">
                  <BasicExample />
                  <IconExample />
                </div>
              </div>

              <div>
                <h3 className="mb-5 text-xl font-medium text-on-surface">Anatomy</h3>
                <ScrimPanel>
                  <BasicSpecimen
                    labels={{
                      container: 1,
                      icon: 2,
                      title: 3,
                      body: 4,
                      divider: 5,
                      action: 6,
                      scrim: 7,
                    }}
                  />
                </ScrimPanel>
                <Legend
                  items={[
                    [1, "Container"],
                    [2, "Icon (optional)"],
                    [3, "Headline (optional)"],
                    [4, "Supporting text"],
                    [5, "Divider (optional)"],
                    [6, "Button label text"],
                    [7, "Scrim"],
                  ]}
                />
              </div>

              <div>
                <h3 className="mb-3 text-xl font-medium text-on-surface">Basic dialog color</h3>
                <p className="mb-6 max-w-2xl text-sm text-on-surface-variant">
                  Colors come from design tokens, so each role changes with the theme and contrast
                  level.
                </p>
                <div className="grid gap-4 md:grid-cols-2">
                  {(["light", "dark"] as const).map((theme) => (
                    <ScrimPanel key={theme} theme={theme}>
                      <BasicSpecimen
                        labels={{ container: 1, icon: 2, title: 3, body: 4, action: 5, scrim: 6 }}
                      />
                    </ScrimPanel>
                  ))}
                </div>
                <Legend
                  title="Basic dialog color roles used for light and dark themes:"
                  items={[
                    [1, "Surface container high"],
                    [2, "Secondary"],
                    [3, "On surface"],
                    [4, "On surface variant"],
                    [5, "Primary"],
                    [6, "Scrim"],
                  ]}
                />
              </div>

              <div>
                <h3 className="mb-5 text-xl font-medium text-on-surface">
                  Basic dialog measurements
                </h3>
                <div className="flex justify-center overflow-x-auto rounded-2xl bg-surface-container-low p-8 md:p-12">
                  <BasicMeasured />
                </div>
                <p className="mt-3 mb-6 text-sm text-on-surface-variant">
                  Basic dialog padding and size measurements
                </p>
                <SpecTable head={["Attribute", "Value"]} rows={basicMeasurements} />
              </div>
            </div>
          </section>

          <section id="fullscreen" aria-labelledby="fullscreen-heading" className="scroll-mt-8">
            <SectionTitle id="fullscreen-heading" title="Full-screen dialogs" />
            <div className="space-y-14">
              <div>
                <h3 className="mb-3 text-xl font-medium text-on-surface">Try it</h3>
                <p className="mb-5 max-w-2xl text-sm text-on-surface-variant">
                  Full-screen dialogs cover the whole viewport. Use them on compact screens for
                  tasks with several inputs.
                </p>
                <div className="flex flex-wrap gap-3 rounded-2xl bg-surface-container-low p-6">
                  <FullScreenExample />
                </div>
              </div>

              <div>
                <h3 className="mb-5 text-xl font-medium text-on-surface">Anatomy</h3>
                <div className="rounded-2xl bg-primary-container/40 px-8 py-16">
                  <FullScreenSpecimen
                    labels={{
                      container: 1,
                      header: 2,
                      close: 3,
                      title: 4,
                      action: 5,
                      divider: 6,
                    }}
                  />
                </div>
                <Legend
                  items={[
                    [1, "Container"],
                    [2, "Header"],
                    [3, "Icon (close affordance)"],
                    [4, "Headline (optional)"],
                    [5, "Text button"],
                    [6, "Divider (optional)"],
                  ]}
                />
              </div>

              <div>
                <h3 className="mb-3 text-xl font-medium text-on-surface">
                  Full-screen dialog color
                </h3>
                <p className="mb-6 max-w-2xl text-sm text-on-surface-variant">
                  Colors come from design tokens, so each role changes with the theme and contrast
                  level.
                </p>
                <div className="rounded-2xl bg-primary-container/40 px-8 py-16">
                  <FullScreenSpecimen
                    labels={{ container: 1, close: 2, title: 3, action: 4, body: 5 }}
                  />
                </div>
                <Legend
                  title="Full-screen dialog color roles used for light and dark themes:"
                  items={[
                    [1, "Surface container high"],
                    [2, "On surface"],
                    [3, "On surface"],
                    [4, "Primary"],
                    [5, "On surface variant"],
                  ]}
                />
              </div>

              <div>
                <h3 className="mb-5 text-xl font-medium text-on-surface">
                  Full-screen dialog measurements
                </h3>
                <div className="rounded-2xl bg-primary-container/40 px-8 py-16">
                  <FullScreenSpecimen measure />
                </div>
                <p className="mt-3 mb-6 text-sm text-on-surface-variant">
                  Full-screen dialog padding and size measurements
                </p>
                <SpecTable head={["Attribute", "Value"]} rows={fullMeasurements} />
              </div>
            </div>
          </section>
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-8">
            <p className="mb-2 text-xs text-on-surface-variant">On this page</p>
            <p className="mb-3 text-lg font-medium text-on-surface">Dialogs</p>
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
