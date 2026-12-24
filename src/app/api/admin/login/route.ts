import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { createSessionToken, SESSION_COOKIE, sessionCookieOptions } from "@/lib/auth";
import { cleanText } from "@/lib/forms";
import { prisma } from "@/lib/prisma";

// Protección contra fuerza bruta: 5 intentos fallidos por IP cada 15 minutos (en memoria).
const WINDOW_MS = 15 * 60_000;
const MAX_FAILURES = 5;
const failures = new Map<string, number[]>();

function clientIp(request: Request) {
  return request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "desconocida";
}

function recentFailures(ip: string) {
  const now = Date.now();
  const recent = (failures.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  failures.set(ip, recent);
  return recent;
}

export async function POST(request: Request) {
  const ip = clientIp(request);
  if (recentFailures(ip).length >= MAX_FAILURES) {
    return NextResponse.json({ error: "Demasiados intentos. Espera 15 minutos." }, { status: 429 });
  }

  try {
    const body = await request.json();
    const email = cleanText(body.email).toLowerCase();
    const password = cleanText(body.password);

    if (!email || !password) {
      return NextResponse.json({ error: "Ingresa correo y clave." }, { status: 400 });
    }

    const user = await prisma.adminUser.findUnique({ where: { email } });
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      failures.set(ip, [...recentFailures(ip), Date.now()]);
      if (failures.size > 5000) failures.clear();
      return NextResponse.json({ error: "Credenciales incorrectas." }, { status: 401 });
    }

    failures.delete(ip);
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
