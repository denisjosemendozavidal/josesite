import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="border-b-2 border-accent bg-background">
      <div className="container mx-auto flex items-center gap-6 px-4 py-4">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <Image
            src="/images/logo.png"
            alt="C.A.P.S.T.T.MER - Caja de Ahorro y Préstamo Socialista"
            width={48}
            height={48}
            className="h-12 w-auto"
          />
        </Link>
        <Link href="/" className="font-semibold text-primary">
          Inicio
        </Link>
        <Link href="/reviews" className="text-secondary hover:text-primary transition-colors">
          Reseñas
        </Link>
        <Link href="/about" className="text-secondary hover:text-primary transition-colors">
          Nosotros
        </Link>
        <Link href="/announcements" className="text-secondary hover:text-primary transition-colors">
          Avisos
        </Link>
      </div>
    </nav>
  );
}
