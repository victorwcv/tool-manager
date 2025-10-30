import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { LoanFormValues } from "../schemas/loanFormSchema";
import { loanFormSchema } from "../schemas/loanFormSchema";
import { useCreateLoan } from "@/features/loan";
import { MOCK_TOOLS as tools } from "@/features/tools";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SignaturePad } from "@/components";
import { Loader } from "lucide-react";

export const LoanForm: React.FC = () => {
  const form = useForm<LoanFormValues>({
    resolver: zodResolver(loanFormSchema),
    defaultValues: {
      toolId: "",
      borrowerName: "",
      otNumber: "",
      days: 1,
      signature: "",
    },
  });

  const { mutateAsync, isPending } = useCreateLoan();

  const onSubmit = (data: LoanFormValues) => {
    const tool = tools.find((t) => t.id === data.toolId)!;
    mutateAsync({ ...data, toolName: tool.name, tool });
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {/* Columna 1 */}
        <div className="space-y-5">
          <FormField
            control={form.control}
            name="toolId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Herramienta</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Selecciona herramienta" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {tools.map((t) => (
                      <SelectItem key={t.id} value={t.id}>
                        {t.name} (stock: {t.stock?.total})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="borrowerName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nombre técnico</FormLabel>
                <FormControl>
                  <Input placeholder="Juan Pérez" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="otNumber"
            render={({ field }) => (
              <FormItem>
                <FormLabel>OT</FormLabel>
                <FormControl>
                  <Input placeholder="OT-2025-112" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="days"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Días de préstamo</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="number"
                    min="1"
                    max="30"
                    onChange={(e) => field.onChange(Number(e.target.value))}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {/* Columna 2 */}
        <div className="space-y-5">
          <FormField
            control={form.control}
            name="signature"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Firma digital</FormLabel>
                <FormControl>
                  <SignaturePad onChange={field.onChange} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {/* Botón full-width bajo columnas */}
        <div className="md:col-span-2 ">
          <div className="w-full sm:w-2xl mx-auto">
            <Button type="submit" className="w-full py-3" disabled={isPending}>
              {isPending ? <Loader className="animate-spin" /> : "Continuar"}
            </Button>
          </div>
        </div>
      </form>
    </Form>
  );
};
