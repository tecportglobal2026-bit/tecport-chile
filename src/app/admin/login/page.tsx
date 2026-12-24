import Image from "next/image";
import AdminLoginForm from "@/components/AdminLoginForm";

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-primary px-6 text-white">
      <div className="w-full max-w-md rounded-xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
        <Image
          src="/images/logo-tecport-blanco.png"
          alt="Tecport Chile"
          width={160}
          height={40}
          className="mb-6 h-9 w-auto"
          style={{ width: "auto" }}
        />
        <h1 className="mb-6 font-heading text-2xl font-extrabold uppercase tracking-tight text-white">
          Administración
        </h1>
        <AdminLoginForm />
      </div>
    </main>
  );
}
