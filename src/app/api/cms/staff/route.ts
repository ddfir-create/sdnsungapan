import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const items = await prisma.staffMemberRecord.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });
  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      name?: string;
      nip?: string;
      position?: string;
      subjectOrClass?: string;
      education?: string;
      category?: string;
      photoUrl?: string;
    };

    if (!body.name?.trim() || !body.position?.trim()) {
      return NextResponse.json(
        { error: "Nama dan jabatan GTK wajib diisi." },
        { status: 400 }
      );
    }

    const count = await prisma.staffMemberRecord.count();
    const created = await prisma.staffMemberRecord.create({
      data: {
        name: body.name.trim(),
        nip: body.nip?.trim() || "-",
        position: body.position.trim(),
        subjectOrClass: body.subjectOrClass?.trim() || "-",
        education: body.education?.trim() || "S1",
        category: body.category || "guru",
        photoUrl: body.photoUrl?.trim() || "/images/staff-avatar.svg",
        sortOrder: count + 1,
      },
    });

    revalidatePath("/");
    revalidatePath("/profil");
    revalidatePath("/database");

    return NextResponse.json({ item: created }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Gagal menambahkan data GTK." },
      { status: 500 }
    );
  }
}
