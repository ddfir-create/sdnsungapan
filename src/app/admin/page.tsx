import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import {
  getAcademicDatabaseSummary,
  getAgendaEvents,
  getAnnouncements,
  getContactMessages,
  getDownloads,
  getGalleryItems,
  getLearningResources,
  getNewsList,
  getPpdbRegistrations,
  getSchoolProfile,
  getStaffMembers,
} from "@/lib/cms";
import { AdminDashboard } from "@/components/AdminDashboard";

export const metadata: Metadata = {
  title: "Dashboard CMS",
  description: "Panel pengelola konten website SDN Sungapan.",
};

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const [
    profile,
    news,
    announcements,
    agenda,
    staff,
    gallery,
    downloads,
    academicDb,
    messages,
    ppdb,
    learning,
  ] = await Promise.all([
    getSchoolProfile(),
    getNewsList(),
    getAnnouncements(),
    getAgendaEvents(),
    getStaffMembers(),
    getGalleryItems(),
    getDownloads(),
    getAcademicDatabaseSummary(),
    getContactMessages(),
    getPpdbRegistrations(),
    getLearningResources(),
  ]);

  return (
    <AdminDashboard
      adminName={session.name}
      initialProfile={profile}
      initialNews={news}
      initialAnnouncements={announcements}
      initialAgenda={agenda}
      initialStaff={staff}
      initialGallery={gallery}
      initialDownloads={downloads}
      initialClasses={academicDb.classes}
      initialMessages={messages}
      initialPpdb={ppdb}
      initialLearning={learning}
    />
  );
}
