import { Lock } from "lucide-react";
import { LoginForm } from "@/components/login-form";
import { Logo } from "@/components/logo";

export default function Home() {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-background p-4">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center space-y-4 mb-8">
            <div className="rounded-full bg-primary p-4 text-primary-foreground shadow-lg">
                <Lock className="h-8 w-8" />
            </div>
            <h1 className="text-3xl font-bold tracking-tighter text-primary">
                Welcome to RoleChanger
            </h1>
            <p className="text-center text-muted-foreground">
                Please sign in to access the dashboard and manage user permissions.
            </p>
        </div>
        <LoginForm />
      </div>
    </main>
  );
}
