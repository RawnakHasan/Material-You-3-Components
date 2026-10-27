import { ArrowUpRight, Blocks, ImageIcon, Settings } from "lucide-react";
import { Link } from "react-router";
import { cn } from "@/lib/utils";
import { dialogSlots, dialogVariants } from "@/components/ui/Dialog/variant";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import { Button } from "@/components/ui/Button";
import { componentList } from "@/pages/componentList";
import { ButtonGroup } from "@/components/ui/ButtonGroup";
import { SegmentedButton, SegmentedButtonGroup } from "@/components/ui/SegmentedButton";
import { IconButton } from "@/components/ui/IconButton";
import { SplitButton, SplitButtonItem } from "@/components/ui/SplitButton";
import { Slider } from "@/components/ui/Slider";
import { Switch } from "@/components/ui/Switch";
import { LoadingIndicator } from "@/components/ui/LoadingIndicator";
import { Card, CardMedia, CardSubhead, CardTitle } from "@/components/ui/Card";
import { DialogActions } from "@/components/ui/Dialog";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@/components/ui/Tabs";
import { TextField } from "@/components/ui/TextField";
import {
  CircularProgressIndicator,
  LinearProgressIndicator,
} from "@/components/ui/ProgressIndicator";

type ComponentSlug = (typeof componentList)[number]["slug"];

type Category = (typeof componentList)[number]["category"];

function Preview({ slug }: { slug: ComponentSlug }) {
  switch (slug) {
    case "buttons":
      return <Button size="xs">Action</Button>;
    case "button-groups":
      return (
        <ButtonGroup size="xs" aria-label="Button group preview">
          <Button variant="tonal" size="xs">
            One
          </Button>
          <Button variant="tonal" size="xs">
            Two
          </Button>
        </ButtonGroup>
      );
    case "segmented-buttons":
      return (
        <SegmentedButtonGroup aria-label="Preview view">
          <SegmentedButton value="list">List</SegmentedButton>
          <SegmentedButton value="grid">Grid</SegmentedButton>
        </SegmentedButtonGroup>
      );
    case "icon-buttons":
      return (
        <IconButton size="xs" aria-label="Settings preview">
          <Settings />
        </IconButton>
      );
    case "split-buttons":
      return (
        <SplitButton
          size="xs"
          menuLabel="More preview actions"
          menu={<SplitButtonItem>More</SplitButtonItem>}
        >
          Save
        </SplitButton>
      );
    case "sliders":
      return (
        <div className="w-40">
          <Slider aria-label="Slider preview" size="xs" defaultValue={45} />
        </div>
      );
    case "switches":
      return <Switch aria-label="Switch preview" defaultChecked />;
    case "loading-indicator":
      return <LoadingIndicator size={40} aria-label="Loading indicator preview" />;
    case "cards":
      return (
        <Card className="w-44">
          <CardMedia className="aspect-auto h-20 [&_svg]:size-6">
            <ImageIcon />
          </CardMedia>
          <CardTitle className="px-3 pt-2 text-sm leading-5 first:pt-3">Card title</CardTitle>
          <CardSubhead className="px-3 pb-3 text-xs leading-4">Supporting text</CardSubhead>
        </Card>
      );
    case "dialogs":
      return (
        <div
          aria-hidden="true"
          className={cn(dialogVariants(), "pointer-events-none relative w-64 max-w-full")}
        >
          <div className={dialogSlots.title}>Discard draft?</div>
          <div className={dialogSlots.description}>Your changes will be lost.</div>
          <DialogActions>
            <Button variant="text" size="xs" tabIndex={-1}>
              Cancel
            </Button>
            <Button variant="text" size="xs" tabIndex={-1}>
              Discard
            </Button>
          </DialogActions>
        </div>
      );
    case "tabs":
      return (
        <Tabs defaultValue="one" className="w-48">
          <TabsList>
            <TabsTab value="one">One</TabsTab>
            <TabsTab value="two">Two</TabsTab>
          </TabsList>
          <TabsPanel value="one" className="p-2 text-xs text-on-surface-variant">
            First panel
          </TabsPanel>
          <TabsPanel value="two" className="p-2 text-xs text-on-surface-variant">
            Second panel
          </TabsPanel>
        </Tabs>
      );
    case "text-fields":
      return (
        <div className="w-52">
          <TextField variant="outlined" label="Label" defaultValue="Input" />
        </div>
      );
    case "progress-indicators":
      return (
        <div className="flex items-center gap-4">
          <CircularProgressIndicator aria-label="Circular progress preview" value={65} />
          <div className="w-32">
            <LinearProgressIndicator aria-label="Linear progress preview" value={65} />
          </div>
        </div>
      );
    default:
      return (
        <div className="rounded-full border border-outline-variant bg-surface-container px-3 py-1 text-sm text-on-surface-variant">
          Preview
        </div>
      );
  }
}

const tallPreviews = new Set<string>(["cards", "dialogs"]);

export const ComponentsIndex = () => {
  const categories = [...new Set(componentList.map((component) => component.category))];
  const categoryStyles: Record<Category, string> = {
    Actions: "bg-primary-container text-on-primary-container",
    Inputs: "bg-secondary-container text-on-secondary-container",
    Feedback: "bg-tertiary-container text-on-tertiary-container",
    Containment: "bg-surface-container-high text-on-surface",
    Navigation: "bg-primary/10 text-primary",
  };

  return (
    <main className="min-h-screen bg-background text-on-background">
      <header className="border-b border-outline-variant/50">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-6 py-5">
          <Link to="/" className="flex items-center gap-3 text-on-surface">
            <span className="grid size-10 place-items-center rounded-xl bg-primary-container text-on-primary-container">
              <Blocks className="size-5" />
            </span>
            <span>
              <span className="block text-sm font-semibold">Material You 3</span>
              <span className="block text-xs text-on-surface-variant">Component library</span>
            </span>
          </Link>
          <ThemeSwitcher />
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-10 sm:py-14">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-3 font-mono text-xs uppercase text-primary">Browse the system</p>
            <h1 className="text-4xl font-medium tracking-normal text-on-surface">Components</h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-on-surface-variant">
              Explore the building blocks, compare live examples, and open a component for its full
              specifications.
            </p>
          </div>
          <span className="border-l-2 border-primary pl-4 text-sm text-on-surface-variant">
            <span className="block font-mono text-xl tabular-nums text-on-surface">
              {componentList.length.toString().padStart(2, "0")}
            </span>
            components
          </span>
        </div>

        <nav
          aria-label="Component categories"
          className="mb-12 flex flex-wrap gap-x-8 gap-y-3 border-b border-outline-variant/50"
        >
          {categories.map((category) => (
            <a
              key={category}
              href={`#category-${category}`}
              className="border-b-2 border-transparent py-3 text-sm text-on-surface-variant transition-colors hover:border-primary hover:text-on-surface"
            >
              {category}
              <span className="ml-2 font-mono text-xs text-on-surface-variant">
                {componentList.filter((item) => item.category === category).length}
              </span>
            </a>
          ))}
        </nav>

        <div className="space-y-16">
          {categories.map((category, categoryIndex) => {
            const items = componentList.filter((component) => component.category === category);

            return (
              <section
                key={category}
                id={`category-${category}`}
                aria-labelledby={`heading-${category}`}
                className="scroll-mt-8"
              >
                <div className="mb-5 flex items-center gap-4">
                  <span className="font-mono text-xs text-on-surface-variant">
                    {String(categoryIndex + 1).padStart(2, "0")}
                  </span>
                  <h2 id={`heading-${category}`} className="text-xl font-medium text-on-surface">
                    {category}
                  </h2>
                  <span className="h-px flex-1 bg-outline-variant/50" />
                  <span className="text-xs text-on-surface-variant">
                    {items.length} {items.length === 1 ? "component" : "components"}
                  </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {items.map((component) => (
                    <Link
                      key={component.slug}
                      to={`/components/${component.slug}`}
                      className="group flex min-h-64 flex-col overflow-hidden rounded-lg border border-outline-variant/60 bg-surface transition-colors hover:border-primary/60 hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
                    >
                      <div className="flex items-center justify-between px-5 pt-4">
                        <span className="text-xs text-on-surface-variant">
                          {component.category}
                        </span>
                        <ArrowUpRight className="size-4 text-on-surface-variant transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                      </div>
                      <div
                        className={`my-4 grid flex-1 place-items-center border-y border-outline-variant/30 px-4 py-6 ${
                          tallPreviews.has(component.slug) ? "min-h-56" : "min-h-32"
                        } ${categoryStyles[component.category]}`}
                      >
                        <Preview slug={component.slug} />
                      </div>
                      <div className="px-5 pb-5">
                        <h3 className="text-lg font-medium text-on-surface group-hover:text-primary">
                          {component.title}
                        </h3>
                        <p className="mt-1 text-sm leading-5 text-on-surface-variant">
                          {component.description}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </main>
  );
};
