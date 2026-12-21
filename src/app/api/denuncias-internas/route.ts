import { NextResponse } from "next/server";
import { cleanText, isEmail } from "@/lib/forms";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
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

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "No se pudo guardar la denuncia." }, { status: 500 });
  }
}
