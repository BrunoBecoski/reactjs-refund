import { Container } from "../components/container";
import { Input } from "../components/input";

export function PageRequests() {
  return (
    <Container>
      <h1 className="text-xl font-bold leading-5 text-gray-100">
        Solicitações
      </h1>

      <div className="flex gap-6 mt-6 pb-6 border-b border-gray-400">
        <Input placeholder="Pesquisar pelo nome" className="w-full" />
      </div>
    </Container>
  );
}
