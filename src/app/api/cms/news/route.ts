import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export async function GET() {
  const items = await prisma.newsPost.findMany({
    orderBy: { publishedAt: "desc" },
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
      excerpt?: string;
      content?: string[];
      category?: string;
      publishedAt?: string;
      author?: string;
      imageUrl?: string;
      featured?: boolean;
    };

    if (!body.title?.trim() || !body.excerpt?.trim()) {
      return NextResponse.json(
        { error: "Judul dan ringkasan berita wajib diisi." },
        { status: 400 }
      );
    }

    const baseSlug = slugify(body.title);
    const existing = await prisma.newsPost.findUnique({
      where: { slug: baseSlug },
    });
    const slug = existing ? `${baseSlug}-${Date.now()}` : baseSlug;

    const created = await prisma.newsPost.create({
      data: {
        slug,
        title: body.title.trim(),
        excerpt: body.excerpt.trim(),
        contentJson: JSON.stringify(
          body.content && body.content.length > 0
            ? body.content
            : [body.excerpt.trim()]
        ),
        category: body.category || "Kegiatan",
        publishedAt:
          body.publishedAt || new Date().toISOString().slice(0, 10),
        author: body.author?.trim() || session.name,
        imageUrl: body.imageUrl?.trim() || "/images/news-pramuka.svg",
        featured: Boolean(body.featured),
      },
    });

    revalidatePath("/");
    revalidatePath("/berita");

    return NextResponse.json({ item: created }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Gagal menambahkan berita." },
      { status: 500 }
    );
  }
}
