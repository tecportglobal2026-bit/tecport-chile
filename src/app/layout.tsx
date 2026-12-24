import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tecport Chile",
  description:
    "TECPORT CHILE ofrece una alta gama de soluciones que apuntan al mantenimiento y operatividad de los terminales portuarios.",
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
