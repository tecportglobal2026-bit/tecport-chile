import { NextResponse } from "next/server";
import { cleanText, isEmail } from "@/lib/forms";
import { graphComplaintsTo, graphSend, notificationHtml } from "@/lib/graph-mail";
import { prisma } from "@/lib/prisma";
import { clientIp, createRateLimiter } from "@/lib/rate-limit";

// Anti-spam: 3 denuncias por cada 10 minutos por IP. La IP no se guarda.
const rateLimited = createRateLimiter(3, 10 * 60_000);

export async function POST(request: Request) {
  if (rateLimited(clientIp(request))) {
    return NextResponse.json({ error: "Demasiados envíos. Intenta de nuevo en unos minutos." }, { status: 429 });
  }

  try {
    const body = await request.json();
    const anonymous = Boolean(body.anonymous);
    const name = cleanText(body.name);
    const documentId = cleanText(body.documentId);
    const email = cleanText(body.email);
    const phone = cleanText(body.phone);
    const message = cleanText(body.message);

    if (!message) {
      return NextResponse.json({ error: "Escribe el mensaje o denuncia." }, { status: 400 });
    }

    if (!anonymous) {
      if (!name || !documentId || !email || !phone || !isEmail(email)) {
        return NextResponse.json({ error: "Completa todos los campos." }, { status: 400 });
      }
    }

    await prisma.complaint.create({
      data: {
        anonymous,
        message,
        name: anonymous ? null : name,
        documentId: anonymous ? null : documentId,
        email: anonymous ? null : email,
        phone: anonymous ? null : phone,
      },
    });

    // Solo se avisa si MAIL_COMPLAINTS_TO está configurado (confidencialidad). Si no, queda en /admin.
    const recipients = graphComplaintsTo();
    if (recipients.length > 0) {
      await graphSend({
        to: recipients,
        subject: anonymous ? "Nueva denuncia anónima | Tecport Chile" : `Nueva denuncia | Tecport Chile | ${name}`,
        html: notificationHtml({
          title: anonymous ? "Nueva denuncia anónima" : "Nueva denuncia",
          intro: "Se ha recibido una denuncia en el canal de denuncias de tecport.cl:",
          rows: anonymous
            ? [["Denuncia", message]]
            : [
                ["Nombre", name],
                ["Rut / DNI", documentId],
                ["Correo", email],
                ["Teléfono", phone],
                ["Denuncia", message],
              ],
          footer: "Información confidencial. También está guardada en el panel de administración.",
        }),
        replyTo: anonymous ? undefined : email,
      });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "No se pudo guardar la denuncia." }, { status: 500 });
  }
}
