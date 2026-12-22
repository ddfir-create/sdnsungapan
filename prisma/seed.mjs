import crypto from "crypto";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

async function main() {
  // 1. Seed default admin user
  const existingAdmin = await prisma.adminUser.findUnique({
    where: { username: "admin" },
  });

  if (!existingAdmin) {
    await prisma.adminUser.create({
      data: {
        username: "admin",
        name: "Administrator SDN Sungapan",
        passwordHash: hashPassword("sdnsungapan2026"),
        role: "admin",
      },
    });
    console.log("Seeded default admin user (admin / sdnsungapan2026)");
  }

  // 2. Seed School Profile
  await prisma.schoolProfileSetting.upsert({
    where: { id: "main" },
    update: {},
    create: {
      id: "main",
      name: "SDN Sungapan",
      shortName: "SDN Sungapan",
      npsn: "20202345",
      nss: "101020609012",
      status: "Negeri",
      accreditation: "A (Unggul)",
      skPendirian: "2568/82/1981",
      tglPendirian: "1979-01-01",
      skAkreditasi: "02.00/533/BAP-SM/XI/2010",
      tglAkreditasi: "09-11-2010",
      curriculum: "Kurikulum Merdeka",
      address: "Kp. Sungapan RT.17/04",
      village: "Kadudampit",
      district: "Kec. Kadudampit",
      regency: "Kab. Sukabumi",
      province: "Jawa Barat",
      postalCode: "43153",
      phone: "(0266) 221-840",
      email: "info@sdnsungapan.sch.id",
      website: "https://sdnsungapan.sch.id",
      operationalHours: "Senin – Sabtu, 07.00 – 13.30 WIB",
      motto: "Cerdas, Berkarakter, dan Berbudaya Lingkungan",
      tagline: "Portal Informasi & Digitalisasi Pendidikan Dasar",
      vision:
        "Terwujudnya peserta didik SDN Sungapan yang beriman, bertakwa, berakhlak mulia, cerdas, kreatif, mandiri, serta peduli terhadap lingkungan.",
      missionsJson: JSON.stringify([
        "Menanamkan nilai-nilai keimanan, ketakwaan, dan budi pekerti luhur dalam kehidupan sehari-hari di sekolah.",
        "Melaksanakan pembelajaran aktif, inovatif, dan menyenangkan berbasis Kurikulum Merdeka.",
        "Mengembangkan potensi akademik, literasi, numerasi, seni, dan olahraga peserta didik secara optimal.",
        "Mewujudkan lingkungan sekolah yang bersih, hijau, aman, dan ramah anak di kawasan kaki Gunung Gede Pangrango.",
        "Meningkatkan kompetensi pendidik dan tenaga kependidikan serta transparansi layanan berbasis teknologi informasi.",
      ]),
      historyJson: JSON.stringify([
        "SDN Sungapan merupakan sekolah dasar negeri yang melayani pendidikan dasar bagi masyarakat Kampung Sungapan dan sekitarnya di Kecamatan Kadudampit, Kabupaten Sukabumi, Jawa Barat.",
        "Seiring perkembangan zaman dan kebutuhan transformasi digital sekolah, SDN Sungapan terus berinovasi dalam menghadirkan layanan informasi sekolah yang terbuka, cepat, dan mudah diakses oleh orang tua, siswa, dan masyarakat.",
      ]),
      principalName: "H. Dedi Suryadi, S.Pd., M.Pd.",
      principalNip: "19720514 199803 1 006",
      principalTitle: "Kepala Sekolah SDN Sungapan",
      greetingTitle: "Sambutan Kepala Sekolah",
      greetingParagraphsJson: JSON.stringify([
        "Assalamu'alaikum Warahmatullahi Wabarakatuh. Salam sejahtera bagi kita semua, khususnya warga besar SDN Sungapan, orang tua/wali murid, serta masyarakat Kadudampit, Kabupaten Sukabumi.",
        "Puji syukur ke hadirat Allah SWT atas rahmat dan karunia-Nya, sehingga website resmi SDN Sungapan dapat hadir sebagai jendela informasi, komunikasi, dan transparansi layanan pendidikan sekolah kami.",
        "Melalui portal ini, kami berharap orang tua dan masyarakat dapat mengikuti perkembangan kegiatan belajar mengajar, prestasi siswa, pengumuman penting, serta berbagai agenda sekolah dengan mudah dan akurat. Mari bersama kita wujudkan generasi muda yang cerdas, berkarakter Pancasila, dan berdaya saing.",
      ]),
      principalPhotoUrl: "/images/kepala-sekolah.svg",
    },
  });

  // 3. Seed News
  const newsCount = await prisma.newsPost.count();
  if (newsCount === 0) {
    await prisma.newsPost.createMany({
      data: [
        {
          slug: "peringatan-hari-pramuka-dan-perkemahan-sabtu-minggu-sdn-sungapan",
          title:
            "Semarak Peringatan Hari Pramuka & Latihan Kepemimpinan Siswa SDN Sungapan",
          excerpt:
            "Siswa kelas IV hingga VI mengikuti kegiatan upacara, permainan edukatif, dan kerja bakti lingkungan di halaman SDN Sungapan.",
          contentJson: JSON.stringify([
            "Dalam rangka menumbuhkan jiwa kemandirian, gotong royong, dan kedisiplinan sejak dini, Gugus Depan SDN Sungapan menyelenggarakan kegiatan Peringatan Hari Pramuka yang diikuti seluruh siswa kelas IV, V, dan VI.",
            "Kegiatan diawali dengan upacara pembukaan di lapangan sekolah yang dipimpin langsung oleh Kepala Sekolah selaku Kamabigus. Setelah upacara, siswa mengikuti berbagai pos keterampilan seperti tali-temali, pengetahuan umum kebangsaan, serta aksi bersih lingkungan sekolah.",
            "Melalui kegiatan kepramukaan ini, sekolah berharap karakter Profil Pelajar Pancasila dapat tertanam kuat dalam keseharian peserta didik.",
          ]),
          category: "Kegiatan",
          publishedAt: "2026-08-14",
          author: "Admin SDN Sungapan",
          imageUrl: "/images/news-pramuka.svg",
          featured: true,
        },
        {
          slug: "sdn-sungapan-raih-juara-lomba-literasi-dan-baca-puisi-kecamatan",
          title:
            "Siswa SDN Sungapan Raih Juara I Lomba Baca Puisi Tingkat Kec. Kadudampit",
          excerpt:
            "Prestasi membanggakan diraih siswi kelas V dalam Festival Lomba Seni Siswa Nasional (FLS2N) tingkat kecamatan.",
          contentJson: JSON.stringify([
            "Kabar membanggakan datang dari ajang Festival Lomba Seni Siswa Nasional (FLS2N) tingkat Kecamatan Kadudampit, Kabupaten Sukabumi. Perwakilan SDN Sungapan berhasil meraih Juara I pada cabang Lomba Baca Puisi.",
            "Keberhasilan ini merupakan hasil latihan rutin bersama guru pembina ekstrakurikuler literasi dan seni bahasa di sekolah setiap pekan.",
            "Kepala Sekolah menyampaikan apresiasi setinggi-tingginya kepada siswa, guru pembimbing, dan orang tua yang terus mendukung pengembangan bakat peserta didik.",
          ]),
          category: "Prestasi",
          publishedAt: "2026-07-22",
          author: "Tim Literasi Sekolah",
          imageUrl: "/images/news-prestasi.svg",
          featured: true,
        },
        {
          slug: "implementasi-pojok-baca-kelas-untuk-tingkatkan-minat-baca-siswa",
          title:
            "Optimalisasi Pojok Baca Kelas untuk Tingkatkan Minat Literasi Siswa",
          excerpt:
            "Program pembiasaan membaca 15 menit sebelum pelajaran dimulai terus digalakkan di seluruh ruang kelas SDN Sungapan.",
          contentJson: JSON.stringify([
            "Sebagai bagian dari Gerakan Literasi Sekolah (GLS), SDN Sungapan menata ulang pojok baca di setiap ruang kelas dengan koleksi buku cerita rakyat Nusantara, sains populer anak, dan buku bergambar.",
            "Setiap pagi sebelum jam pelajaran pertama dimulai, peserta didik diajak membaca buku pilihan selama 15 menit dan menceritakan kembali isi bacaan secara bergantian.",
          ]),
          category: "Edukasi",
          publishedAt: "2026-07-10",
          author: "Koordinator Kurikulum",
          imageUrl: "/images/news-literasi.svg",
          featured: true,
        },
        {
          slug: "sosialisasi-kurikulum-merdeka-dan-pertemuan-wali-murid-awal-tahun",
          title:
            "Pertemuan Wali Murid & Sosialisasi Program Sekolah Tahun Ajaran Baru",
          excerpt:
            "Sinergi antara pihak sekolah, komite, dan orang tua dalam mendukung kenyamanan belajar siswa di SDN Sungapan.",
          contentJson: JSON.stringify([
            "SDN Sungapan menggelar pertemuan bersama orang tua/wali murid kelas I sampai kelas VI guna menyamakan persepsi mengenai program pembelajaran, tata tertib, serta penguatan karakter siswa di rumah dan sekolah.",
            "Dalam pertemuan tersebut juga diperkenalkan rencana pemanfaatan portal website sekolah agar informasi akademik dan pengumuman dapat diterima wali murid lebih cepat.",
          ]),
          category: "Pengumuman",
          publishedAt: "2026-07-04",
          author: "Humas SDN Sungapan",
          imageUrl: "/images/news-rapat.svg",
          featured: false,
        },
      ],
    });
  }

  // 4. Seed Announcements
  const annCount = await prisma.announcementPost.count();
  if (annCount === 0) {
    await prisma.announcementPost.createMany({
      data: [
        {
          title: "Jadwal Pembagian Rapor Semester Ganjil Tahun Ajaran 2026/2027",
          date: "2026-12-18",
          category: "Akademik",
          summary:
            "Pembagian rapor dilaksanakan pada hari Sabtu pukul 08.00 WIB oleh wali kelas masing-masing. Diharapkan kehadiran orang tua/wali murid tepat waktu.",
          urgent: true,
        },
        {
          title: "Persiapan Libur Semester & Jadwal Masuk Kembali Awal Tahun",
          date: "2026-12-15",
          category: "Info Sekolah",
          summary:
            "Kegiatan belajar mengajar diliburkan sesuai kalender pendidikan Dinas Pendidikan Kab. Sukabumi dan aktif kembali pada awal Januari.",
          urgent: false,
        },
        {
          title: "Pemutakhiran Data DAPODIK Peserta Didik (KK & Akta Kelahiran)",
          date: "2026-11-28",
          category: "Administrasi",
          summary:
            "Bagi wali murid kelas I maupun siswa pindahan yang belum menyerahkan fotokopi KK terbaru, dimohon segera menghubungi operator sekolah.",
          urgent: false,
        },
      ],
    });
  }

  // 5. Seed Agenda
  const agendaCount = await prisma.agendaItem.count();
  if (agendaCount === 0) {
    await prisma.agendaItem.createMany({
      data: [
        {
          title: "Pembagian Rapor Semester Ganjil",
          date: "2026-12-20",
          dayNumber: "20",
          monthShort: "DES",
          time: "08.00 – 11.00 WIB",
          location: "Ruang Kelas I – VI SDN Sungapan",
          category: "Akademik",
          description:
            "Pengambilan buku laporan hasil belajar oleh orang tua/wali murid.",
        },
        {
          title: "Rapat Kerja Guru & Penyusunan Perangkat Ajar Semester Genap",
          date: "2027-01-04",
          dayNumber: "04",
          monthShort: "JAN",
          time: "08.30 – 13.00 WIB",
          location: "Ruang Guru SDN Sungapan",
          category: "Internal GTK",
          description:
            "Evaluasi pembelajaran semester ganjil dan persiapan modul ajar.",
        },
        {
          title: "Hari Pertama Masuk Sekolah Semester Genap & Upacara Bendera",
          date: "2027-01-06",
          dayNumber: "06",
          monthShort: "JAN",
          time: "07.00 – 08.00 WIB",
          location: "Lapangan Upacara SDN Sungapan",
          category: "Kesiswaan",
          description:
            "Penyambutan siswa di gerbang sekolah dan upacara awal semester.",
        },
        {
          title: "Sabtu Bersih & Kerja Bakti Lingkungan Sekolah",
          date: "2027-01-16",
          dayNumber: "16",
          monthShort: "JAN",
          time: "07.30 – 09.30 WIB",
          location: "Lingkungan SDN Sungapan",
          category: "Adiwiyata",
          description:
            "Kegiatan rutin menjaga kebersihan taman kelas dan pemilahan sampah.",
        },
      ],
    });
  }

  // 6. Seed Staff Members (GTK)
  const staffCount = await prisma.staffMemberRecord.count();
  if (staffCount === 0) {
    await prisma.staffMemberRecord.createMany({
      data: [
        {
          name: "H. Dedi Suryadi, S.Pd., M.Pd.",
          nip: "19720514 199803 1 006",
          position: "Kepala Sekolah",
          subjectOrClass: "Manajemen Sekolah",
          education: "S2 Manajemen Pendidikan",
          category: "pimpinan",
          photoUrl: "/images/kepala-sekolah.svg",
          sortOrder: 1,
        },
        {
          name: "Siti Aminah, S.Pd.SD",
          nip: "19810412 200604 2 014",
          position: "Guru Kelas I",
          subjectOrClass: "Wali Kelas I-A",
          education: "S1 PGSD",
          category: "guru",
          photoUrl: "/images/staff-avatar.svg",
          sortOrder: 2,
        },
        {
          name: "Asep Saepudin, S.Pd.",
          nip: "19840921 200902 1 003",
          position: "Guru Kelas II",
          subjectOrClass: "Wali Kelas II",
          education: "S1 PGSD",
          category: "guru",
          photoUrl: "/images/staff-avatar.svg",
          sortOrder: 3,
        },
        {
          name: "Rina Marlina, S.Pd.",
          nip: "19870310 201101 2 008",
          position: "Guru Kelas III",
          subjectOrClass: "Wali Kelas III",
          education: "S1 PGSD",
          category: "guru",
          photoUrl: "/images/staff-avatar.svg",
          sortOrder: 4,
        },
        {
          name: "Budi Hartono, S.Pd.",
          nip: "19890715 201503 1 004",
          position: "Guru Kelas IV",
          subjectOrClass: "Wali Kelas IV",
          education: "S1 PGSD",
          category: "guru",
          photoUrl: "/images/staff-avatar.svg",
          sortOrder: 5,
        },
        {
          name: "Neng Yuliawati, S.Pd.",
          nip: "19910218 201903 2 011",
          position: "Guru Kelas V",
          subjectOrClass: "Wali Kelas V",
          education: "S1 PGSD",
          category: "guru",
          photoUrl: "/images/staff-avatar.svg",
          sortOrder: 6,
        },
        {
          name: "Ujang Rohman, S.Pd.I.",
          nip: "19831105 201001 1 009",
          position: "Guru PAI",
          subjectOrClass: "Pendidikan Agama Islam",
          education: "S1 Pendidikan Agama Islam",
          category: "guru",
          photoUrl: "/images/staff-avatar.svg",
          sortOrder: 7,
        },
        {
          name: "Rizky Fauzan, S.Pd.",
          nip: "19940620 202221 1 002",
          position: "Guru PJOK",
          subjectOrClass: "Pendidikan Jasmani & Olahraga",
          education: "S1 PJKR",
          category: "guru",
          photoUrl: "/images/staff-avatar.svg",
          sortOrder: 8,
        },
        {
          name: "Hendra Wijaya, A.Md.",
          nip: "19900811 201903 1 005",
          position: "Operator Sekolah & TU",
          subjectOrClass: "Administrasi & DAPODIK",
          education: "D3 Manajemen Informatika",
          category: "tendik",
          photoUrl: "/images/staff-avatar.svg",
          sortOrder: 9,
        },
      ],
    });
  }

  // 7. Seed Gallery Items
  const galleryCount = await prisma.galleryItemRecord.count();
  if (galleryCount === 0) {
    await prisma.galleryItemRecord.createMany({
      data: [
        {
          title: "Upacara Bendera Senin Pagi di Lapangan SDN Sungapan",
          category: "Kegiatan Rutin",
          type: "foto",
          date: "2026-11-10",
          thumbnailUrl: "/images/news-pramuka.svg",
          description: "Pembiasaan disiplin dan cinta tanah air setiap hari Senin.",
        },
        {
          title: "Kegiatan Membaca Bersama di Pojok Baca Kelas",
          category: "Literasi",
          type: "foto",
          date: "2026-10-18",
          thumbnailUrl: "/images/news-literasi.svg",
          description:
            "Siswa antusias membaca buku cerita sebelum pembelajaran dimulai.",
        },
        {
          title: "Penyerahan Piala Juara Lomba Baca Puisi Kec. Kadudampit",
          category: "Prestasi",
          type: "foto",
          date: "2026-07-24",
          thumbnailUrl: "/images/news-prestasi.svg",
          description: "Apresiasi bagi siswa berprestasi tingkat kecamatan.",
        },
        {
          title: "Rapat Komite & Sosialisasi Program Kurikulum Merdeka",
          category: "Rapat & Sosialisasi",
          type: "foto",
          date: "2026-07-04",
          thumbnailUrl: "/images/news-rapat.svg",
          description: "Pertemuan wali murid di ruang aula SDN Sungapan.",
        },
        {
          title: "Video Profil & Lingkungan Asri SDN Sungapan",
          category: "Profil Video",
          type: "video",
          date: "2026-09-01",
          thumbnailUrl: "/images/hero-school.svg",
          videoUrl: "https://www.youtube.com",
          description:
            "Sekilas profil fasilitas belajar dan kegiatan siswa SDN Sungapan.",
        },
        {
          title: "Dokumentasi Senam Sehat & Olahraga Bersama",
          category: "Kesiswaan",
          type: "video",
          date: "2026-08-22",
          thumbnailUrl: "/images/hero-learning.svg",
          videoUrl: "https://www.youtube.com",
          description:
            "Kegiatan senam pagi bersama guru dan seluruh peserta didik.",
        },
      ],
    });
  }

  // 8. Seed Downloads
  const downloadCount = await prisma.downloadItemRecord.count();
  if (downloadCount === 0) {
    await prisma.downloadItemRecord.createMany({
      data: [
        {
          title: "Kalender Pendidikan Tahun Ajaran 2026/2027",
          category: "Akademik",
          fileSize: "2 KB",
          fileFormat: "PDF",
          updatedAt: "2026-07-01",
          fileUrl: "/docs/kalender-pendidikan-2026-2027.pdf",
          description:
            "Jadwal efektif belajar, ujian semester, dan hari libur resmi.",
        },
        {
          title: "Panduan & Formulir Pendaftaran SPMB / PPDB SDN Sungapan",
          category: "SPMB / PPDB",
          fileSize: "2 KB",
          fileFormat: "PDF",
          updatedAt: "2026-06-15",
          fileUrl: "/docs/panduan-spmb-ppdb-sdn-sungapan.pdf",
          description:
            "Persyaratan usia, berkas KK/akta, dan formulir pendaftaran siswa baru.",
        },
        {
          title: "Buku Saku Tata Tertib Peserta Didik SDN Sungapan",
          category: "Tata Tertib",
          fileSize: "2 KB",
          fileFormat: "PDF",
          updatedAt: "2026-07-10",
          fileUrl: "/docs/tata-tertib-sdn-sungapan.pdf",
          description:
            "Pedoman seragam, jam masuk, dan pembiasaan karakter siswa.",
        },
        {
          title: "Surat Permohonan Mutasi / Pindah Sekolah",
          category: "Formulir",
          fileSize: "2 KB",
          fileFormat: "PDF",
          updatedAt: "2026-08-02",
          fileUrl: "/docs/formulir-mutasi-sdn-sungapan.pdf",
          description:
            "Format surat keterangan permohonan pindah sekolah bagi orang tua.",
        },
      ],
    });
  }

  // 9. Seed Class Summary (Database Siswa)
  const classCount = await prisma.classSummaryRecord.count();
  if (classCount === 0) {
    await prisma.classSummaryRecord.createMany({
      data: [
        { grade: "Kelas I", rombel: 2, male: 23, female: 21, sortOrder: 1 },
        { grade: "Kelas II", rombel: 1, male: 20, female: 19, sortOrder: 2 },
        { grade: "Kelas III", rombel: 1, male: 19, female: 21, sortOrder: 3 },
        { grade: "Kelas IV", rombel: 2, male: 22, female: 20, sortOrder: 4 },
        { grade: "Kelas V", rombel: 1, male: 21, female: 20, sortOrder: 5 },
        { grade: "Kelas VI", rombel: 1, male: 20, female: 22, sortOrder: 6 },
      ],
    });
  }

  // 10. Seed Learning Resources (Pojok Belajar)
  const learningCount = await prisma.learningResource.count();
  if (learningCount === 0) {
    await prisma.learningResource.createMany({
      data: [
        {
          title: "Belajar Membaca & Mengenal Huruf Vokal Konsonan",
          type: "video",
          category: "Pelajaran",
          grade: "Kelas 1",
          subject: "Bahasa Indonesia",
          url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
          thumbnailUrl: "/images/news-literasi.svg",
          description:
            "Video pengenalan huruf dan suku kata sederhana untuk siswa kelas 1 SD.",
        },
        {
          title: "Penjumlahan & Pengurangan Bersusun Mudah",
          type: "video",
          category: "Pelajaran",
          grade: "Kelas 2",
          subject: "Matematika",
          url: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
          thumbnailUrl: "/images/hero-learning.svg",
          description:
            "Latihan berhitung cepat penjumlahan dan pengurangan dua angka.",
        },
        {
          title: "Mengenal Siklus Air dan Perubahan Wujud Benda",
          type: "video",
          category: "Pelajaran",
          grade: "Kelas 4",
          subject: "IPAS",
          url: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
          thumbnailUrl: "/images/hero-school.svg",
          description:
            "Penjelasan visual proses penguapan, kondensasi, dan hujan.",
        },
        {
          title: "Operasi Hitung Pecahan & Desimal Kelas 5 SD",
          type: "video",
          category: "Pelajaran",
          grade: "Kelas 5",
          subject: "Matematika",
          url: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
          thumbnailUrl: "/images/hero-learning.svg",
          description:
            "Cara mudah menyamakan penyebut dan menyelesaikan soal cerita pecahan.",
        },
        {
          title: "Kumpulan Buku Teks Kurikulum Merdeka SD (SIBI Kemendikbud)",
          type: "buku",
          category: "Pelajaran",
          grade: "Semua Kelas",
          subject: "Kurikulum Merdeka",
          url: "https://buku.kemdikbud.go.id/katalog/buku-kurikulum-merdeka",
          thumbnailUrl: "/images/hero-learning.svg",
          description:
            "Akses gratis buku pelajaran resmi Kemendikbudristek untuk Kelas 1 sampai 6 SD.",
        },
        {
          title: "Buku Bacaan Literasi Anak — Gerakan Literasi Sekolah",
          type: "buku",
          category: "Literasi",
          grade: "Semua Kelas",
          subject: "Literasi",
          url: "https://buku.kemdikbud.go.id/katalog/buku-nonteks",
          thumbnailUrl: "/images/news-literasi.svg",
          description:
            "Koleksi buku cerita bergambar, dongeng Nusantara, dan bacaan anak SD.",
        },
        {
          title: "Panduan Tata Tertib & Pembiasaan Karakter Siswa SD",
          type: "buku",
          category: "Literasi",
          grade: "Semua Kelas",
          subject: "PPKn",
          url: "/docs/tata-tertib-sdn-sungapan.pdf",
          thumbnailUrl: "/images/news-pramuka.svg",
          description:
            "Buku saku pedoman pembiasaan disiplin, sopan santun, dan literasi harian.",
        },
      ],
    });
  }

  console.log("Database seed completed successfully.");
}

main()
  .catch((err) => {
    console.error("Seed error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
