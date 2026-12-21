import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const [contacts, complaints, internalComplaints] = await Promise.all([
    prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.complaint.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.internalComplaint.findMany({ orderBy: { createdAt: "desc" } }),
  ]);

  return NextResponse.json({ contacts, complaints, internalComplaints });
}

export async function PATCH(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const body = await request.json();
  const id = typeof body.id === "string" ? body.id : "";
  const type = typeof body.type === "string" ? body.type : "";

  if (!id) {
    return NextResponse.json({ error: "Falta el identificador." }, { status: 400 });
  }

  if (type === "contact") {
    await prisma.contactMessage.update({ where: { id }, data: { read: true } });
  } else if (type === "complaint") {
    await prisma.complaint.update({ where: { id }, data: { read: true } });
  } else if (type === "internal") {
    await prisma.internalComplaint.update({ where: { id }, data: { read: true } });
  } else {
    return NextResponse.json({ error: "Tipo inválido." }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}
