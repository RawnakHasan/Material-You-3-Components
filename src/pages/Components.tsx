import { ArrowUpRight, Blocks } from "lucide-react";
import { Link } from "react-router";

import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import { Button } from "@/components/ui/Button";
import { componentList } from "@/pages/componentList";

type ComponentSlug = (typeof componentList)[number]["slug"];

function Preview({ slug }: { slug: ComponentSlug }) {
  switch (slug) {
    case "buttons":
      return <Button size="xs">Action</Button>;
  }
}

export const ComponentsIndex = () => {
  const categories = [...new Set(componentList.map((component) => component.category))];
  const categoryStyles = {
    Actions: "bg-primary-container text-on-primary-container",
    Inputs: "bg-secondary-container text-on-secondary-container",
    Feedback: "bg-tertiary-container text-on-tertiary-container",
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
                        className={`my-4 grid min-h-32 flex-1 place-items-center border-y border-outline-variant/30 px-4 ${categoryStyles[component.category]}`}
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
