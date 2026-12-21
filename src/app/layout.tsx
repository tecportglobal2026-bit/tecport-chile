import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tecport Chile",
  description:
    "TECPORT CHILE ofrece una alta gama de soluciones que apuntan al mantenimiento y operatividad de los terminales portuarios.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className="h-full scroll-smooth antialiased" suppressHydrationWarning>
      <body className="min-h-full bg-primary font-sans text-white" suppressHydrationWarning>{children}</body>
    </html>
  );
}
