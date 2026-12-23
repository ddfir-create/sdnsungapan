import {
  academicDatabaseSummaryData,
  agendaEventsData,
  announcementsData,
  downloadsData,
  galleryItemsData,
  heroSlidesData,
  newsArticlesData,
  quickServicesData,
  schoolProfileData,
  schoolStatsData,
  staffMembersData,
} from "@/data/school-data";
import { prisma } from "@/lib/prisma";
import type {
  AcademicDatabaseSummary,
  AgendaEvent,
  Announcement,
  ContactMessageItem,
  DownloadItem,
  GalleryItem,
  HeroSlide,
  LearningResourceItem,
  NewsArticle,
  PpdbRegistrationItem,
  QuickService,
  SchoolProfile,
  SchoolStat,
  StaffCategory,
  StaffMember,
} from "@/types/cms";

function safeJsonArray(jsonStr: string, fallback: string[]): string[] {
  try {
    const parsed = JSON.parse(jsonStr);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

export async function getSchoolProfile(): Promise<SchoolProfile> {
  try {
    const row = await prisma.schoolProfileSetting.findUnique({
      where: { id: "main" },
    });
    if (!row) return schoolProfileData;

    return {
      name: row.name,
      shortName: row.shortName,
      npsn: row.npsn,
      nss: row.nss,
      status: row.status,
      accreditation: row.accreditation,
      skPendirian: row.skPendirian,
      tglPendirian: row.tglPendirian,
      skAkreditasi: row.skAkreditasi,
      tglAkreditasi: row.tglAkreditasi,
      curriculum: row.curriculum,
      address: row.address,
      village: row.village,
      district: row.district,
      regency: row.regency,
      province: row.province,
      postalCode: row.postalCode,
      phone: row.phone,
      email: row.email,
      website: row.website,
      operationalHours: row.operationalHours,
      motto: row.motto,
      tagline: row.tagline,
      vision: row.vision,
      missions: safeJsonArray(row.missionsJson, schoolProfileData.missions),
      history: safeJsonArray(row.historyJson, schoolProfileData.history),
      principal: {
        name: row.principalName,
        nip: row.principalNip,
        title: row.principalTitle,
        greetingTitle: row.greetingTitle,
        greetingParagraphs: safeJsonArray(
          row.greetingParagraphsJson,
          schoolProfileData.principal.greetingParagraphs
        ),
        photoUrl: row.principalPhotoUrl,
      },
      heroImage1: row.heroImage1,
      heroImage2: row.heroImage2,
      socialMedia: schoolProfileData.socialMedia,
    };
  } catch {
    return schoolProfileData;
  }
}

export async function getHeroSlides(): Promise<HeroSlide[]> {
  try {
    const row = await prisma.schoolProfileSetting.findUnique({
      where: { id: "main" },
      select: { heroImage1: true, heroImage2: true },
    });
    if (!row) return heroSlidesData;
    return heroSlidesData.map((slide, idx) => ({
      ...slide,
      imageUrl:
        idx === 0
          ? row.heroImage1 || slide.imageUrl
          : idx === 1
            ? row.heroImage2 || slide.imageUrl
            : slide.imageUrl,
    }));
  } catch {
    return heroSlidesData;
  }
}

export async function getQuickServices(): Promise<QuickService[]> {
  return quickServicesData;
}

export async function getStaffMembers(
  category?: StaffCategory
): Promise<StaffMember[]> {
  try {
    const rows = await prisma.staffMemberRecord.findMany({
      where: category ? { category } : undefined,
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });
    if (rows.length === 0 && !category) return staffMembersData;
    return rows.map((row) => ({
      id: row.id,
      name: row.name,
      nip: row.nip,
      position: row.position,
      subjectOrClass: row.subjectOrClass,
      education: row.education,
      category: row.category as StaffCategory,
      photoUrl: row.photoUrl,
    }));
  } catch {
    if (!category) return staffMembersData;
    return staffMembersData.filter((member) => member.category === category);
  }
}

export async function getGalleryItems(
  type?: "foto" | "video"
): Promise<GalleryItem[]> {
  try {
    const rows = await prisma.galleryItemRecord.findMany({
      where: type ? { type } : undefined,
      orderBy: { date: "desc" },
    });
    return rows.map((row) => ({
      id: row.id,
      title: row.title,
      category: row.category,
      type: row.type as "foto" | "video",
      date: row.date,
      thumbnailUrl: row.thumbnailUrl,
      videoUrl: row.videoUrl ?? undefined,
      description: row.description,
    }));
  } catch {
    if (!type) return galleryItemsData;
    return galleryItemsData.filter((item) => item.type === type);
  }
}

export async function getDownloads(): Promise<DownloadItem[]> {
  try {
    const rows = await prisma.downloadItemRecord.findMany({
      orderBy: { updatedAt: "desc" },
    });
    return rows.map((row) => ({
      id: row.id,
      title: row.title,
      category: row.category as DownloadItem["category"],
      fileSize: row.fileSize,
      fileFormat: row.fileFormat,
      updatedAt: row.updatedAt,
      fileUrl: row.fileUrl,
      description: row.description,
    }));
  } catch {
    return downloadsData;
  }
}

export async function getAcademicDatabaseSummary(): Promise<AcademicDatabaseSummary> {
  try {
    const [rows, staffRows] = await Promise.all([
      prisma.classSummaryRecord.findMany({
        orderBy: [{ sortOrder: "asc" }, { grade: "asc" }],
      }),
      prisma.staffMemberRecord.findMany(),
    ]);

    if (rows.length === 0) return academicDatabaseSummaryData;

    const classes = rows.map((r) => ({
      grade: r.grade,
      rombel: r.rombel,
      male: r.male,
      female: r.female,
      total: r.male + r.female,
    }));

    const totalStudents = classes.reduce((acc, c) => acc + c.total, 0);
    const totalRombel = classes.reduce((acc, c) => acc + c.rombel, 0);
    const totalTeachers = staffRows.filter(
      (s) => s.category === "guru" || s.category === "pimpinan"
    ).length;
    const totalStaff = staffRows.filter((s) => s.category === "tendik").length;

    return {
      academicYear: academicDatabaseSummaryData.academicYear,
      totalStudents,
      totalTeachers:
        totalTeachers > 0
          ? totalTeachers
          : academicDatabaseSummaryData.totalTeachers,
      totalStaff:
        totalStaff > 0 ? totalStaff : academicDatabaseSummaryData.totalStaff,
      totalRombel,
      classes,
    };
  } catch {
    return academicDatabaseSummaryData;
  }
}

export async function getSchoolStats(): Promise<SchoolStat[]> {
  try {
    const [db, profile] = await Promise.all([
      getAcademicDatabaseSummary(),
      getSchoolProfile(),
    ]);
    return [
      {
        id: "stat-students",
        label: "Peserta Didik",
        value: String(db.totalStudents),
        suffix: "Siswa",
        description: "Kelas I sampai Kelas VI aktif",
        icon: "users",
      },
      {
        id: "stat-teachers",
        label: "Guru & Tendik",
        value: String(db.totalTeachers + db.totalStaff),
        suffix: "PTK",
        description: "Pendidik bersertifikasi & staf",
        icon: "graduation",
      },
      {
        id: "stat-classes",
        label: "Rombongan Belajar",
        value: String(db.totalRombel),
        suffix: "Rombel",
        description: "Ruang kelas nyaman & bersih",
        icon: "book",
      },
      {
        id: "stat-accreditation",
        label: "Akreditasi Sekolah",
        value: profile.accreditation.split(" ")[0] || "A",
        suffix: "Unggul",
        description: "Terakreditasi BAN-S/M",
        icon: "award",
      },
    ];
  } catch {
    return schoolStatsData;
  }
}

export async function getNewsList(limit?: number): Promise<NewsArticle[]> {
  try {
    const rows = await prisma.newsPost.findMany({
      orderBy: { publishedAt: "desc" },
      take: typeof limit === "number" ? limit : undefined,
    });
    return rows.map((row) => ({
      id: row.id,
      slug: row.slug,
      title: row.title,
      excerpt: row.excerpt,
      content: safeJsonArray(row.contentJson, [row.excerpt]),
      category: row.category as NewsArticle["category"],
      publishedAt: row.publishedAt,
      author: row.author,
      imageUrl: row.imageUrl,
      featured: row.featured,
    }));
  } catch {
    const sorted = [...newsArticlesData].sort((a, b) =>
      b.publishedAt.localeCompare(a.publishedAt)
    );
    return typeof limit === "number" ? sorted.slice(0, limit) : sorted;
  }
}

export async function getNewsBySlug(
  slug: string
): Promise<NewsArticle | undefined> {
  try {
    const row = await prisma.newsPost.findUnique({ where: { slug } });
    if (!row) return undefined;
    return {
      id: row.id,
      slug: row.slug,
      title: row.title,
      excerpt: row.excerpt,
      content: safeJsonArray(row.contentJson, [row.excerpt]),
      category: row.category as NewsArticle["category"],
      publishedAt: row.publishedAt,
      author: row.author,
      imageUrl: row.imageUrl,
      featured: row.featured,
    };
  } catch {
    return newsArticlesData.find((item) => item.slug === slug);
  }
}

export async function getAnnouncements(limit?: number): Promise<Announcement[]> {
  try {
    const rows = await prisma.announcementPost.findMany({
      orderBy: { date: "desc" },
      take: typeof limit === "number" ? limit : undefined,
    });
    return rows.map((row) => ({
      id: row.id,
      title: row.title,
      date: row.date,
      category: row.category,
      summary: row.summary,
      urgent: row.urgent,
    }));
  } catch {
    const sorted = [...announcementsData].sort((a, b) =>
      b.date.localeCompare(a.date)
    );
    return typeof limit === "number" ? sorted.slice(0, limit) : sorted;
  }
}

export async function getAgendaEvents(limit?: number): Promise<AgendaEvent[]> {
  try {
    const rows = await prisma.agendaItem.findMany({
      orderBy: { date: "asc" },
      take: typeof limit === "number" ? limit : undefined,
    });
    return rows.map((row) => ({
      id: row.id,
      title: row.title,
      date: row.date,
      dayNumber: row.dayNumber,
      monthShort: row.monthShort,
      time: row.time,
      location: row.location,
      category: row.category,
      description: row.description,
    }));
  } catch {
    return typeof limit === "number"
      ? agendaEventsData.slice(0, limit)
      : agendaEventsData;
  }
}

export async function getContactMessages(): Promise<ContactMessageItem[]> {
  try {
    const rows = await prisma.contactMessage.findMany({
      orderBy: { createdAt: "desc" },
    });
    return rows.map((row) => ({
      id: row.id,
      name: row.name,
      phone: row.phone,
      subject: row.subject,
      message: row.message,
      isRead: row.isRead,
      createdAt: row.createdAt.toISOString(),
    }));
  } catch {
    return [];
  }
}

export async function getPpdbRegistrations(): Promise<PpdbRegistrationItem[]> {
  try {
    const rows = await prisma.ppdbRegistration.findMany({
      orderBy: { createdAt: "desc" },
    });
    return rows.map((row) => ({
      id: row.id,
      registrationNumber: row.registrationNumber,
      pathway: row.pathway,
      studentName: row.studentName,
      nik: row.nik,
      birthPlace: row.birthPlace,
      birthDate: row.birthDate,
      gender: row.gender,
      religion: row.religion,
      previousSchool: row.previousSchool,
      address: row.address,
      rtRw: row.rtRw,
      village: row.village,
      district: row.district,
      fatherName: row.fatherName,
      motherName: row.motherName,
      parentOccupation: row.parentOccupation,
      parentPhone: row.parentPhone,
      status: row.status,
      notes: row.notes,
      createdAt: row.createdAt.toISOString(),
    }));
  } catch {
    return [];
  }
}

export async function getLearningResources(): Promise<LearningResourceItem[]> {
  try {
    const rows = await prisma.learningResource.findMany({
      orderBy: { createdAt: "desc" },
    });
    return rows.map((row) => ({
      id: row.id,
      title: row.title,
      type: row.type === "buku" ? "buku" : "video",
      category: row.category,
      grade: row.grade,
      subject: row.subject,
      url: row.url,
      thumbnailUrl: row.thumbnailUrl,
      description: row.description,
      createdAt: row.createdAt.toISOString(),
    }));
  } catch {
    return [];
  }
}
