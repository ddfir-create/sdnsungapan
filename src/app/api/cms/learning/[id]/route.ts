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
      type?: string;
      category?: string;
      grade?: string;
      subject?: string;
      url?: string;
      thumbnailUrl?: string;
      description?: string;
    };

    const updated = await prisma.learningResource.update({
      where: { id },
      data: {
        title: body.title?.trim(),
        type: body.type === "buku" ? "buku" : "video",
        category: body.category?.trim(),
        grade: body.grade?.trim(),
        subject: body.subject?.trim(),
        url: body.url?.trim(),
        thumbnailUrl: body.thumbnailUrl?.trim(),
        description: body.description?.trim(),
      },
    });

    revalidatePath("/belajar");

    return NextResponse.json({
      item: {
        ...updated,
        createdAt: updated.createdAt.toISOString(),
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Gagal memperbarui materi belajar." },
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
    await prisma.learningResource.delete({ where: { id } });
    revalidatePath("/belajar");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Gagal menghapus materi belajar." },
      { status: 500 }
    );
  }
}
