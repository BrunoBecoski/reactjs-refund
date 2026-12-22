import type { ComponentProps } from "react";

interface SelectProps extends ComponentProps<"select"> {
  label: string;
  items: {
    title: string;
    value: string;
  }[];
}

export function Select({ label, items, ...props }: SelectProps) {
  return (
    <label>
      {label}
      <select {...props}>
        <option value="">Selecione</option>
        {items.map((item) => (
          <option value={item.value}>{item.title}</option>
        ))}
      </select>
    </label>
  );
}
