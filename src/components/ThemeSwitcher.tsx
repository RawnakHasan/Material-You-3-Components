import { Check } from "lucide-react";
import { useId, useRef, type KeyboardEvent } from "react";

import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/lib/utils";

const modes = [
  ["light", "Light"],
  ["dark", "Dark"],
  ["system", "System"],
] as const;

const contrasts = [
  ["standard", "Standard"],
  ["medium", "Medium"],
  ["high", "High"],
] as const;

function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly (readonly [T, string])[];
  value: T;
  onChange: (value: T) => void;
}) {
  const labelId = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  // Roving focus: arrow keys move selection, only the selected button is tabbable.
  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = options.length - 1;
    let next: number;

    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        next = index === last ? 0 : index + 1;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        next = index === 0 ? last : index - 1;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = last;
        break;
      default:
        return;
    }

    event.preventDefault();
    onChange(options[next][0]);
    buttons.current[next]?.focus();
  }

  return (
    <div className="flex flex-col gap-1.5">
      <span id={labelId} className="text-sm text-on-surface-variant">
        {label}
      </span>

      <div
        role="radiogroup"
        aria-labelledby={labelId}
        className="inline-flex max-w-full items-stretch rounded-full border border-outline-variant bg-surface"
      >
        {options.map(([key, text], index) => {
          const selected = key === value;

          return (
            <button
              key={key}
              ref={(element) => {
                buttons.current[index] = element;
              }}
              type="button"
              role="radio"
              aria-checked={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => onChange(key)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={cn(
                "group/segment relative inline-flex h-8 min-w-26 flex-1 basis-0 cursor-pointer items-center justify-center gap-0 px-3 text-sm font-medium whitespace-nowrap text-on-surface select-none outline-none transition-[background-color,color] duration-150",
                "first:rounded-s-full last:rounded-e-full not-first:border-s not-first:border-outline-variant",
                "hover:bg-surface-container-high",
                "aria-checked:gap-2 aria-checked:bg-secondary-container aria-checked:text-on-secondary-container",
                "focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-secondary",
              )}
            >
              <Check
                aria-hidden="true"
                className="h-4 w-0 shrink-0 opacity-0 transition-[width,opacity] duration-200 group-aria-checked/segment:w-4 group-aria-checked/segment:opacity-100 motion-reduce:transition-none"
              />
              <span className="text-center">{text}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function ThemeSwitcher() {
  const { theme, setTheme, contrast, setContrast } = useTheme();

  return (
    <div className="flex flex-wrap gap-6">
      <Segmented label="Theme" options={modes} value={theme} onChange={setTheme} />
      <Segmented label="Contrast" options={contrasts} value={contrast} onChange={setContrast} />
    </div>
  );
}
