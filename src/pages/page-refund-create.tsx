import { Button } from "../components/button";
import { Container } from "../components/container";
import { IconButton } from "../components/iconButton";
import { Input } from "../components/input";
import { Select } from "../components/select";

export function PageRefundCreate() {
  return (
    <Container className="flex flex-col w-lg mx-auto">
      <div className="space-y-3 mb-10">
        <h1 className="text-xl font-bold leading-5 text-gray-100">
          Nova solicitação de reembolso
        </h1>
        <p className="text-sm leading-4.5 text-gray-200">
          Dados da despesa para solicitar reembolso
        </p>
      </div>

      <form className="flex flex-col gap-6">
        <Input label="Nome da solicitação" className="flex-1" />
        <div className="flex gap-4">
          <Select
            label="Categoria"
            items={[
              { title: "Alimentação ", value: "alimentation " },
              { title: " Hospedagem", value: "accommodation " },
              { title: " Transporte", value: "transport " },
              { title: "Serviços ", value: " services" },
              { title: "Outros ", value: "others" },
            ]}
          />

          <Input
            label="Valor"
            type="number"
            placeholder="0,00"
            className="flex-1"
          />
        </div>

        <div className="flex items-end">
          <Input label="Componente" />
          <IconButton icon="CloudArrowUp" />
        </div>

        <Button>Enviar</Button>
      </form>
    </Container>
  );
}
