import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const items = await prisma.galleryItemRecord.findMany({
    orderBy: { date: "desc" },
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
      type?: string;
      date?: string;
      thumbnailUrl?: string;
      videoUrl?: string;
      description?: string;
    };

    if (!body.title?.trim()) {
      return NextResponse.json(
        { error: "Judul galeri wajib diisi." },
        { status: 400 }
      );
    }

    const created = await prisma.galleryItemRecord.create({
      data: {
        title: body.title.trim(),
        category: body.category?.trim() || "Kegiatan Sekolah",
        type: body.type === "video" ? "video" : "foto",
        date: body.date || new Date().toISOString().slice(0, 10),
        thumbnailUrl: body.thumbnailUrl?.trim() || "/images/news-pramuka.svg",
        videoUrl: body.videoUrl?.trim() || null,
        description: body.description?.trim() || "",
      },
    });

    revalidatePath("/");
    revalidatePath("/galeri");

    return NextResponse.json({ item: created }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Gagal menambahkan item galeri." },
      { status: 500 }
    );
  }
}
