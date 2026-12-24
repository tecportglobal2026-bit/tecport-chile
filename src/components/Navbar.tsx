"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Globe, Menu, User, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { translatePage, type LanguageCode } from "@/lib/pageTranslate";

const languages = [
  { code: "ES", label: "Español" },
  { code: "EN", label: "English" },
  { code: "PT", label: "Português" },
] as const;

const LANG_KEY = "tecport_cl_lang";

const LINKEDIN_URL = "https://www.linkedin.com/company/tecport-chile/home/";

function LinkedInIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function getInitialLang(): LanguageCode {
  const stored = window.localStorage.getItem(LANG_KEY);
  if (stored === "EN" || stored === "PT" || stored === "ES") return stored;
  return "ES";
}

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
  const [currentLang, setCurrentLang] = useState<LanguageCode>("ES");
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const langMenuRef = useRef<HTMLDivElement>(null);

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
    setLangMenuOpen(false);
  }, [pathname]);

  // Idioma: se guarda en el navegador y se aplica traduciendo la página al cargar.
  const handleLangSelect = (code: LanguageCode) => {
    setLangMenuOpen(false);
    setMobileMenuOpen(false);
    window.localStorage.setItem(LANG_KEY, code);
    window.location.reload();
  };

  useEffect(() => {
    const savedLang = getInitialLang();
    setCurrentLang(savedLang);
    if (savedLang === "ES") return;
    const timer = window.setTimeout(() => {
      void translatePage(savedLang);
    }, 50);
    return () => window.clearTimeout(timer);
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
      if (!langMenuRef.current?.contains(event.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setLangMenuOpen(false);
      }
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
    `whitespace-nowrap font-medium transition-all duration-500 font-sans uppercase tracking-wider text-sm ${
      active ? "text-accent" : "text-white hover:text-accent"
    }`;

  return (
    <nav
      ref={navRef}
      className={`fixed z-50 transition-all duration-500 ease-in-out top-0 left-0 w-full ${
        mobileMenuOpen
          ? "bg-transparent"
          : "bg-black/30 backdrop-blur-sm"
      } lg:left-1/2 lg:-translate-x-1/2 ${
        isScrolled
          ? "lg:top-6 lg:w-max lg:rounded-full lg:border lg:border-white/10 lg:bg-black/40 lg:py-0 lg:shadow-2xl lg:backdrop-blur-2xl lg:scale-[0.85] lg:origin-top"
          : "lg:top-0 lg:w-full lg:rounded-none lg:border-none lg:bg-transparent lg:backdrop-blur-none lg:shadow-none lg:py-4 lg:scale-100 lg:origin-top"
      }`}
    >
      <div
        className={`relative z-50 flex justify-between items-center transition-all duration-500 ${
          isScrolled
            ? "px-6 py-4 lg:px-12 lg:py-3.5 lg:gap-[40px] w-full max-w-[1240px] mx-auto"
            : "px-6 py-4 lg:px-6 lg:py-2 lg:gap-[12px] xl:gap-[40px] w-full max-w-[1240px] mx-auto"
        }`}
      >
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center transition-transform hover:scale-105 active:scale-95 shrink-0"
        >
          <Image
            src="/images/logo-tecport-chile-hero.png"
            alt="Tecport Chile"
            width={1024}
            height={269}
            className={`${isScrolled ? "h-7" : "h-[36px] lg:h-[38px]"} w-auto object-contain block transition-all duration-500 origin-left shrink-0`}
            style={{ width: "auto" }}
            priority
          />
        </Link>

        <div className="hidden lg:flex items-center lg:gap-[8px] xl:gap-[24px]">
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
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn de Tecport Chile"
            className="hidden p-1 text-white transition-colors hover:text-accent lg:inline-flex"
          >
            <LinkedInIcon />
          </a>
          <Link
            href="/admin"
            title="Login"
            aria-label="Entrar al panel de administración"
            className="hidden p-1 text-white transition-colors hover:text-accent lg:inline-flex"
          >
            <User size={20} strokeWidth={1.8} className="transition-all duration-500" />
          </Link>
          <div className="relative hidden notranslate lg:block" ref={langMenuRef}>
            <button
              type="button"
              aria-label="Idioma"
              aria-haspopup="true"
              aria-expanded={langMenuOpen}
              onClick={() => setLangMenuOpen((open) => !open)}
              className="flex items-center gap-1 p-1 font-sans text-sm font-medium uppercase tracking-wider text-white transition-colors hover:text-accent"
            >
              <Globe size={18} strokeWidth={1.8} />
              <span>{currentLang}</span>
              <ChevronDown size={14} className={`transition-transform duration-300 ${langMenuOpen ? "rotate-180" : ""}`} />
            </button>
            {langMenuOpen && (
              <div className="absolute right-0 top-full z-50 mt-4 w-36 overflow-hidden rounded-xl border border-white/10 bg-primary/95 shadow-xl backdrop-blur-xl">
                <div className="flex flex-col py-1">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => handleLangSelect(lang.code)}
                      className={`px-4 py-2 text-left text-xs font-medium transition-colors hover:bg-white/10 ${
                        currentLang === lang.code ? "text-accent" : "text-gray-300"
                      }`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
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
            <div className="flex items-center gap-6 pt-2">
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn de Tecport Chile"
                className="text-white transition-colors hover:text-accent"
              >
                <LinkedInIcon size={24} />
              </a>
              <Link href="/admin" title="Login" aria-label="Entrar al panel de administración" className="text-white hover:text-accent transition-colors">
                <User size={24} strokeWidth={2} />
              </Link>
            </div>
            <div className="flex gap-3 border-y border-white/10 py-4 notranslate">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => handleLangSelect(lang.code)}
                  className={`rounded-full border px-3 py-1 text-sm font-bold transition-all ${
                    currentLang === lang.code
                      ? "border-accent bg-accent text-white"
                      : "border-white/20 text-gray-300"
                  }`}
                >
                  {lang.code}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
