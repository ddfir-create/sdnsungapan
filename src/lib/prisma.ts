import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

const cached = globalForPrisma.prisma;
const hasLatestModels =
  cached &&
  "classSummaryRecord" in cached &&
  "staffMemberRecord" in cached &&
  "galleryItemRecord" in cached &&
  "downloadItemRecord" in cached &&
  "contactMessage" in cached &&
  "ppdbRegistration" in cached &&
  "learningResource" in cached;

export const prisma = hasLatestModels
  ? cached
  : new PrismaClient({
      log:
        process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
    });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
