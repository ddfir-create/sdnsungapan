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
      date?: string;
      category?: string;
      summary?: string;
      urgent?: boolean;
    };

    const updated = await prisma.announcementPost.update({
      where: { id },
      data: {
        title: body.title?.trim(),
        date: body.date,
        category: body.category,
        summary: body.summary?.trim(),
        urgent: body.urgent,
      },
    });

    revalidatePath("/");
    revalidatePath("/info-sekolah");

    return NextResponse.json({ item: updated });
  } catch {
    return NextResponse.json(
      { error: "Gagal memperbarui pengumuman." },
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
    await prisma.announcementPost.delete({ where: { id } });

    revalidatePath("/");
    revalidatePath("/info-sekolah");

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Gagal menghapus pengumuman." },
      { status: 500 }
    );
  }
}
