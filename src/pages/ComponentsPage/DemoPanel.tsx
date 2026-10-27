import type { ReactNode } from "react";

export function DemoPanel({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-48 flex-wrap items-center justify-center gap-5 rounded-2xl bg-surface-container-low p-8">
      {children}
    </div>
  );
}
