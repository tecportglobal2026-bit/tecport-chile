import { NextResponse } from "next/server";
import { cleanText, isEmail } from "@/lib/forms";
import { graphNotifyTo, graphSend, notificationHtml } from "@/lib/graph-mail";
import { prisma } from "@/lib/prisma";
import { clientIp, createRateLimiter } from "@/lib/rate-limit";

// Anti-spam: 5 envíos por minuto por IP.
const rateLimited = createRateLimiter(5, 60_000);

export async function POST(request: Request) {
  if (rateLimited(clientIp(request))) {
    return NextResponse.json({ error: "Demasiados envíos. Intenta de nuevo en un minuto." }, { status: 429 });
  }

  try {
    const body = await request.json();
    const name = cleanText(body.name);
    const email = cleanText(body.email);
    const phone = cleanText(body.phone);
    const message = cleanText(body.message);

    if (!name || !email || !phone || !message || !isEmail(email)) {
      return NextResponse.json({ error: "Completa todos los campos." }, { status: 400 });
    }

    await prisma.contactMessage.create({
      data: { name, email, phone, message },
    });

    // Aviso por correo (Microsoft 365). Si falla, el mensaje ya quedó guardado y se ve en /admin.
    await graphSend({
      to: graphNotifyTo(),
      subject: `Nueva consulta web Tecport Chile | ${name}`,
      html: notificationHtml({
        title: "Nueva consulta desde tecport.cl",
        intro: "Se ha recibido un nuevo mensaje en el formulario de contacto de Tecport Chile:",
        rows: [
          ["Nombre", name],
          ["Correo", email],
          ["Teléfono", phone],
          ["Mensaje", message],
        ],
        footer: "Puedes responder directamente a este correo para contestar al cliente.",
      }),
      replyTo: email,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "No se pudo guardar el mensaje." }, { status: 500 });
  }
}
