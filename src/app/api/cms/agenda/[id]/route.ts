import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const MONTH_SHORT_ID = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MEI",
  "JUN",
  "JUL",
  "AGU",
  "SEP",
  "OKT",
  "NOV",
  "DES",
];

function parseDateBadge(dateStr: string) {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) {
    return { dayNumber: "01", monthShort: "JAN" };
  }
  const dayNumber = String(d.getUTCDate()).padStart(2, "0");
  const monthShort = MONTH_SHORT_ID[d.getUTCMonth()] ?? "JAN";
  return { dayNumber, monthShort };
}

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
      time?: string;
      location?: string;
      category?: string;
      description?: string;
    };

    const badge = body.date ? parseDateBadge(body.date) : undefined;

    const updated = await prisma.agendaItem.update({
      where: { id },
      data: {
        title: body.title?.trim(),
        date: body.date,
        dayNumber: badge?.dayNumber,
        monthShort: badge?.monthShort,
        time: body.time?.trim(),
        location: body.location?.trim(),
        category: body.category,
        description: body.description?.trim(),
      },
    });

    revalidatePath("/");
    revalidatePath("/info-sekolah");

    return NextResponse.json({ item: updated });
  } catch {
    return NextResponse.json(
      { error: "Gagal memperbarui agenda." },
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
    await prisma.agendaItem.delete({ where: { id } });

    revalidatePath("/");
    revalidatePath("/info-sekolah");

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Gagal menghapus agenda." },
      { status: 500 }
    );
  }
}
