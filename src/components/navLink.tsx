import type { ComponentProps } from "react";
import cn from "classnames";

interface NavLinkProps extends ComponentProps<"a"> {
  active: boolean;
}

export function NavLink({ active, className, ...props }: NavLinkProps) {
  return (
    <a
      className={cn(
        `
          text-sm leading-3.5 font-semibold px-5 py-3 cursor-pointer transitions
          text-gray-200
          hover:text-green-100
        `,
        active && "text-green-100",
        className,
      )}
      {...props}
    />
  );
}
