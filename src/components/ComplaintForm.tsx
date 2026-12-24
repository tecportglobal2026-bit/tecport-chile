"use client";

import { FormEvent, useState } from "react";
import { Send } from "lucide-react";
import {
  Field,
  areaClass,
  cancelButtonClass,
  inputClass,
  submitButtonClass,
} from "@/components/FormFields";

export default function ComplaintForm() {
  const [anonymous, setAnonymous] = useState(false);
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const [ready, setReady] = useState(false);

  function updateReady(form: HTMLFormElement) {
    setReady(form.checkValidity());
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setSending(true);
    setStatus("");

    try {
      const response = await fetch("/api/denuncias", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          documentId: data.get("documentId"),
          email: data.get("email"),
          phone: data.get("phone"),
          message: data.get("message"),
          anonymous,
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "No se pudo enviar la denuncia");
      form.reset();
      setAnonymous(false);
      setReady(false);
      setStatus("Denuncia enviada.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "No se pudo enviar la denuncia");
    } finally {
      setSending(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      onInput={(event) => updateReady(event.currentTarget)}
      className="space-y-6"
    >
      <label className="flex items-center gap-3 font-heading text-base font-bold text-primary">
        <input
          type="checkbox"
          checked={anonymous}
          onChange={(event) => {
            setAnonymous(event.target.checked);
            window.setTimeout(() => {
              const form = event.target.form;
              if (form) setReady(form.checkValidity());
            }, 0);
          }}
          className="h-5 w-5 cursor-pointer accent-accent"
        />
        Denuncia anónima
      </label>
      <div className="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2">
        {!anonymous && (
          <>
            <Field label="Nombres y Apellidos">
              <input name="name" required placeholder="Nombres y Apellidos" className={inputClass} />
            </Field>
            <Field label="Rut / DNI">
              <input name="documentId" required placeholder="Rut / DNI" className={inputClass} />
            </Field>
            <Field label="Correo electrónico">
              <input
                name="email"
                type="email"
                required
                placeholder="correo@empresa.cl"
                className={inputClass}
              />
            </Field>
            <Field label="Teléfono / Móvil">
              <input name="phone" required placeholder="Teléfono / Móvil" className={inputClass} />
            </Field>
          </>
        )}
        <Field label="Mensaje / Denuncia" className="md:col-span-2">
          <textarea
            name="message"
            required
            rows={5}
            placeholder="Escriba su denuncia"
            className={areaClass}
          />
        </Field>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
        <button type="submit" disabled={!ready || sending} className={submitButtonClass(ready, sending)}>
          {sending ? "Enviando..." : "Enviar"}
          <Send size={16} className={sending ? "animate-pulse" : ""} />
        </button>
        <button
          type="reset"
          className={cancelButtonClass}
          onClick={() => {
            setAnonymous(false);
            setReady(false);
            setStatus("");
          }}
        >
          Cancelar
        </button>
      </div>
      {status && (
        <p
          className={`rounded-2xl p-4 text-center text-base font-bold ${
            status === "Denuncia enviada." ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
          }`}
        >
          {status}
        </p>
      )}
    </form>
  );
}
