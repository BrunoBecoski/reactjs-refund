import { useState, type ChangeEvent, type ComponentProps } from "react";
import cn from "classnames";
import { CloudArrowUpIcon } from "@phosphor-icons/react";

interface InputFileProps extends ComponentProps<"input"> {
  label: string;
  name: string;
  accept: string;
  error?: string;
}

export function InputFile({
  label,
  className,
  onChange,
  error,
  title,
  ...props
}: InputFileProps) {
  const [fileName, setFileName] = useState<string | null>(null);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    setFileName(file ? file.name : null);

    onChange?.(event);
  }

  return (
    <div>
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
          title={title}
          className={`
          flex items-center justify-between border rounded-md cursor-pointer
        border-gray-300
          group-focus-within:focus:border-[1.5px] group-focus-within:border-green-100
        `}
        >
          <input
            type="file"
            className="absolute opacity-0 pl-4 cursor-pointer text-sm leading-4.5 text-gray-200"
            onChange={handleChange}
            {...props}
          />
          <span
            className={cn(
              "text-sm leading-4.5 ml-4",
              fileName ? "text-gray-100 font-semibold" : "text-gray-200",
            )}
          >
            {fileName ?? "Selecione um arquivo"}
          </span>
          <div
            className={`
            flex items-center justify-center min-w-12.5 max-w-12.5 min-h-12.5 max-h-12.5 cursor-pointer rounded-md
          bg-green-100 group-focus-within:bg-green-200 group-hover:bg-green-200
          `}
          >
            <CloudArrowUpIcon size={24} className="text-white" />
          </div>
        </div>
      </label>

      <div className="h-3.5">
        {error && <span className="text-[0.625rem] text-red-500">{error}</span>}
      </div>
    </div>
  );
}
