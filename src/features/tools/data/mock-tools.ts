import type { Tool } from "@/types";

export const MOCK_TOOLS: Tool[] = [
  {
    id: "t1",
    name: "Osciloscopio Tektronix TBS1052B",
    description:
      "Osciloscopio digital de 2 canales para pruebas de electrónica",
    category: "Medición",
    type: "unique",
    status: "in-use",
    serialNumber: "SN-09234-TEK",
    assignedTo: "user_45",
    location: "Laboratorio 2 - Estante A",
    createdAt: new Date().toISOString(),
  },
  {
    id: "t2",
    name: "Martillo Forjado",
    description: "Martillo de carpintería, mango de fibra, cabeza forjada",
    category: "Carpintería",
    type: "stock",
    status: "available",
    stock: { total: 20, available: 15, inUse: 3, damaged: 2 },
    location: "Almacén Central - Caja 5",
    createdAt: new Date().toISOString(),
  },
  {
    id: "t3",
    name: "Alicates Universales",
    description: "Juego de alicates para uso general",
    category: "Electricidad",
    type: "stock",
    status: "available",
    stock: { total: 50, available: 45, inUse: 3, damaged: 2 },
    location: "Almacén Central",
    createdAt: new Date().toISOString(),
  },
];
