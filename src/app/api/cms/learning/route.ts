import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const items = await prisma.learningResource.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({
    items: items.map((item) => ({
      ...item,
      createdAt: item.createdAt.toISOString(),
    })),
  });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      title?: string;
      type?: string;
      category?: string;
      grade?: string;
      subject?: string;
      url?: string;
      thumbnailUrl?: string;
      description?: string;
    };

    if (!body.title?.trim() || !body.url?.trim()) {
      return NextResponse.json(
        { error: "Judul materi dan tautan YouTube / file PDF wajib diisi." },
        { status: 400 }
      );
    }

    const created = await prisma.learningResource.create({
      data: {
        title: body.title.trim(),
        type: body.type === "buku" ? "buku" : "video",
        category: body.category?.trim() || "Pelajaran",
        grade: body.grade?.trim() || "Semua Kelas",
        subject: body.subject?.trim() || "Umum",
        url: body.url.trim(),
        thumbnailUrl: body.thumbnailUrl?.trim() || "/images/hero-learning.svg",
        description: body.description?.trim() || "",
      },
    });

    revalidatePath("/belajar");

    return NextResponse.json(
      {
        item: {
          ...created,
          createdAt: created.createdAt.toISOString(),
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Gagal menambahkan materi belajar." },
      { status: 500 }
    );
  }
}
