"use client";

import type { ReactNode } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

export type SegmentedOption<T extends string> = { value: T; label: ReactNode };

type SegmentedControlProps<T extends string> = {
  options: readonly SegmentedOption<T>[];
  value: T;
  onValueChange: (value: T) => void;
  "aria-label": string;
  className?: string;
};

/** Pick one value among a few shown side by side, e.g. "sign in / create account". */
export function SegmentedControl<T extends string>({
  options,
  value,
  onValueChange,
  className,
  "aria-label": ariaLabel,
}: SegmentedControlProps<T>) {
  return (
    <Tabs value={value} onValueChange={(next) => onValueChange(next as T)}>
      <TabsList
        aria-label={ariaLabel}
        className={cn("flex h-auto w-full border border-foreground/20 bg-transparent text-foreground", className)}
      >
        {options.map((option) => (
          <TabsTrigger
            key={option.value}
            value={option.value}
            className="flex-1 rounded py-2 data-[state=inactive]:hover:bg-foreground/5 data-[state=active]:bg-[#AF80FF] data-[state=active]:text-white"
          >
            {option.label}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
