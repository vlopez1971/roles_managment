import { PermissionsTree } from "./components/permissions-tree";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function DashboardPage() {
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl">User Role Permissions</CardTitle>
        <CardDescription>
          Select the permissions to assign to the user role. Parent selections will cascade to all children.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <PermissionsTree />
      </CardContent>
    </Card>
  );
}
