"use client";

import { useState } from "react";
import { PermissionsTree } from "./components/permissions-tree";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { applications } from "@/lib/data";

export default function DashboardPage() {
  const [selectedApp, setSelectedApp] = useState<string | undefined>(undefined);

  const appKeys = Object.keys(applications);

  return (
    <div className="space-y-6">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl">Seleccionar Aplicación</CardTitle>
          <CardDescription>
            Elige una aplicación para gestionar sus permisos de rol de usuario.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Select onValueChange={setSelectedApp} value={selectedApp}>
            <SelectTrigger className="w-full md:w-1/2 lg:w-1/3">
              <SelectValue placeholder="Selecciona una aplicación" />
            </SelectTrigger>
            <SelectContent>
              {appKeys.map((appKey) => (
                <SelectItem key={appKey} value={appKey}>
                  {appKey}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {selectedApp && (
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl">
              Permisos de Rol de Usuario para {selectedApp}
            </CardTitle>
            <CardDescription>
              Selecciona los permisos para asignar al rol de usuario. Las
              selecciones de los padres se aplicarán a todos los hijos.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <PermissionsTree application={selectedApp} />
          </CardContent>
        </Card>
      )}
    </div>
  );
}