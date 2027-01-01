import { useController, useFormContext } from "react-hook-form";
import cn from "classnames";
import {
  Content,
  Group,
  Icon,
  Item,
  ItemIndicator,
  ItemText,
  Portal,
  Root,
  ScrollDownButton,
  ScrollUpButton,
  Trigger,
  Value,
  Viewport,
} from "@radix-ui/react-select";
import {
  ArrowDownIcon,
  CaretDownIcon,
  CaretUpDownIcon,
  CheckIcon,
} from "@phosphor-icons/react";

interface SelectProps {
  label: string;
  items: {
    title: string;
    value: string;
  }[];
  name: string;
  placeholder: string;
  title: string;
  disabled?: boolean;
  error?: string;
}

export function Select({
  label,
  items,
  name,
  title,
  placeholder,
  disabled,
  error,
}: SelectProps) {
  const { control } = useFormContext();
  const { field } = useController({
    name,
    control,
  });

  return (
    <div>
      <Root
        name={field.name}
        value={field.value ?? ""}
        onValueChange={field.onChange}
        disabled={disabled || field.disabled}
      >
        <div className="flex-1">
          {label && (
            <span
              className={cn(
                `
                block mb-2 text-[0.625rem] leading-3.5 uppercase 
                text-gray-200
              `,
              )}
            >
              {label}
            </span>
          )}
          <Trigger
            ref={field.ref}
            onBlur={field.onBlur}
            title={title}
            className={`
              flex w-full h-12.5 items-center justify-between p-4 border rounded-md text-sm leading-4.5 text-gray-100 cursor-pointer outline-none
            border-gray-300
              focus:border-[1.5px] focus:border-green-100 
          `}
          >
            <Value placeholder={placeholder} />
            <Icon>
              <CaretDownIcon
                size={20}
                className="text-gray-300 in-focus:text-green-100"
              />
            </Icon>
          </Trigger>
        </div>

        <Portal>
          <Content className="w-full rounded-lg bg-gray-500 border border-gray-300">
            <ScrollUpButton className="text-gray-300">
              <CaretUpDownIcon />
            </ScrollUpButton>

            <Viewport>
              <Group>
                {items.map((item) => (
                  <Item
                    key={item.value}
                    value={item.value}
                    className="flex items-center justify-between cursor-pointer px-4 py-3 outline-none hover:bg-gray-400"
                  >
                    <ItemText>
                      <span className="text-sm leading-3.5 text-gray-100">
                        {item.title}
                      </span>
                    </ItemText>
                    <ItemIndicator>
                      <CheckIcon size={20} className="text-green-100" />
                    </ItemIndicator>
                  </Item>
                ))}
              </Group>
              <ScrollDownButton>
                <ArrowDownIcon />
              </ScrollDownButton>
            </Viewport>
          </Content>
        </Portal>
      </Root>

      <div className="h-3.5">
        {error && <span className="text-[0.625rem] text-red-100">{error}</span>}
      </div>
    </div>
  );
}
