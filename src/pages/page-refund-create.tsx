import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "../components/button";
import { Container } from "../components/container";
import { Input } from "../components/input";
import { InputFile } from "../components/input-file";
import { Select } from "../components/select";

const refundCreateFormSchema = z.object({
  title: z
    .string({ error: "Título obrigatório" })
    .min(5, { error: "Título obrigatório" }),
  category: z.string({ error: "Categoria obrigatório" }),
  value: z
    .string({ error: "Valor obrigatório" })
    .min(1, "Valor obrigatório")
    .transform((value) => {
      const numbersOnly = value.replace(/\D/g, "");
      return numbersOnly ? Number(numbersOnly) / 100 : 0;
    })
    .pipe(z.number().positive("Valor deve ser positivo")),
  receipt: z
    .instanceof(FileList)
    .refine((file) => file.length > 0, {
      error: "PDF obrigatório",
    })
    .refine(
      (files) => files.length === 0 || files[0]?.type === "application/pdf",
      {
        error: "Arquivo deve ser um PDF",
      },
    ),
});

type RefundCreateFormSchemaType = z.infer<typeof refundCreateFormSchema>;

export function PageRefundCreate() {
  const methods = useForm<RefundCreateFormSchemaType>({
    defaultValues: {
      title: "",
      category: "",
      value: undefined,
      receipt: undefined,
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = methods;

  function onHandleSubmit(payload: RefundCreateFormSchemaType) {
    console.log(payload);
  }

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

      <FormProvider {...methods}>
        <form
          onSubmit={handleSubmit(onHandleSubmit)}
          className="flex flex-col gap-6"
        >
          <Input
            label="Nome da solicitação"
            formatter="title"
            className="flex-1"
            {...register("title")}
          />
          <div className="flex gap-4">
            <Select
              name="category"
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
              formatter="value"
              className="flex-1"
              placeholder="R$ 00,00"
              {...register("value")}
            />
          </div>

          <InputFile label="Comprovante" {...register("receipt")} />

          <Button type="submit">Enviar</Button>
        </form>
      </FormProvider>
    </Container>
  );
}
