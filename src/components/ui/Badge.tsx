import type { HTMLAttributes, ReactNode } from "react";

export type BadgeVariant =
  | "success"
  | "pending"
  | "revision"
  | "rejected"
  | "neutral";

type BadgeProps = Omit<HTMLAttributes<HTMLSpanElement>, "children"> & {
  children: ReactNode;
  variant?: BadgeVariant;
};

export function Badge({
  children,
  className,
  variant = "neutral",
  ...props
}: BadgeProps) {
  const classes = ["ui-badge", `ui-badge--${variant}`, className]
    .filter(Boolean)
    .join(" ");

  return (
    <span {...props} className={classes}>
      {children}
    </span>
  );
}
