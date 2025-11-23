import Link from "next/link";
import Image from "next/image";

export function Logo() {
  return (
    <Link href="/dashboard" className="flex items-center gap-2 font-semibold text-primary">
      <Image 
        src="/aspy-logo.svg" 
        alt="ASPY Prevención"
        width={140}
        height={40}
        className="dark:filter dark:invert"
        />
    </Link>
  );
}
