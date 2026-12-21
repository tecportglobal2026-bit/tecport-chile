"use client";

import { FormEvent, useState } from "react";
import { Field, inputClass } from "@/components/FormFields";
import { accentButtonClass, ghostButtonClass } from "@/lib/ui";

export default function InternalComplaintForm() {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setSending(true);
    setStatus("");

    try {
      const response = await fetch("/api/denuncias-internas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          message: data.get("message"),
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "No se pudo enviar la denuncia");
      form.reset();
      setStatus("Denuncia enviada.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "No se pudo enviar la denuncia");
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Field label="Nombres y Apellidos">
        <input name="name" required className={inputClass} />
      </Field>
      <Field label="Correo electrónico">
        <input name="email" type="email" required className={inputClass} />
      </Field>
      <Field label="Teléfono / Móvil">
        <input name="phone" required className={inputClass} />
      </Field>
      <Field label="Mensaje">
        <textarea name="message" required rows={5} className={inputClass} />
      </Field>
      <div className="flex gap-3">
        <button
          type="submit"
          disabled={sending}
          className={accentButtonClass}
        >
          Enviar
        </button>
        <button
          type="reset"
          className={ghostButtonClass}
        >
          Cancelar
        </button>
      </div>
      {status && <p className="text-sm text-light">{status}</p>}
    </form>
  );
}
