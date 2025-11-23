import { ShieldCheck } from "lucide-react";
import Link from "next/link";

export function Logo() {
  return (
    <Link href="/dashboard" className="flex items-center gap-2 text-primary font-semibold">
      <ShieldCheck className="h-6 w-6" />
      <span className="text-lg font-bold">RoleChanger</span>
    </Link>
  );
}
