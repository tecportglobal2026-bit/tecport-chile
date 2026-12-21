import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { createSessionToken, SESSION_COOKIE, sessionCookieOptions } from "@/lib/auth";
import { cleanText } from "@/lib/forms";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = cleanText(body.email).toLowerCase();
    const password = cleanText(body.password);

    if (!email || !password) {
      return NextResponse.json({ error: "Ingresa correo y clave." }, { status: 400 });
    }

    const user = await prisma.adminUser.findUnique({ where: { email } });
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return NextResponse.json({ error: "Credenciales incorrectas." }, { status: 401 });
    }

    const response = NextResponse.json({ ok: true });
    response.cookies.set(SESSION_COOKIE, createSessionToken(user.email), sessionCookieOptions());
    return response;
  } catch {
    return NextResponse.json(
      { error: "No hay conexión con la base de datos." },
      { status: 500 },
    );
  }
}
