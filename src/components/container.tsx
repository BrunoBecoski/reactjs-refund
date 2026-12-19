import type { ComponentProps } from "react";
import cn from "classnames";

interface ContainerProps extends ComponentProps<"div"> {}

export function Container({ className, ...props }: ContainerProps) {
  return (
    <div
      className={cn("m-10 p-10 bg-gray-500 rounded-2xl", className)}
      {...props}
    />
  );
}
