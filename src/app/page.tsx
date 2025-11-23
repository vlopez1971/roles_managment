import { LoginForm } from "@/components/login-form";
import { Logo } from "@/components/logo";

export default function Home() {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-background p-4">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center space-y-4 mb-8">
            <div className="w-48">
              <Logo />
            </div>
            <h1 className="text-3xl font-bold tracking-tighter text-primary">
                Gestión de Permisos
            </h1>
            <p className="text-center text-muted-foreground">
                Inicia sesión para gestionar los permisos de usuario.
            </p>
        </div>
        <LoginForm />
      </div>
    </main>
  );
}
