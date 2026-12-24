import type { ComponentProps } from "react";
import cn from "classnames";
import * as Icon from "@phosphor-icons/react";

interface IconButtonProps extends ComponentProps<"button"> {
  icon: keyof Omit<typeof Icon, "IconContext" | "IconBase" | "SSR">;
}

export function IconButton({ icon, className, ...props }: IconButtonProps) {
  const IconComponent = Icon[icon] as Icon.Icon;

  return (
    <button
      className={cn(
        `
         flex items-center justify-center min-w-12 max-w-12 min-h-12 max-h-12 rounded-lg cursor-pointer
        bg-green-100
        hover:not-disabled:bg-green-200 
        disabled:opacity-50 disabled:cursor-not-allowed`,
        className,
      )}
      {...props}
    >
      <IconComponent size={24} className="text-white" />
    </button>
  );
}
