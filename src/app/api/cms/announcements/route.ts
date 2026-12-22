import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const items = await prisma.announcementPost.findMany({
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
      date?: string;
      category?: string;
      summary?: string;
      urgent?: boolean;
    };

    if (!body.title?.trim() || !body.summary?.trim()) {
      return NextResponse.json(
        { error: "Judul dan isi pengumuman wajib diisi." },
        { status: 400 }
      );
    }

    const created = await prisma.announcementPost.create({
      data: {
        title: body.title.trim(),
        date: body.date || new Date().toISOString().slice(0, 10),
        category: body.category || "Info Sekolah",
        summary: body.summary.trim(),
        urgent: Boolean(body.urgent),
      },
    });

    revalidatePath("/");
    revalidatePath("/info-sekolah");

    return NextResponse.json({ item: created }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Gagal menambahkan pengumuman." },
      { status: 500 }
    );
  }
}
