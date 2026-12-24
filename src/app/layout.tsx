import type { Metadata } from "next";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Mismo título que Google muestra hoy de la web anterior; las páginas internas usan "Página | Tecport Chile".
  title: {
    default: "TECPORT CHILE | Maquinarias y Equipos",
    template: "%s | Tecport Chile",
  },
  description:
    "TECPORT CHILE ofrece una alta gama de soluciones que apuntan al mantenimiento y operatividad de los terminales portuarios.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_CL",
    siteName: "Tecport Chile",
    url: SITE_URL,
  },
  icons: {
    icon: [{ url: "/images/favicon.png", type: "image/png" }],
    shortcut: "/images/favicon.png",
    apple: "/images/favicon.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className="h-full scroll-smooth antialiased" suppressHydrationWarning>
      <body className="min-h-full bg-white font-sans text-secondary" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
