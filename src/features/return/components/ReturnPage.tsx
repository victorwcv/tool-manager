import { useState } from "react";
import { useReturnLoan } from "@/features/loan";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Undo2, Loader } from "lucide-react";

export const ReturnPage: React.FC = () => {
  const [code, setCode] = useState("");
  const { mutate, isPending } = useReturnLoan();

  const handleReturn = () => {
    const codeClean = code.trim().toUpperCase();
    if (!codeClean) return toast.error("Ingresa el número de voucher");
    mutate(codeClean, { onSuccess: () => setCode("") });
  };

  return (
    <div className="w-full">
      <h1 className="text-2xl font-bold text-center mb-6">
        Devolver herramienta
      </h1>

      <div className="grid grid-cols-1 gap-6">
        {/* Columna 1 */}
        <div className="space-y-5">
          <label className="text-sm font-medium">Código de voucher</label>
          <Input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="TB-25-0001"
            className="uppercase"
          />
        </div>

        {/* Columna 2 → información útil (opcional) */}
        <div className="space-y-2 text-sm text-muted-foreground">
          <p className="flex items-center gap-2">
            <Undo2 className="w-4 h-4" />
            Escribe el código que aparece en tu voucher.
          </p>
          <p>
            Si devuelves antes de tiempo, el stock se libera inmediatamente.
          </p>
        </div>

        {/* Botón bajo columnas */}
        <div className="w-full sm:w-2xl mx-auto">
          <Button
            onClick={handleReturn}
            disabled={isPending}
            className="w-full"
          >
            {isPending ? <Loader className="animate-spin" /> : "Continuar"}
          </Button>
        </div>
      </div>
    </div>
  );
};
