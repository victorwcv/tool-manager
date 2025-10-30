// src/features/loan/utils/voucherPdf.ts
import jsPDF from "jspdf";
import JsBarcode from "jsbarcode";

export function buildVoucherPdf(data: {
  voucherId: string;
  toolName: string;
  borrower: string;
  dueDate: Date;
}) {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: [80, 120], // ancho 58 mm
  });

  // 1. Textos
  doc.setFontSize(10);
  doc.text("TOOL-MANAGER", 25, 10);
  doc.text(`Voucher: ${data.voucherId}`, 5, 20);
  doc.text(`Herramienta: ${data.toolName}`, 5, 30);
  doc.text(`Retira: ${data.borrower}`, 5, 40);
  doc.text(`Devolver antes: ${data.dueDate.toLocaleDateString()}`, 5, 50);

  // 2. Generar código 128 en canvas OFF-screen
  const canvas = document.createElement("canvas");
  JsBarcode(canvas, data.voucherId, {
    format: "CODE128",
    width: 1,
    height: 15,
    displayValue: false,
  });

  // 3. Inyectar imagen al PDF
  const imgData = canvas.toDataURL("image/png");
  doc.addImage(imgData, "PNG", 10, 60, 60, 15);

  // 4. Descargar
  doc.save(`${data.voucherId}.pdf`);
}