import { useEffect } from "react";

import { fetcher } from "../helpers/api";
import { Container } from "../components/container";
import { Input } from "../components/input";
import { IconButton } from "../components/icon-button";

export function PageRefundsList() {
  async function getRefunds() {
    const refunds = await fetcher("/refunds");
    console.log(refunds);
  }

  useEffect(() => {
    getRefunds();
  }, []);

  return (
    <Container>
      <h1 className="text-xl font-bold leading-5 text-gray-100">
        Solicitações
      </h1>

      <div className="flex gap-3 mt-6 pb-6 border-b border-gray-400">
        <Input placeholder="Pesquisar pelo nome" className="w-full" />
        <IconButton title="Pesquisar" icon="MagnifyingGlass" />
      </div>
    </Container>
  );
}
