import { useNavigate } from "react-router";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { useRefund } from "../hooks/use-refund";
import { Button } from "../components/button";
import { Container } from "../components/container";
import { Input } from "../components/input";
import { InputFile } from "../components/input-file";
import { Select } from "../components/select";
import { Toast } from "../components/toast";

const createRefundFormSchema = z.object({
  title: z
    .string({ error: "Título obrigatório" })
    .min(5, { error: "Título obrigatório" }),
  category: z.string({ error: "Categoria obrigatória" }),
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
    .refine((files) => files.length > 0, {
      message: "Recibo obrigatório",
    })
    .refine(
      (files) =>
        files.length === 0 ||
        ["image/jpeg", "image/png", "application/pdf"].includes(files[0].type),
      {
        message: "O arquivo deve ser JPG, JPEG, PNG ou PDF",
      },
    )
    .refine((files) => files.length === 0 || files[0].size <= 2 * 1024 * 1024, {
      message: "O arquivo deve ter no máximo 2MB",
    }),
});

type CreateRefundFormSchemaInputType = z.input<typeof createRefundFormSchema>;
export type CreateRefundFormSchemaOutputType = z.output<
  typeof createRefundFormSchema
>;

export function PageRefundCreate() {
  const navigate = useNavigate();
  const { createRefund } = useRefund();

  const methods = useForm<
    CreateRefundFormSchemaInputType,
    any,
    CreateRefundFormSchemaOutputType
  >({
    resolver: zodResolver(createRefundFormSchema),
    defaultValues: {
      title: undefined,
      category: undefined,
      value: undefined,
      receipt: undefined,
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = methods;

  async function onHandleSubmit(payload: CreateRefundFormSchemaOutputType) {
    try {
      await createRefund(payload);
      navigate("/");
    } catch (error) {
      console.log(error);
    }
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
          className="flex flex-col gap-5"
        >
          <Input
            label="Nome da solicitação"
            formatter="title"
            className="flex-1"
            {...register("title")}
            error={methods.formState.errors.title?.message}
          />
          <div className="grid grid-cols-[1fr_30%] gap-4">
            <Select
              name="category"
              label="Categoria"
              placeholder="Selecione"
              title="Selecione uma categoria"
              items={[
                { title: "Alimentação", value: "food" },
                { title: "Hospedagem", value: "hosting" },
                { title: "Transporte", value: "transport" },
                { title: "Serviços", value: "services" },
                { title: "Outros", value: "other" },
              ]}
              error={errors.category?.message}
            />

            <Input
              label="Valor"
              formatter="value"
              className="flex-1"
              placeholder="R$ 00,00"
              {...register("value")}
              error={errors.value?.message}
            />
          </div>

          <InputFile
            label="Comprovante"
            title="Selecione um arquivo (JPG, JPEG, PNG ou PDF)"
            accept="jpg, .jpeg, .png, .pdf"
            {...register("receipt")}
            error={errors.receipt?.message}
          />

          <Button type="submit" title="Enviar formulário" className="mt-2">
            Enviar
          </Button>
        </form>
      </FormProvider>
    </Container>
  );
}
