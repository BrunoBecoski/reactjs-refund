import type { ComponentProps } from "react";
import cn from "classnames";

interface ButtonProps extends ComponentProps<"button"> {}

export function Button({ className, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "w-full rounded-lg py-4 px-5 text-white font-bold leading-4.5 cursor-pointer bg-green-100 hover:not-disabled:bg-green-200 disabled:opacity-50 disabled:cursor-not-allowed transition",
        className,
      )}
      {...props}
    />
  );
}
