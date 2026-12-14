import type { HTMLAttributes } from "react";

export function Divider({ className, ...props }: HTMLAttributes<HTMLHRElement>) {
  const classes = ["ui-divider", className].filter(Boolean).join(" ");
  return <hr {...props} className={classes} />;
}
