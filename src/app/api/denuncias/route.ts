import { NextResponse } from "next/server";
import { cleanText, isEmail } from "@/lib/forms";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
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

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "No se pudo guardar la denuncia." }, { status: 500 });
  }
}
