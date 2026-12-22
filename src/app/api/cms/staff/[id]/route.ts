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
      name?: string;
      nip?: string;
      position?: string;
      subjectOrClass?: string;
      education?: string;
      category?: string;
      photoUrl?: string;
    };

    const updated = await prisma.staffMemberRecord.update({
      where: { id },
      data: {
        name: body.name?.trim(),
        nip: body.nip?.trim(),
        position: body.position?.trim(),
        subjectOrClass: body.subjectOrClass?.trim(),
        education: body.education?.trim(),
        category: body.category,
        photoUrl: body.photoUrl?.trim(),
      },
    });

    revalidatePath("/");
    revalidatePath("/profil");
    revalidatePath("/database");

    return NextResponse.json({ item: updated });
  } catch {
    return NextResponse.json(
      { error: "Gagal memperbarui data GTK." },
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
    await prisma.staffMemberRecord.delete({ where: { id } });

    revalidatePath("/");
    revalidatePath("/profil");
    revalidatePath("/database");

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Gagal menghapus data GTK." },
      { status: 500 }
    );
  }
}
