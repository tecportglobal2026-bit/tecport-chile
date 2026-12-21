import Image from "next/image";
import Link from "next/link";
import { chileContactEmail } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-16 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <Image
          src="/images/logo-tecport-blanco.png"
          alt="Tecport Chile"
          width={140}
          height={28}
          className="h-4 md:h-5 w-auto object-contain"
          style={{ width: "auto" }}
        />
        <div className="flex flex-col gap-2 text-sm text-light md:items-end">
          <a href={`mailto:${chileContactEmail}`} className="hover:text-white transition-colors">
            E-mail {chileContactEmail}
          </a>
          <Link href="/denuncias-internas" className="hover:text-accent transition-colors">
            Denuncias Internas
          </Link>
        </div>
      </div>
    </footer>
  );
}
