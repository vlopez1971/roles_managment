import type { PermissionNode } from "@/types";

export const permissionsData: PermissionNode[] = [
  {
    id: "1",
    label: "Antecedentes",
    children: [
      { id: "1.1", label: "Alergia" },
      { id: "1.2", label: "Antecedentes familiares" },
    ],
  },
  {
    id: "2",
    label: "Hábitos",
    children: [
      { id: "2.1", label: "Medicamentos" },
      { id: "2.2", label: "Dieta" },
    ],
  },
  {
    id: "3",
    label: "Analíticas",
    children: [
      { id: "3.1", label: "Peticiones" },
      { id: "3.2", label: "Aclaraciones" },
      { id: "3.3", label: "Resultados" },
    ],
  },
];
