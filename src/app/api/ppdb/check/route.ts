import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim();

  if (!q) {
    return NextResponse.json(
      { error: "Masukkan Nomor Pendaftaran atau NIK 16 digit." },
      { status: 400 }
    );
  }

  const found = await prisma.ppdbRegistration.findFirst({
    where: {
      OR: [{ registrationNumber: q }, { nik: q }],
    },
  });

  if (!found) {
    return NextResponse.json(
      { error: "Data pendaftaran tidak ditemukan. Periksa kembali Nomor Pendaftaran atau NIK." },
      { status: 404 }
    );
  }

  return NextResponse.json({
    registration: {
      ...found,
      createdAt: found.createdAt.toISOString(),
    },
  });
}
