import type { ChangeEvent, ComponentProps } from "react";
import cn from "classnames";

function formatTitle(value: string) {
  return value
    .replace(/[^a-zA-ZÀ-ÿ\s]/g, "")
    .replace(/ {2,}/g, " ")
    .trimStart()
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

interface InputProps extends ComponentProps<"input"> {
  label?: string;
  formatter?: "title" | "value";
}

export function Input({
  label,
  formatter,
  onChange,
  className,
  ...props
}: InputProps) {
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const value = event.target.value;

    if (formatter === "title") {
      event.target.value = formatTitle(value);
    }
    if (formatter === "value") {
      event.target.value = value;
    }

    onChange?.(event);
  }

  return (
    <label className={cn("w-full group", className)}>
      {label && (
        <span
          className={cn(
            `
              block mb-2 text-[0.625rem] leading-3.5  uppercase 
              text-gray-200
              group-focus-within:text-green-100
            `,
          )}
        >
          {label}
        </span>
      )}
      <input
        className={`
          w-full h-12.5 p-4 border rounded-md text-sm leading-4.5 text-gray-100 outline-none
          placeholder:text-sm placeholder:leading-4.5 placeholder:text-gray-200
          border-gray-300
          focus:border-[1.5px] focus:border-green-100
          `}
        onChange={handleChange}
        {...props}
      />
    </label>
  );
}
