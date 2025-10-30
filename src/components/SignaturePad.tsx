"use client";

import { useRef, useEffect } from "react";
import SignatureCanvas from "react-signature-canvas";
import { Button } from "./ui/button";

interface Props {
  onChange: (base64: string) => void;
}

export const SignaturePad: React.FC<Props> = ({ onChange }) => {
  const ref = useRef<SignatureCanvas>(null);

  useEffect(() => {
    const canvas = ref.current?.getCanvas();
    if (!canvas) return;

    const ratio = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();

    canvas.width = rect.width * ratio;
    canvas.height = rect.height * ratio;

    const ctx = canvas.getContext("2d");
    ctx?.scale(ratio, ratio);

    // Asegurar que las dimensiones visuales coincidan
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;
  }, []);

  const clear = () => {
    ref.current?.clear();
    onChange("");
  };

  const trim = () => {
    if (!ref.current?.isEmpty()) {
      onChange(ref.current!.toDataURL("image/png"));
    } else {
      onChange("");
    }
  };

  return (
    <div className="border border-gray-300 rounded p-2">
      <div className="w-full sm:h-48 h-64"> 
        <SignatureCanvas
          ref={ref}
          penColor="black"
          canvasProps={{
            className:
              "border border-gray-300 rounded w-full h-full",
          }}
          onEnd={trim}
        />
      </div>
      <div className="flex justify-end">
        <Button size="sm" onClick={clear} variant="link" className="mt-2">
          Rehacer firma
        </Button>
      </div>
   </div>
  );
};
