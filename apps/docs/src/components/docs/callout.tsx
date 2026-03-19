import type React from "react";
import type { PropsWithChildren } from "react";

interface CalloutProps extends PropsWithChildren {
  type?: "info" | "warning" | "error";
  title?: string;
}

const styles = {
  info: "border-blue-500 bg-blue-50 dark:bg-blue-950",
  warning: "border-yellow-500 bg-yellow-50 dark:bg-yellow-950",
  error: "border-red-500 bg-red-50 dark:bg-red-950",
};

export function Callout({ type = "info", title, children }: CalloutProps): React.ReactElement {
  return (
    <div className={`my-4 rounded-lg border-l-4 p-4 ${styles[type]}`}>
      {title ? <p className="mb-1 font-semibold">{title}</p> : null}
      <div className="text-sm">{children}</div>
    </div>
  );
}
