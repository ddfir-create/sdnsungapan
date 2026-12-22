import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      pathway?: string;
      studentName?: string;
      nik?: string;
      birthPlace?: string;
      birthDate?: string;
      gender?: string;
      religion?: string;
      previousSchool?: string;
      address?: string;
      rtRw?: string;
      village?: string;
      district?: string;
      fatherName?: string;
      motherName?: string;
      parentOccupation?: string;
      parentPhone?: string;
    };

    const studentName = body.studentName?.trim();
    const nik = body.nik?.trim();
    const birthPlace = body.birthPlace?.trim();
    const birthDate = body.birthDate?.trim();
    const address = body.address?.trim();
    const fatherName = body.fatherName?.trim();
    const motherName = body.motherName?.trim();
    const parentPhone = body.parentPhone?.trim();

    if (
      !studentName ||
      !nik ||
      !birthPlace ||
      !birthDate ||
      !address ||
      !fatherName ||
      !motherName ||
      !parentPhone
    ) {
      return NextResponse.json(
        { error: "Mohon lengkapi seluruh kolom wajib bertanda *." },
        { status: 400 }
      );
    }

    if (!/^\d{16}$/.test(nik)) {
      return NextResponse.json(
        { error: "NIK calon peserta didik harus 16 digit angka." },
        { status: 400 }
      );
    }

    const existing = await prisma.ppdbRegistration.findFirst({
      where: { nik },
    });
    if (existing) {
      return NextResponse.json(
        {
          error: `NIK ini sudah terdaftar dengan nomor ${existing.registrationNumber}. Silakan gunakan menu Cek Status & Cetak Bukti.`,
        },
        { status: 409 }
      );
    }

    const count = await prisma.ppdbRegistration.count();
    const seq = String(count + 1).padStart(4, "0");
    const rand = Math.floor(10 + Math.random() * 90);
    const registrationNumber = `PPDB-2026-${seq}${rand}`;

    const created = await prisma.ppdbRegistration.create({
      data: {
        registrationNumber,
        pathway: body.pathway || "Zonasi",
        studentName,
        nik,
        birthPlace,
        birthDate,
        gender: body.gender || "Laki-laki",
        religion: body.religion || "Islam",
        previousSchool: body.previousSchool?.trim() || "-",
        address,
        rtRw: body.rtRw?.trim() || "-",
        village: body.village?.trim() || "Kadudampit",
        district: body.district?.trim() || "Kadudampit",
        fatherName,
        motherName,
        parentOccupation: body.parentOccupation?.trim() || "-",
        parentPhone,
      },
    });

    return NextResponse.json(
      {
        registration: {
          ...created,
          createdAt: created.createdAt.toISOString(),
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Gagal menyimpan pendaftaran. Silakan coba lagi." },
      { status: 500 }
    );
  }
}
