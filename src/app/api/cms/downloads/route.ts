import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const items = await prisma.downloadItemRecord.findMany({
    orderBy: { updatedAt: "desc" },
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
      title?: string;
      category?: string;
      fileSize?: string;
      fileFormat?: string;
      fileUrl?: string;
      description?: string;
    };

    if (!body.title?.trim()) {
      return NextResponse.json(
        { error: "Judul dokumen wajib diisi." },
        { status: 400 }
      );
    }

    const created = await prisma.downloadItemRecord.create({
      data: {
        title: body.title.trim(),
        category: body.category || "Akademik",
        fileSize: body.fileSize?.trim() || "500 KB",
        fileFormat: body.fileFormat?.trim().toUpperCase() || "PDF",
        updatedAt: new Date().toISOString().slice(0, 10),
        fileUrl: body.fileUrl?.trim() || "#",
        description: body.description?.trim() || "",
      },
    });

    revalidatePath("/info-sekolah");

    return NextResponse.json({ item: created }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Gagal menambahkan dokumen unduhan." },
      { status: 500 }
    );
  }
}
