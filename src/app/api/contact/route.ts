import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string;
      phone?: string;
      subject?: string;
      message?: string;
    };

    const name = body.name?.trim();
    const phone = body.phone?.trim();
    const subject = body.subject?.trim() || "Informasi Umum";
    const message = body.message?.trim();

    if (!name || !phone || !message) {
      return NextResponse.json(
        { error: "Nama, nomor telepon, dan isi pesan wajib diisi." },
        { status: 400 }
      );
    }

    const created = await prisma.contactMessage.create({
      data: {
        name,
        phone,
        subject,
        message,
      },
    });

    return NextResponse.json({ id: created.id }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Gagal mengirim pesan. Silakan coba lagi." },
      { status: 500 }
    );
  }
}
