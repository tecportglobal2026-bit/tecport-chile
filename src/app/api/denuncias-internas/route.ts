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
    const name = cleanText(body.name);
    const email = cleanText(body.email);
    const phone = cleanText(body.phone);
    const message = cleanText(body.message);

    if (!name || !email || !phone || !message || !isEmail(email)) {
      return NextResponse.json({ error: "Completa todos los campos." }, { status: 400 });
    }

    await prisma.internalComplaint.create({
      data: { name, email, phone, message },
    });

    // Solo se avisa si MAIL_COMPLAINTS_TO está configurado (confidencialidad). Si no, queda en /admin.
    const recipients = graphComplaintsTo();
    if (recipients.length > 0) {
      await graphSend({
        to: recipients,
        subject: `Nueva denuncia interna | Tecport Chile | ${name}`,
        html: notificationHtml({
          title: "Nueva denuncia interna",
          intro: "Se ha recibido una denuncia en el canal de denuncias internas de tecport.cl:",
          rows: [
            ["Nombre", name],
            ["Correo", email],
            ["Teléfono", phone],
            ["Denuncia", message],
          ],
          footer: "Información confidencial. También está guardada en el panel de administración.",
        }),
        replyTo: email,
      });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "No se pudo guardar la denuncia." }, { status: 500 });
  }
}
