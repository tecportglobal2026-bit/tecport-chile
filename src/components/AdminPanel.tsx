"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Inbox, Lock, LogOut, Mail, ShieldAlert } from "lucide-react";

type Contact = {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  read: boolean;
  createdAt: string;
};

type Complaint = {
  id: string;
  documentId: string | null;
  anonymous: boolean;
  name: string | null;
  email: string | null;
  phone: string | null;
  message: string;
  read: boolean;
  createdAt: string;
};

type Internal = Contact;

type TabId = "contacto" | "denuncias" | "internas";

const tabs: { id: TabId; label: string; icon: typeof Mail }[] = [
  { id: "contacto", label: "Contacto", icon: Mail },
  { id: "denuncias", label: "Denuncias", icon: ShieldAlert },
  { id: "internas", label: "Denuncias internas", icon: Lock },
];

export default function AdminPanel() {
  const router = useRouter();
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [internal, setInternal] = useState<Internal[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<TabId>("contacto");

  async function load() {
    const response = await fetch("/api/admin/messages");
    if (response.status === 401) {
      router.push("/admin/login");
      return;
    }
    const data = await response.json();
    if (!response.ok) {
      setError(data.error || "No se pudieron cargar los mensajes");
      setLoading(false);
      return;
    }
    setContacts(Array.isArray(data.contacts) ? data.contacts : []);
    setComplaints(Array.isArray(data.complaints) ? data.complaints : []);
    setInternal(Array.isArray(data.internalComplaints) ? data.internalComplaints : []);
    setError("");
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function markRead(type: string, id: string) {
    await fetch("/api/admin/messages", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, id }),
    });
    await load();
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  const unread = useMemo(
    () => ({
      contacto: contacts.filter((item) => !item.read).length,
      denuncias: complaints.filter((item) => !item.read).length,
      internas: internal.filter((item) => !item.read).length,
    }),
    [contacts, complaints, internal],
  );

  const totals = {
    contacto: contacts.length,
    denuncias: complaints.length,
    internas: internal.length,
  };

  return (
    <div className="min-h-screen bg-primary">
      <header className="border-b border-white/10 bg-black/20 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-center gap-4">
            <Link href="/" className="shrink-0">
              <Image
                src="/images/logo-tecport-blanco.png"
                alt="Tecport Chile"
                width={160}
                height={40}
                className="h-8 w-auto"
                style={{ width: "auto" }}
              />
            </Link>
            <div>
              <p className="font-heading text-lg font-extrabold uppercase tracking-tight text-white">
                Panel Tecport Chile
              </p>
              <p className="text-xs text-white/50">Mensajes recibidos desde el sitio</p>
            </div>
          </div>
          <button
            onClick={logout}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm uppercase tracking-wider text-white hover:bg-white/10"
          >
            <LogOut size={16} />
            Salir
          </button>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-6 py-8 lg:grid-cols-[260px_1fr]">
        <aside className="h-fit rounded-[18px] border border-white/10 bg-white/5 p-3">
          <nav className="flex flex-col gap-1">
            {tabs.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors ${
                    active ? "bg-accent text-white" : "text-white/70 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span className="inline-flex items-center gap-3">
                    <Icon size={18} />
                    {item.label}
                  </span>
                  <span className={`rounded-full px-2 py-0.5 text-xs ${active ? "bg-white/20" : "bg-white/10"}`}>
                    {totals[item.id]}
                  </span>
                </button>
              );
            })}
          </nav>
        </aside>

        <main className="space-y-6">
          <div className="grid gap-4 md:grid-cols-3">
            {tabs.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className="rounded-[18px] border border-white/10 bg-white/5 p-5 text-left"
              >
                <p className="text-xs uppercase tracking-wider text-white/50">{item.label}</p>
                <p className="mt-2 font-heading text-3xl font-extrabold text-white">{totals[item.id]}</p>
                <p className="mt-1 text-sm text-accent">
                  {unread[item.id]} sin leer
                </p>
              </button>
            ))}
          </div>

          {error && (
            <p className="rounded-[18px] border border-accent/40 bg-accent/10 px-5 py-4 text-sm text-white">
              {error}
            </p>
          )}

          <section className="rounded-[18px] border border-white/10 bg-white/5 p-5 md:p-6">
            <div className="mb-5 flex items-center justify-between gap-4">
              <h1 className="font-heading text-2xl font-extrabold uppercase tracking-tight">
                {tabs.find((item) => item.id === tab)?.label}
              </h1>
              <p className="text-sm text-white/50">
                {totals[tab]} {totals[tab] === 1 ? "mensaje" : "mensajes"}
              </p>
            </div>

            {loading ? (
              <p className="py-10 text-center text-sm text-white/50">Cargando mensajes...</p>
            ) : tab === "contacto" ? (
              <MessageList
                empty="Todavía no hay mensajes de contacto."
                items={contacts.map((item) => ({
                  id: item.id,
                  read: item.read,
                  title: item.name,
                  meta: `${item.email} · ${item.phone}`,
                  message: item.message,
                  date: item.createdAt,
                  onRead: () => markRead("contact", item.id),
                }))}
              />
            ) : tab === "denuncias" ? (
              <MessageList
                empty="Todavía no hay denuncias."
                items={complaints.map((item) => ({
                  id: item.id,
                  read: item.read,
                  title: item.anonymous ? "Denuncia anónima" : item.name || "Sin nombre",
                  meta: item.anonymous
                    ? "Anónima"
                    : `${item.documentId || ""} · ${item.email || ""} · ${item.phone || ""}`,
                  message: item.message,
                  date: item.createdAt,
                  onRead: () => markRead("complaint", item.id),
                }))}
              />
            ) : (
              <MessageList
                empty="Todavía no hay denuncias internas."
                items={internal.map((item) => ({
                  id: item.id,
                  read: item.read,
                  title: item.name,
                  meta: `${item.email} · ${item.phone}`,
                  message: item.message,
                  date: item.createdAt,
                  onRead: () => markRead("internal", item.id),
                }))}
              />
            )}
          </section>
        </main>
      </div>
    </div>
  );
}

function MessageList({
  items,
  empty,
}: {
  empty: string;
  items: {
    id: string;
    read: boolean;
    title: string;
    meta: string;
    message: string;
    date: string;
    onRead: () => void;
  }[];
}) {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-[18px] border border-dashed border-white/15 bg-black/10 px-6 py-16 text-center">
        <Inbox size={36} className="mb-4 text-white/40" />
        <p className="text-base text-white/70">{empty}</p>
        <p className="mt-2 text-sm text-white/40">Cuando llegue un envío desde el sitio, aparecerá aquí.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <article
          key={item.id}
          className={`rounded-[18px] border p-5 ${
            item.read ? "border-white/10 bg-black/10" : "border-accent/40 bg-accent/10"
          }`}
        >
          <div className="mb-2 flex items-start justify-between gap-4">
            <div>
              <h2 className="font-semibold text-white">{item.title}</h2>
              <p className="text-sm text-light">{item.meta}</p>
            </div>
            {!item.read && (
              <button onClick={item.onRead} className="text-sm text-accent hover:text-white">
                Marcar leído
              </button>
            )}
          </div>
          <p className="whitespace-pre-wrap text-light">{item.message}</p>
          <p className="mt-3 text-xs text-white/50">{new Date(item.date).toLocaleString("es-CL")}</p>
        </article>
      ))}
    </div>
  );
}
