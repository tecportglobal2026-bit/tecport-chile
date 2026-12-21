"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Field, inputClass } from "@/components/FormFields";
import { accentButtonClass } from "@/lib/ui";

export default function AdminLoginForm() {
  const router = useRouter();
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setSending(true);
    setStatus("");

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.get("email"),
          password: data.get("password"),
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "No se pudo iniciar sesión");
      router.push("/admin");
      router.refresh();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "No se pudo iniciar sesión");
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Field label="Correo">
        <input name="email" type="email" required className={inputClass} />
      </Field>
      <Field label="Clave">
        <input name="password" type="password" required className={inputClass} />
      </Field>
      <button
        type="submit"
        disabled={sending}
        className={accentButtonClass}
      >
        Ingresar
      </button>
      {status && <p className="text-sm text-light">{status}</p>}
    </form>
  );
}
