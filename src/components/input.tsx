import type { ComponentProps } from "react";
import cn from "classnames";

interface InputProps extends ComponentProps<"input"> {
  title?: string;
}

export function Input({ title, className, ...props }: InputProps) {
  return (
    <label className="w-full group/input">
      {title && (
        <span
          className={cn(
            `
              block mb-2 text-[0.625rem] leading-3.5 font-bold uppercase 
              text-gray-200
              group-focus-within/input:text-green-100
            `,
          )}
        >
          {title}
        </span>
      )}
      <input
        className={cn(
          `
        p-4 border rounded-md text-sm leading-4.5 text-gray-100 outline-none group/input
        placeholder:text-sm placeholder:leading-4.5 placeholder:text-gray-200
        border-gray-300
        focus:border-[1.5px] focus:border-green-100
        `,
          className,
        )}
        {...props}
      />
    </label>
  );
}
