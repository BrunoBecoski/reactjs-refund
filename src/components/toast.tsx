import { useEffect, useRef, useState } from "react";
import cn from "classnames";
import {
  Description,
  Provider,
  Root,
  Title,
  Viewport,
} from "@radix-ui/react-toast";

import { Button } from "./button";

interface ToastProps {
  buttonTitle: string;
  buttonFunction: () => void;
  title: string;
  message: string;
  status: "success" | "error";
}

export function Toast({
  buttonTitle,
  buttonFunction,
  title,
  message,
  status,
}: ToastProps) {
  const [open, setOpen] = useState(false);
  const timerRef = useRef(0);

  function handleClick() {
    buttonFunction();

    setOpen(false);

    window.clearTimeout(timerRef.current);

    timerRef.current = window.setTimeout(() => {
      setOpen(true);
    }, 100);
  }

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  });

  return (
    <Provider>
      <Button title={buttonTitle} onClick={handleClick}>
        {buttonTitle}
      </Button>

      <Root
        open={open}
        onOpenChange={setOpen}
        duration={1000}
        className={cn(`
         p-4 m-4 rounded-lg
          data-[state=open]:animate-slideIn
          data-[state=closed]:animate-hide
          ${status === "success" && "bg-green-100/30"}
          ${status === "error" && "bg-red-100/30"}
        `)}
      >
        <Title className="text-lg font-bold leading-5 text-gray-100 mb-2">
          {title}
        </Title>
        <Description asChild>
          <p className="text-sm leading-4.5 text-gray-200">{message}</p>
        </Description>
      </Root>

      <Viewport className="fixed bottom-0 right-0" />
    </Provider>
  );
}
