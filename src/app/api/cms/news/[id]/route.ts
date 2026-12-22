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
      excerpt?: string;
      content?: string[];
      category?: string;
      publishedAt?: string;
      author?: string;
      imageUrl?: string;
      featured?: boolean;
    };

    const updated = await prisma.newsPost.update({
      where: { id },
      data: {
        title: body.title?.trim(),
        excerpt: body.excerpt?.trim(),
        contentJson: body.content ? JSON.stringify(body.content) : undefined,
        category: body.category,
        publishedAt: body.publishedAt,
        author: body.author?.trim(),
        imageUrl: body.imageUrl?.trim(),
        featured: body.featured,
      },
    });

    revalidatePath("/");
    revalidatePath("/berita");
    revalidatePath(`/berita/${updated.slug}`);

    return NextResponse.json({ item: updated });
  } catch {
    return NextResponse.json(
      { error: "Gagal memperbarui berita." },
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
    await prisma.newsPost.delete({ where: { id } });

    revalidatePath("/");
    revalidatePath("/berita");

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Gagal menghapus berita." },
      { status: 500 }
    );
  }
}
