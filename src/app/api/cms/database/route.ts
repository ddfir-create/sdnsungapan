import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const classes = await prisma.classSummaryRecord.findMany({
    orderBy: [{ sortOrder: "asc" }, { grade: "asc" }],
  });
  return NextResponse.json({ classes });
}

export async function PUT(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      classes: Array<{
        id?: string;
        grade: string;
        rombel: number;
        male: number;
        female: number;
      }>;
    };

    for (const row of body.classes ?? []) {
      await prisma.classSummaryRecord.upsert({
        where: { grade: row.grade },
        update: {
          rombel: Number(row.rombel) || 1,
          male: Number(row.male) || 0,
          female: Number(row.female) || 0,
        },
        create: {
          grade: row.grade,
          rombel: Number(row.rombel) || 1,
          male: Number(row.male) || 0,
          female: Number(row.female) || 0,
        },
      });
    }

    revalidatePath("/");
    revalidatePath("/database");

    const updated = await prisma.classSummaryRecord.findMany({
      orderBy: [{ sortOrder: "asc" }, { grade: "asc" }],
    });
    return NextResponse.json({ classes: updated });
  } catch {
    return NextResponse.json(
      { error: "Gagal memperbarui data kelas." },
      { status: 500 }
    );
  }
}
