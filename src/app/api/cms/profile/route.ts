import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const profile = await prisma.schoolProfileSetting.findUnique({
    where: { id: "main" },
  });
  return NextResponse.json({ profile });
}

export async function PUT(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      name: string;
      npsn: string;
      nss: string;
      accreditation: string;
      skPendirian?: string;
      tglPendirian?: string;
      skAkreditasi?: string;
      tglAkreditasi?: string;
      curriculum: string;
      address: string;
      district: string;
      regency: string;
      province: string;
      postalCode: string;
      phone: string;
      email: string;
      operationalHours: string;
      motto: string;
      tagline: string;
      vision: string;
      missions: string[];
      history: string[];
      principalName: string;
      principalNip: string;
      principalTitle: string;
      greetingTitle: string;
      greetingParagraphs: string[];
      heroImage1?: string;
      heroImage2?: string;
    };

    const updated = await prisma.schoolProfileSetting.update({
      where: { id: "main" },
      data: {
        name: body.name,
        shortName: body.name,
        npsn: body.npsn,
        nss: body.nss,
        accreditation: body.accreditation,
        skPendirian: body.skPendirian,
        tglPendirian: body.tglPendirian,
        skAkreditasi: body.skAkreditasi,
        tglAkreditasi: body.tglAkreditasi,
        curriculum: body.curriculum,
        address: body.address,
        district: body.district,
        regency: body.regency,
        province: body.province,
        postalCode: body.postalCode,
        phone: body.phone,
        email: body.email,
        operationalHours: body.operationalHours,
        motto: body.motto,
        tagline: body.tagline,
        vision: body.vision,
        missionsJson: JSON.stringify(body.missions ?? []),
        historyJson: JSON.stringify(body.history ?? []),
        principalName: body.principalName,
        principalNip: body.principalNip,
        principalTitle: body.principalTitle,
        greetingTitle: body.greetingTitle,
        greetingParagraphsJson: JSON.stringify(body.greetingParagraphs ?? []),
        ...(body.heroImage1 ? { heroImage1: body.heroImage1 } : {}),
        ...(body.heroImage2 ? { heroImage2: body.heroImage2 } : {}),
      },
    });

    revalidatePath("/");
    revalidatePath("/profil");
    revalidatePath("/kontak");
    revalidatePath("/database");

    return NextResponse.json({ profile: updated });
  } catch {
    return NextResponse.json(
      { error: "Gagal memperbarui profil sekolah." },
      { status: 500 }
    );
  }
}
