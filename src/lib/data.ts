import type { ApplicationPermissions } from "@/types";

export const applications: ApplicationPermissions = {
  "Maestros HIB": [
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
  ],
  "HIB": [
    {
      id: "hib-1",
      label: "Antecedentes",
      children: [
        { id: "hib-1.1", label: "Acceso opt 1" },
        { id: "hib-1.2", label: "Acceso opt 2" },
      ],
    },
    {
      id: "hib-2",
      label: "Historia Laboral",
      children: [
        { id: "hib-2.1", label: "Acceso opt 1" },
      ],
    },
    {
      id: "hib-3",
      label: "Analiticas",
      children: [
        { id: "hib-3.1", label: "Acceso opt 1" },
        { id: "hib-3.2", label: "Acceso opt 2" },
        { id: "hib-3.3", label: "Acceso opt 3" },
      ],
    },
  ]
};