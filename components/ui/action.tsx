import type { ComponentProps } from "react";
import Link from "next/link";

type Style = { variant?: "primary" | "secondary" | "text" };

export function ActionLink({
  variant = "primary",
  ...props
}: Style & ComponentProps<typeof Link>) {
  return <Link {...props} className={`action ${variant}`} />;
}

export function Button({
  variant = "primary",
  ...props
}: Style & ComponentProps<"button">) {
  return <button type="button" {...props} className={`action ${variant}`} />;
}
