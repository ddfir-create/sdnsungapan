import { prisma } from "@/lib/prisma";

export interface VisitorStats {
  today: number;
  month: number;
  total: number;
  online: number;
}

const ONLINE_TTL_MS = 5 * 60 * 1000; // 5 menit
const activeSessions = new Map<string, number>();
const memoryDailyCounts = new Map<string, number>();

function getJakartaDateKey(date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);

  const year = parts.find((p) => p.type === "year")?.value ?? "2026";
  const month = parts.find((p) => p.type === "month")?.value ?? "01";
  const day = parts.find((p) => p.type === "day")?.value ?? "01";
  return `${year}-${month}-${day}`;
}

function touchSession(sessionId?: string): number {
  const now = Date.now();
  for (const [id, lastSeen] of activeSessions.entries()) {
    if (now - lastSeen > ONLINE_TTL_MS) {
      activeSessions.delete(id);
    }
  }
  if (sessionId && sessionId.trim()) {
    activeSessions.set(sessionId.trim(), now);
  }
  return Math.max(1, activeSessions.size);
}

async function ensureVisitorTable(): Promise<void> {
  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS "VisitorDailyStat" (
      "dateKey" TEXT PRIMARY KEY,
      "visits" INTEGER NOT NULL DEFAULT 0,
      "updatedAt" TEXT NOT NULL
    )
  `);
}

async function readDbStats(
  todayKey: string,
  monthPrefix: string
): Promise<Omit<VisitorStats, "online">> {
  await ensureVisitorTable();

  const todayRows = (await prisma.$queryRawUnsafe(
    `SELECT "visits" FROM "VisitorDailyStat" WHERE "dateKey" = ?`,
    todayKey
  )) as Array<{ visits: number | bigint }>;

  const monthRows = (await prisma.$queryRawUnsafe(
    `SELECT COALESCE(SUM("visits"), 0) AS total FROM "VisitorDailyStat" WHERE "dateKey" LIKE ?`,
    `${monthPrefix}%`
  )) as Array<{ total: number | bigint }>;

  const totalRows = (await prisma.$queryRawUnsafe(
    `SELECT COALESCE(SUM("visits"), 0) AS total FROM "VisitorDailyStat"`
  )) as Array<{ total: number | bigint }>;

  return {
    today: Number(todayRows[0]?.visits ?? 0),
    month: Number(monthRows[0]?.total ?? 0),
    total: Number(totalRows[0]?.total ?? 0),
  };
}

function readMemoryStats(
  todayKey: string,
  monthPrefix: string
): Omit<VisitorStats, "online"> {
  let month = 0;
  let total = 0;
  for (const [key, count] of memoryDailyCounts.entries()) {
    total += count;
    if (key.startsWith(monthPrefix)) {
      month += count;
    }
  }
  return {
    today: memoryDailyCounts.get(todayKey) ?? 0,
    month,
    total,
  };
}

export async function getVisitorStats(sessionId?: string): Promise<VisitorStats> {
  const online = touchSession(sessionId);
  const todayKey = getJakartaDateKey();
  const monthPrefix = todayKey.slice(0, 7);

  try {
    const counts = await readDbStats(todayKey, monthPrefix);
    return { ...counts, online };
  } catch {
    const counts = readMemoryStats(todayKey, monthPrefix);
    return { ...counts, online };
  }
}

export async function recordVisitorHit(
  sessionId?: string
): Promise<VisitorStats> {
  const online = touchSession(sessionId);
  const todayKey = getJakartaDateKey();
  const monthPrefix = todayKey.slice(0, 7);
  const nowIso = new Date().toISOString();

  try {
    await ensureVisitorTable();
    await prisma.$executeRawUnsafe(
      `
      INSERT INTO "VisitorDailyStat" ("dateKey", "visits", "updatedAt")
      VALUES (?, 1, ?)
      ON CONFLICT("dateKey") DO UPDATE SET
        "visits" = "VisitorDailyStat"."visits" + 1,
        "updatedAt" = excluded."updatedAt"
      `,
      todayKey,
      nowIso
    );
    const counts = await readDbStats(todayKey, monthPrefix);
    return { ...counts, online };
  } catch {
    memoryDailyCounts.set(todayKey, (memoryDailyCounts.get(todayKey) ?? 0) + 1);
    const counts = readMemoryStats(todayKey, monthPrefix);
    return { ...counts, online };
  }
}
