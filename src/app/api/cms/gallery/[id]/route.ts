import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PUT(request: Request, context: RouteContext) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = (await request.json()) as {
      title?: string;
      category?: string;
      type?: string;
      date?: string;
      thumbnailUrl?: string;
      videoUrl?: string;
      description?: string;
    };

    const updated = await prisma.galleryItemRecord.update({
      where: { id },
      data: {
        title: body.title?.trim(),
        category: body.category?.trim(),
        type: body.type === "video" ? "video" : "foto",
        date: body.date,
        thumbnailUrl: body.thumbnailUrl?.trim(),
        videoUrl: body.videoUrl?.trim() || null,
        description: body.description?.trim(),
      },
    });

    revalidatePath("/");
    revalidatePath("/galeri");

    return NextResponse.json({ item: updated });
  } catch {
    return NextResponse.json(
      { error: "Gagal memperbarui item galeri." },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    await prisma.galleryItemRecord.delete({ where: { id } });

    revalidatePath("/");
    revalidatePath("/galeri");

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Gagal menghapus item galeri." },
      { status: 500 }
    );
  }
}
