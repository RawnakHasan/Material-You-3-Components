import { ChevronRight } from "lucide-react";
import { Link, useLocation } from "react-router";

import { ThemeSwitcher } from "@/components/ThemeSwitcher";

export function PageHeader({ title, category }: { title: string; category?: string }) {
  const location = useLocation();
  const breadcrumb =
    location.pathname === "/components"
      ? { label: "Home", to: "/" }
      : location.pathname.startsWith("/components/")
        ? { label: "Components", to: "/components" }
        : { label: "Home", to: "/" };

  return (
    <header className="border-b border-outline-variant/50">
      <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-8 px-6 py-7">
        <div>
          <Link
            to={breadcrumb.to}
            className="mb-3 inline-flex items-center gap-1 text-sm text-on-surface-variant hover:text-primary"
          >
            <ChevronRight className="size-4 rotate-180" /> {breadcrumb.label}
          </Link>
          {category && <p className="mb-2 font-mono text-xs uppercase text-primary">{category}</p>}
          <h1 className="text-4xl font-medium text-on-surface">{title}</h1>
        </div>
        <ThemeSwitcher />
      </div>
    </header>
  );
}
