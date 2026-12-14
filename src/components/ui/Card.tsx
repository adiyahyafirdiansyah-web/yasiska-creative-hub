import type { HTMLAttributes, ReactNode } from "react";

type CardProps = Omit<HTMLAttributes<HTMLElement>, "children"> & {
  as?: "article" | "div" | "section";
  children: ReactNode;
  padding?: "compact" | "comfortable";
};

export function Card({
  as: Element = "article",
  children,
  className,
  padding = "comfortable",
  ...props
}: CardProps) {
  const classes = ["ui-card", `ui-card--${padding}`, className]
    .filter(Boolean)
    .join(" ");

  return (
    <Element {...props} className={classes}>
      {children}
    </Element>
  );
}
