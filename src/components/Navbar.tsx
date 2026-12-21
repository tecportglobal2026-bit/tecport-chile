"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, User, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const companyLinks = [
  { name: "Acerca de Tecport Chile", href: "/compania/acerca-de" },
  { name: "Misión y Visión", href: "/compania/mision-y-vision" },
  { name: "Código de Conducta", href: "/compania/codigo-de-conducta" },
];

const representationLinks = [
  { name: "CVS Ferrari", href: "/representaciones/cvs-ferrari" },
  { name: "Ram Spreaders", href: "/representaciones/ram-spreaders" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const closeTimer = useRef<number | null>(null);
  const navRef = useRef<HTMLElement>(null);

  const clearCloseTimer = () => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const openDropdown = (name: string) => {
    clearCloseTimer();
    setOpenMenu(name);
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 180);
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (!navRef.current?.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      clearCloseTimer();
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const linkClass = (active: boolean) =>
    `font-medium transition-all duration-500 font-sans uppercase tracking-wider text-sm ${
      active ? "text-accent" : "text-gray-300 hover:text-white"
    }`;

  return (
    <nav
      ref={navRef}
      className={`fixed z-50 transition-all duration-500 ease-in-out top-0 left-0 w-full ${
        mobileMenuOpen
          ? "bg-transparent border-transparent"
          : isScrolled
            ? "bg-black/40 backdrop-blur-md lg:bg-black/20 lg:backdrop-blur-xl border-b border-white/10"
            : "bg-transparent border-transparent"
      } lg:left-1/2 lg:-translate-x-1/2 ${
        isScrolled
          ? "lg:top-8 lg:w-max lg:rounded-full lg:border lg:border-white/10 lg:bg-white/5 lg:backdrop-blur-2xl lg:shadow-xl lg:py-0 lg:scale-[0.85] lg:origin-top"
          : "lg:top-0 lg:w-full lg:rounded-none lg:border-none lg:bg-transparent lg:backdrop-blur-none lg:shadow-none lg:py-4 lg:scale-100 lg:origin-top"
      }`}
    >
      <div
        className={`relative z-50 flex justify-between items-center transition-all duration-500 ${
          isScrolled
            ? "px-6 py-4 lg:px-12 lg:py-3.5 lg:gap-10 w-full max-w-7xl mx-auto"
            : "px-6 py-4 lg:px-8 lg:py-2 lg:gap-0 w-full max-w-7xl mx-auto"
        }`}
      >
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center transition-transform hover:scale-105 active:scale-95 shrink-0"
        >
          <Image
            src="/images/logo-tecport-blanco.png"
            alt="Tecport"
            width={160}
            height={40}
            className={`${isScrolled ? "h-6" : "h-9 lg:h-10"} w-auto object-contain block transition-all duration-500 origin-left shrink-0`}
            style={{ width: "auto" }}
            priority
          />
        </Link>

        <div className="hidden lg:flex items-center gap-6">
          <div
            className="relative"
            onMouseEnter={() => openDropdown("compania")}
            onMouseLeave={scheduleClose}
          >
            <button
              type="button"
              aria-expanded={openMenu === "compania"}
              aria-haspopup="true"
              onClick={() => openDropdown("compania")}
              className={`flex items-center gap-1 ${linkClass(pathname.startsWith("/compania"))}`}
            >
              Compañía
              <ChevronDown size={14} />
            </button>
            {openMenu === "compania" && (
              <div className="absolute left-0 top-full z-50 pt-3">
                <div className="w-64 overflow-hidden rounded-xl border border-white/10 bg-primary/95 shadow-xl backdrop-blur-xl">
                  <div className="flex flex-col py-1">
                    {companyLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`px-4 py-2 text-left text-xs font-medium transition-colors hover:bg-white/10 ${
                          pathname === item.href ? "text-accent" : "text-gray-300"
                        }`}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link href="/servicios" className={linkClass(pathname === "/servicios")}>
            Servicios
          </Link>

          <div
            className="relative"
            onMouseEnter={() => openDropdown("representaciones")}
            onMouseLeave={scheduleClose}
          >
            <button
              type="button"
              aria-expanded={openMenu === "representaciones"}
              aria-haspopup="true"
              onClick={() => openDropdown("representaciones")}
              className={`flex items-center gap-1 ${linkClass(pathname.startsWith("/representaciones"))}`}
            >
              Representaciones
              <ChevronDown size={14} />
            </button>
            {openMenu === "representaciones" && (
              <div className="absolute left-0 top-full z-50 pt-3">
                <div className="w-52 overflow-hidden rounded-xl border border-white/10 bg-primary/95 shadow-xl backdrop-blur-xl">
                  <div className="flex flex-col py-1">
                    {representationLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`px-4 py-2 text-left text-xs font-medium transition-colors hover:bg-white/10 ${
                          pathname === item.href ? "text-accent" : "text-gray-300"
                        }`}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link href="/servicios-especiales" className={linkClass(pathname === "/servicios-especiales")}>
            Servicios especiales
          </Link>
          <Link href="/repuestos" className={linkClass(pathname === "/repuestos")}>
            Repuestos
          </Link>
          <Link href="/contacto" className={linkClass(pathname === "/contacto")}>
            Contacto
          </Link>
          <Link href="/denuncias" className={linkClass(pathname === "/denuncias")}>
            Denuncias
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden h-5 w-[1px] bg-white/20 lg:block"></div>
          <Link
            href="/admin"
            title="Login"
            aria-label="Entrar al panel de administración"
            className="text-white hover:text-accent transition-colors p-1"
          >
            <User size={20} strokeWidth={1.8} className="transition-all duration-500" />
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-white lg:hidden"
            aria-label="Menú"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/95 backdrop-blur-sm pt-24 px-6 overflow-y-auto"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div className="flex flex-col gap-6 items-center text-center" onClick={(event) => event.stopPropagation()}>
            {companyLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`font-medium text-xl transition-colors ${
                  pathname === item.href ? "text-accent" : "text-white"
                }`}
              >
                {item.name}
              </Link>
            ))}
            <Link href="/servicios" className={`font-medium text-xl ${pathname === "/servicios" ? "text-accent" : "text-white"}`}>
              Servicios
            </Link>
            {representationLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`font-medium text-xl transition-colors ${
                  pathname === item.href ? "text-accent" : "text-white"
                }`}
              >
                {item.name}
              </Link>
            ))}
            <Link
              href="/servicios-especiales"
              className={`font-medium text-xl ${pathname === "/servicios-especiales" ? "text-accent" : "text-white"}`}
            >
              Servicios especiales
            </Link>
            <Link href="/repuestos" className={`font-medium text-xl ${pathname === "/repuestos" ? "text-accent" : "text-white"}`}>
              Repuestos
            </Link>
            <Link href="/contacto" className={`font-medium text-xl ${pathname === "/contacto" ? "text-accent" : "text-white"}`}>
              Contacto
            </Link>
            <Link href="/denuncias" className={`font-medium text-xl ${pathname === "/denuncias" ? "text-accent" : "text-white"}`}>
              Denuncias
            </Link>
            <Link href="/admin" title="Login" aria-label="Entrar al panel de administración" className="text-white hover:text-accent transition-colors pt-2">
              <User size={24} strokeWidth={2} />
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
