import type { ComponentProps } from "react";
import cn from "classnames";
import { CloudArrowUpIcon } from "@phosphor-icons/react";

interface InputFileProps extends ComponentProps<"input"> {
  label?: string;
}

export function InputFile({ label, className, ...props }: InputFileProps) {
  return (
    <label className={cn("w-full group", className)}>
      {label && (
        <span
          className={cn(
            `
              block mb-2 text-[0.625rem] leading-3.5 uppercase 
              text-gray-200
              group-focus-within:text-green-100
              
            `,
          )}
        >
          {label}
        </span>
      )}
      <div
        className={`
          flex items-center justify-between border rounded-md cursor-pointer
        border-gray-300
          group-focus-within:focus:border-[1.5px] group-focus-within:border-green-100
        `}
      >
        <input
          type="file"
          className="absolute opacity-0 pl-4 cursor-pointer text-sm leading-4.5 text-gray-200"
          {...props}
        />
        <span className="text-sm leading-4.5 ml-4 text-gray-200">
          Selecione um arquivo PDF
        </span>
        <div
          className={`
            flex items-center justify-center size-12.5 cursor-pointer rounded-md
          bg-green-100 group-focus-within:bg-green-200 group-hover:bg-green-200
          `}
        >
          <CloudArrowUpIcon size={24} className="text-white" />
        </div>
      </div>
    </label>
  );
}
