import { Info } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

export function Notice({ children }: { children: ReactNode }) {
  return (
    <p className="notice">
      <Info size={20} aria-hidden />
      {children}
    </p>
  );
}

export function TextField({
  id,
  label,
  error,
  ...props
}: ComponentProps<"input"> & { id: string; label: string; error?: string }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        {...props}
        id={id}
        aria-invalid={!!error}
        aria-describedby={error ? id + "-error" : undefined}
      />
      {error && (
        <p id={id + "-error"} className="text-error text-base">
          Error — {error}
        </p>
      )}
    </div>
  );
}
