import { z } from "zod";

const baseToolSchema = {
  name: z.string().min(2, "Campo obligatorio"),
  description: z.string().optional(),
  imageUrl: z.string().nullable().optional(),
  location: z.string().optional(),
};

const toolSchema = z.discriminatedUnion("type", [
  z.object({
    ...baseToolSchema,
    type: z.literal("stock"),
    stock: z.number("Campo obligatorio").min(1, "Stock minimo 1"),
    serialNumber: z.string().optional().nullable(),
  }),
  z.object({
    ...baseToolSchema,
    type: z.literal("unique"),
    stock: z.number().optional(),
    serialNumber: z.string("Campo obligatorio").min(3, "Ingrese un SN valido"),
  }),
]);

type ToolFormValues = z.infer<typeof toolSchema>;

export { toolSchema, type ToolFormValues };
