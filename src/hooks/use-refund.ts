import { api } from "../helpers/api";
import type { CreateRefundFormSchemaOutputType } from "../pages/page-refund-create";

export function useRefund() {
  async function createRefund(payload: CreateRefundFormSchemaOutputType) {
    try {
      const receiptResponse = await api.post(
        `/receipts`,
        {
          receiptFile: payload.receipt[0],
        },
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      await api.post(`/refunds`, {
        title: payload.title,
        category: payload.category,
        value: payload.value,
        receipt: receiptResponse.data.receipt.id,
      });
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  return {
    createRefund,
  };
}
