import { z } from "zod";

export const loanFormSchema = z.object({
  toolId: z.string().min(1, "Selecciona una herramienta"),
  borrowerName: z.string().min(2, "Nombre muy corto"),
  otNumber: z.string().min(3, "OT inválida"),
  days: z.number().min(1).max(30),
  signature: z.string().min(1, "Firma obligatoria"), // base64
});

export type LoanFormValues = z.infer<typeof loanFormSchema>;