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

export async function GET() {
  const items = await prisma.agendaItem.findMany({
    orderBy: { date: "asc" },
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
      time?: string;
      location?: string;
      category?: string;
      description?: string;
    };

    if (!body.title?.trim() || !body.date) {
      return NextResponse.json(
        { error: "Judul dan tanggal agenda wajib diisi." },
        { status: 400 }
      );
    }

    const { dayNumber, monthShort } = parseDateBadge(body.date);

    const created = await prisma.agendaItem.create({
      data: {
        title: body.title.trim(),
        date: body.date,
        dayNumber,
        monthShort,
        time: body.time?.trim() || "08.00 WIB – Selesai",
        location: body.location?.trim() || "SDN Sungapan",
        category: body.category || "Akademik",
        description: body.description?.trim() || "",
      },
    });

    revalidatePath("/");
    revalidatePath("/info-sekolah");

    return NextResponse.json({ item: created }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Gagal menambahkan agenda." },
      { status: 500 }
    );
  }
}
