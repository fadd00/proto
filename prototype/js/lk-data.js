/* ==========================================================================
   Westbridge University (WU) — Kepala Lembaga Kerjasama Dataset (LK01–LK06)
   Aligned 100% with Figma Surface Page 84:2934 (exports/surface/23–36)
   ========================================================================== */

window.WU_LK_DATA = (function () {
  const PERIODES = ['2026/2027', '2025/2026', '2024/2025'];

  /* ------------------------------------------------------------------------
     LK01 — 20 Program Studi (Total = 142 Published, 18 Aktif, 2 Belum Aktif)
     Page 1 matches 23_LK01.1_Keaktifan_Prodi.png verbatim (rows 1-4 + 19-20 highlighted)
     ------------------------------------------------------------------------ */
  const PRODI_LIST = [
    {
      id: 'ti',
      rank: 1,
      nama: 'S1 Teknik Informatika',
      fakultas: 'Fakultas Teknologi Informasi',
      kegiatanCount: 18,
      status: 'Aktif',
      activities: [
        { id: 'lk-keg-00', nama: 'Summer Course on AI 2026', partner: 'Nanyang Technological University', jenis: 'Short Course / Summer Program', tanggal: '10/07/2026' },
        { id: 'lk-keg-02', nama: 'Joint Research Cloud Native', partner: 'Kyoto University', jenis: 'Joint Research', tanggal: '14/05/2026' },
        { id: 'lk-keg-15', nama: 'Guest Lecture: Cybersecurity', partner: 'Technical University of Munich', jenis: 'Guest Lecture', tanggal: '02/04/2026' },
        { id: 'lk-keg-35', nama: 'Outbound Student Exchange', partner: 'Universiti Malaya', jenis: 'Student Exchange', tanggal: '15/02/2026' },
        { id: 'lk-keg-54', nama: 'Joint Publication: Edge AI', partner: 'Seoul National University', jenis: 'Joint Publication', tanggal: '20/01/2026' },
        { id: 'lk-keg-02', nama: 'AI-Driven Medical Imaging Diagnostics', partner: 'Kyoto University', jenis: 'Joint Research', tanggal: '21/03/2026' },
        { id: 'lk-keg-16', nama: 'Guest Lecture: Distributed Cloud Systems', partner: 'Nanyang Technological University', jenis: 'Guest Lecture', tanggal: '12/03/2026' },
        { id: 'lk-keg-36', nama: 'Inbound Student Mobility: Data Engineering', partner: 'University of Tokyo', jenis: 'Student Exchange', tanggal: '18/02/2026' },
        { id: 'lk-keg-26', nama: 'International Seminar on AI Ethics', partner: 'ETH Zurich', jenis: 'International Seminar/Conference', tanggal: '28/01/2026' },
        { id: 'lk-keg-43', nama: 'Visiting Lecturer: Quantum Algorithms', partner: 'Technical University of Munich', jenis: 'Lecturer Exchange', tanggal: '11/12/2025' },
        { id: 'lk-keg-55', nama: 'Joint Publication: Federated Privacy', partner: 'KAIST', jenis: 'Joint Publication', tanggal: '04/12/2025' },
        { id: 'lk-keg-06', nama: 'Joint Research: Autonomous Drones', partner: 'Nanyang Technological University', jenis: 'Joint Research', tanggal: '19/11/2025' },
        { id: 'lk-keg-49', nama: 'Short Course: DevOps & SRE Bootcamp', partner: 'Universiti Malaya', jenis: 'Short Course / Summer Program', tanggal: '24/10/2025' },
        { id: 'lk-keg-17', nama: 'Guest Lecture: Human-Centered AI', partner: 'University of Melbourne', jenis: 'Guest Lecture', tanggal: '09/10/2025' },
        { id: 'lk-keg-58', nama: 'Community Service: Digital Literacy Desa', partner: 'Universiti Malaya', jenis: 'Community Service', tanggal: '22/09/2025' },
        { id: 'lk-keg-37', nama: 'Student Exchange: Software Architecture', partner: 'Seoul National University', jenis: 'Student Exchange', tanggal: '05/09/2025' },
        { id: 'lk-keg-27', nama: 'ASEAN Computing Research Colloquium', partner: 'Chulalongkorn University', jenis: 'International Seminar/Conference', tanggal: '28/08/2025' },
        { id: 'lk-keg-07', nama: 'Joint Research: Low-Power IoT Networks', partner: 'Tohoku University', jenis: 'Joint Research', tanggal: '14/08/2025' },
      ],
    },
    {
      id: 'si',
      rank: 2,
      nama: 'S1 Sistem Informasi',
      fakultas: 'Fakultas Teknologi Informasi',
      kegiatanCount: 15,
      status: 'Aktif',
      activities: [
        { id: 'lk-keg-01', nama: 'Joint Research on Smart Campus IoT', partner: 'Nanyang Technological University', jenis: 'Joint Research', tanggal: '14/02/2026' },
        { id: 'lk-keg-18', nama: 'Guest Lecture: Enterprise Architecture', partner: 'Universiti Sains Malaysia', jenis: 'Guest Lecture', tanggal: '19/03/2026' },
        { id: 'lk-keg-28', nama: 'International Seminar on GovTech', partner: 'National University of Singapore', jenis: 'International Seminar/Conference', tanggal: '04/05/2026' },
        { id: 'lk-keg-38', nama: 'Student Exchange: Business Analytics', partner: 'Universiti Malaya', jenis: 'Student Exchange', tanggal: '22/01/2026' },
        { id: 'lk-keg-50', nama: 'Short Course: Digital Transformation', partner: 'Kyoto University', jenis: 'Short Course / Summer Program', tanggal: '11/11/2025' },
      ],
    },
    {
      id: 'manajemen',
      rank: 3,
      nama: 'S1 Manajemen',
      fakultas: 'Fakultas Ekonomi & Bisnis',
      kegiatanCount: 14,
      status: 'Aktif',
      activities: [
        { id: 'lk-keg-29', nama: 'International Seminar on Sustainable Business', partner: 'University of Melbourne', jenis: 'International Seminar/Conference', tanggal: '22/11/2025' },
        { id: 'lk-keg-19', nama: 'Guest Lecture: Global Supply Chain', partner: 'Universiti Sains Malaysia', jenis: 'Guest Lecture', tanggal: '08/03/2026' },
        { id: 'lk-keg-59', nama: 'Community Service: ASEAN Micro-Enterprise', partner: 'Chulalongkorn University', jenis: 'Community Service', tanggal: '15/01/2026' },
      ],
    },
    {
      id: 'arsitektur',
      rank: 4,
      nama: 'S1 Arsitektur',
      fakultas: 'Fakultas Teknik',
      kegiatanCount: 12,
      status: 'Aktif',
      activities: [
        { id: 'lk-keg-03', nama: 'Sustainable Urban Drainage Modeling', partner: 'Technical University of Munich', jenis: 'Joint Research', tanggal: '09/04/2026' },
        { id: 'lk-keg-20', nama: 'Guest Lecture: Modern Urban Architecture', partner: 'Kyoto University', jenis: 'Guest Lecture', tanggal: '08/10/2025' },
        { id: 'lk-keg-39', nama: 'Student Exchange: Heritage Studio', partner: 'University of Tokyo', jenis: 'Student Exchange', tanggal: '17/02/2026' },
      ],
    },
    {
      id: 'tmesin',
      rank: 19,
      nama: 'S1 Teknik Mesin',
      fakultas: 'Fakultas Teknik',
      kegiatanCount: 0,
      status: 'Belum Aktif',
      activities: [],
    },
    {
      id: 'fisika',
      rank: 20,
      nama: 'S1 Fisika',
      fakultas: 'Fakultas Sains & Matematika',
      kegiatanCount: 0,
      status: 'Belum Aktif',
      activities: [],
    },
    // Pages 2–4 (Ranks 5–18, sums to 142 total!)
    { id: 'te', rank: 5, nama: 'S1 Teknik Elektro', fakultas: 'Fakultas Teknik', kegiatanCount: 11, status: 'Aktif', activities: [{ id: 'lk-keg-21', nama: 'Guest Lecture: Autonomous Robotics', partner: 'Nanyang Technological University', jenis: 'Guest Lecture', tanggal: '18/11/2025' }] },
    { id: 'kedokteran', rank: 6, nama: 'S1 Kedokteran', fakultas: 'Fakultas Kedokteran & Kesehatan', kegiatanCount: 10, status: 'Aktif', activities: [{ id: 'lk-keg-05', nama: 'Tropical Infectious Disease Genomics', partner: 'Universiti Malaya', jenis: 'Joint Research', tanggal: '02/06/2026' }] },
    { id: 'ilkom', rank: 7, nama: 'S1 Ilmu Komunikasi', fakultas: 'Fakultas Ilmu Sosial & Politik', kegiatanCount: 9, status: 'Aktif', activities: [{ id: 'lk-keg-04', nama: 'Cross-Cultural Digital Media Literacy', partner: 'Seoul National University', jenis: 'Joint Research', tanggal: '18/05/2026' }] },
    { id: 'tsipil', rank: 8, nama: 'S1 Teknik Sipil', fakultas: 'Fakultas Teknik', kegiatanCount: 8, status: 'Aktif', activities: [{ id: 'lk-keg-08', nama: 'Joint Research: Resilient Infrastructure', partner: 'Tohoku University', jenis: 'Joint Research', tanggal: '27/02/2026' }] },
    { id: 'tindustri', rank: 9, nama: 'S1 Teknik Industri', fakultas: 'Fakultas Teknik', kegiatanCount: 8, status: 'Aktif', activities: [{ id: 'lk-keg-40', nama: 'Outbound Student Exchange Semester Genap', partner: 'Nanyang Technological University', jenis: 'Student Exchange', tanggal: '05/09/2025' }] },
    { id: 'akuntansi', rank: 10, nama: 'S1 Akuntansi', fakultas: 'Fakultas Ekonomi & Bisnis', kegiatanCount: 7, status: 'Aktif', activities: [{ id: 'lk-keg-30', nama: 'International Seminar on ESG Reporting', partner: 'Monash University', jenis: 'International Seminar/Conference', tanggal: '12/03/2026' }] },
    { id: 'hukum', rank: 11, nama: 'S1 Ilmu Hukum', fakultas: 'Fakultas Hukum', kegiatanCount: 6, status: 'Aktif', activities: [{ id: 'lk-keg-31', nama: 'International Seminar on Digital Law', partner: 'Leiden University', jenis: 'International Seminar/Conference', tanggal: '15/11/2025' }] },
    { id: 'pbi', rank: 12, nama: 'S1 Pendidikan Bahasa Inggris', fakultas: 'Fakultas Pendidikan Bahasa', kegiatanCount: 6, status: 'Aktif', activities: [{ id: 'lk-keg-44', nama: 'Inbound Lecturer Exchange: TESOL', partner: 'University of Auckland', jenis: 'Lecturer Exchange', tanggal: '03/04/2026' }] },
    { id: 'tling', rank: 13, nama: 'S1 Teknik Lingkungan', fakultas: 'Fakultas Teknik', kegiatanCount: 5, status: 'Aktif', activities: [{ id: 'lk-keg-60', nama: 'Community Service: Clean Water Sensors', partner: 'Universiti Malaya', jenis: 'Community Service', tanggal: '12/06/2026' }] },
    { id: 'hi', rank: 14, nama: 'S1 Hubungan Internasional', fakultas: 'Fakultas Ilmu Sosial & Politik', kegiatanCount: 4, status: 'Aktif', activities: [{ id: 'lk-keg-22', nama: 'Guest Lecture: Indo-Pacific Diplomacy', partner: 'Australian National University', jenis: 'Guest Lecture', tanggal: '14/01/2026' }] },
    { id: 'farmasi', rank: 15, nama: 'S1 Farmasi', fakultas: 'Fakultas Kedokteran & Kesehatan', kegiatanCount: 3, status: 'Aktif', activities: [{ id: 'lk-keg-09', nama: 'Joint Research: Herbal Pharmacology', partner: 'Osaka University', jenis: 'Joint Research', tanggal: '20/02/2026' }] },
    { id: 'agrotek', rank: 16, nama: 'S1 Agroteknologi', fakultas: 'Fakultas Pertanian', kegiatanCount: 2, status: 'Aktif', activities: [{ id: 'lk-keg-10', nama: 'Joint Research: Climate-Smart Crops', partner: 'Universiti Putra Malaysia', jenis: 'Joint Research', tanggal: '09/01/2026' }] },
    { id: 'psikologi', rank: 17, nama: 'S1 Psikologi', fakultas: 'Fakultas Psikologi', kegiatanCount: 2, status: 'Aktif', activities: [{ id: 'lk-keg-23', nama: 'Guest Lecture: Cross-Cultural Wellbeing', partner: 'Monash University', jenis: 'Guest Lecture', tanggal: '16/04/2026' }] },
    { id: 'dkv', rank: 18, nama: 'S1 Desain Komunikasi Visual', fakultas: 'Fakultas Seni & Desain', kegiatanCount: 2, status: 'Aktif', activities: [{ id: 'lk-keg-51', nama: 'Short Course: Inclusive Design Systems', partner: 'Eindhoven University of Technology', jenis: 'Short Course / Summer Program', tanggal: '11/03/2026' }] },
  ];

  /* ------------------------------------------------------------------------
     LK02 — 24 Partner (18 Aktif, 6 Tidak Aktif)
     Page 1 matches 25_LK02.1_Aktivitas_Partner.png verbatim!
     ------------------------------------------------------------------------ */
  const PARTNERS = [
    {
      id: 'ntu',
      nama: 'Nanyang Technological University',
      negara: 'Singapura',
      kontak: 'international@ntu.edu.sg',
      kegiatanCount: 8,
      statusAktif: 'Aktif',
      mouLabel: 'MoU Aktif (3)',
      mouCategory: 'Aktif',
      mouActiveCount: 3,
      prodiCount: 4,
      riwayat: [
        { nama: 'Summer Course on AI 2026', prodi: 'Teknik Informatika', jenis: 'Short Course / Summer Program', tanggal: '10/07/2026' },
        { nama: 'Joint Research Smart IoT', prodi: 'Sistem Informasi', jenis: 'Joint Research', tanggal: '14/02/2026' },
        { nama: 'Outbound Student Exchange', prodi: 'Teknik Industri', jenis: 'Student Exchange', tanggal: '05/09/2025' },
        { nama: 'Guest Lecture: Robotics', prodi: 'Teknik Elektro', jenis: 'Guest Lecture', tanggal: '18/11/2024' },
      ],
    },
    {
      id: 'um',
      nama: 'Universiti Malaya',
      negara: 'Malaysia',
      kontak: 'isc@um.edu.my',
      kegiatanCount: 5,
      statusAktif: 'Aktif',
      mouLabel: 'MoU Aktif (2)',
      mouCategory: 'Aktif',
      mouActiveCount: 2,
      prodiCount: 4,
      riwayat: [
        { nama: 'Tropical Infectious Disease Genomics', prodi: 'Kedokteran', jenis: 'Joint Research', tanggal: '02/06/2026' },
        { nama: 'Community Service: Clean Water Sensors', prodi: 'Teknik Lingkungan', jenis: 'Community Service', tanggal: '12/06/2026' },
        { nama: 'Outbound Student Exchange', prodi: 'Teknik Informatika', jenis: 'Student Exchange', tanggal: '15/02/2026' },
      ],
    },
    {
      id: 'kyoto',
      nama: 'Kyoto University',
      negara: 'Jepang',
      kontak: 'intl-affairs@kyoto-u.ac.jp',
      kegiatanCount: 4,
      statusAktif: 'Aktif',
      mouLabel: 'MoU Berakhir',
      mouCategory: 'Berakhir',
      mouActiveCount: 0,
      prodiCount: 3,
      riwayat: [
        { nama: 'Joint Research Cloud Native', prodi: 'Teknik Informatika', jenis: 'Joint Research', tanggal: '14/05/2026' },
        { nama: 'AI-Driven Medical Imaging Diagnostics', prodi: 'Teknik Informatika', jenis: 'Joint Research', tanggal: '21/03/2026' },
        { nama: 'Guest Lecture: Modern Urban Architecture', prodi: 'Arsitektur', jenis: 'Guest Lecture', tanggal: '08/10/2025' },
      ],
    },
    {
      id: 'tum',
      nama: 'Technical University of Munich',
      negara: 'Jerman',
      kontak: 'international@tum.de',
      kegiatanCount: 3,
      statusAktif: 'Aktif',
      mouLabel: 'MoU Aktif (1)',
      mouCategory: 'Aktif',
      mouActiveCount: 1,
      prodiCount: 3,
      riwayat: [
        { nama: 'Sustainable Urban Drainage Modeling', prodi: 'Arsitektur', jenis: 'Joint Research', tanggal: '09/04/2026' },
        { nama: 'Guest Lecture: Cybersecurity', prodi: 'Teknik Informatika', jenis: 'Guest Lecture', tanggal: '02/04/2026' },
        { nama: 'Visiting Lecturer: Quantum Algorithms', prodi: 'Teknik Informatika', jenis: 'Lecturer Exchange', tanggal: '11/12/2025' },
      ],
    },
    {
      id: 'delft',
      nama: 'Delft University of Technology',
      negara: 'Belanda',
      kontak: 'internationaloffice@tudelft.nl',
      kegiatanCount: 0,
      statusAktif: 'Tidak Aktif',
      mouLabel: 'Belum Ada MoU',
      mouCategory: 'Belum Ada MoU',
      mouActiveCount: 0,
      prodiCount: 0,
      riwayat: [],
    },
    // Pages 2–5 (19 more partners = 24 total; 14 Aktif + 5 Tidak Aktif)
    { id: 'utokyo', nama: 'University of Tokyo', negara: 'Jepang', kontak: 'intl.adm@gs.mail.u-tokyo.ac.jp', kegiatanCount: 4, statusAktif: 'Aktif', mouLabel: 'MoU Aktif (1)', mouCategory: 'Aktif', mouActiveCount: 1, prodiCount: 2, riwayat: [{ nama: 'Student Exchange: Heritage Studio', prodi: 'Arsitektur', jenis: 'Student Exchange', tanggal: '17/02/2026' }] },
    { id: 'tohoku', nama: 'Tohoku University', negara: 'Jepang', kontak: 'kokusai-k@grp.tohoku.ac.jp', kegiatanCount: 3, statusAktif: 'Aktif', mouLabel: 'Belum Ada MoU', mouCategory: 'Belum Ada MoU', mouActiveCount: 0, prodiCount: 1, riwayat: [{ nama: 'Joint Research: Resilient Infrastructure', prodi: 'Teknik Sipil', jenis: 'Joint Research', tanggal: '27/02/2026' }] },
    { id: 'osaka', nama: 'Osaka University', negara: 'Jepang', kontak: 'international@office.osaka-u.ac.jp', kegiatanCount: 1, statusAktif: 'Aktif', mouLabel: 'MoU Aktif (1)', mouCategory: 'Aktif', mouActiveCount: 1, prodiCount: 1, riwayat: [{ nama: 'Joint Research: Herbal Pharmacology', prodi: 'Farmasi', jenis: 'Joint Research', tanggal: '20/02/2026' }] },
    { id: 'snu', nama: 'Seoul National University', negara: 'Korea Selatan', kontak: 'oia@snu.ac.kr', kegiatanCount: 3, statusAktif: 'Aktif', mouLabel: 'MoU Aktif (1)', mouCategory: 'Aktif', mouActiveCount: 1, prodiCount: 2, riwayat: [{ nama: 'Cross-Cultural Digital Media Literacy', prodi: 'Ilmu Komunikasi', jenis: 'Joint Research', tanggal: '18/05/2026' }] },
    { id: 'melbourne', nama: 'University of Melbourne', negara: 'Australia', kontak: 'global-partners@unimelb.edu.au', kegiatanCount: 3, statusAktif: 'Aktif', mouLabel: 'MoU Aktif (1)', mouCategory: 'Aktif', mouActiveCount: 1, prodiCount: 2, riwayat: [{ nama: 'International Seminar on Sustainable Business', prodi: 'Manajemen', jenis: 'International Seminar/Conference', tanggal: '22/11/2025' }] },
    { id: 'nus', nama: 'National University of Singapore', negara: 'Singapura', kontak: 'gro@nus.edu.sg', kegiatanCount: 3, statusAktif: 'Aktif', mouLabel: 'MoU Aktif (1)', mouCategory: 'Aktif', mouActiveCount: 1, prodiCount: 2, riwayat: [{ nama: 'International Seminar on GovTech', prodi: 'Sistem Informasi', jenis: 'International Seminar/Conference', tanggal: '04/05/2026' }] },
    { id: 'usm', nama: 'Universiti Sains Malaysia', negara: 'Malaysia', kontak: 'imcc@usm.my', kegiatanCount: 2, statusAktif: 'Aktif', mouLabel: 'Belum Ada MoU', mouCategory: 'Belum Ada MoU', mouActiveCount: 0, prodiCount: 2, riwayat: [{ nama: 'Guest Lecture: Enterprise Architecture', prodi: 'Sistem Informasi', jenis: 'Guest Lecture', tanggal: '19/03/2026' }] },
    { id: 'auckland', nama: 'University of Auckland', negara: 'Selandia Baru', kontak: 'int-partners@auckland.ac.nz', kegiatanCount: 2, statusAktif: 'Aktif', mouLabel: 'MoU Berakhir', mouCategory: 'Berakhir', mouActiveCount: 0, prodiCount: 1, riwayat: [{ nama: 'Inbound Lecturer Exchange: TESOL', prodi: 'Pendidikan Bahasa Inggris', jenis: 'Lecturer Exchange', tanggal: '03/04/2026' }] },
    { id: 'eth', nama: 'ETH Zurich', negara: 'Swiss', kontak: 'global@sl.ethz.ch', kegiatanCount: 2, statusAktif: 'Aktif', mouLabel: 'MoU Aktif (1)', mouCategory: 'Aktif', mouActiveCount: 1, prodiCount: 1, riwayat: [{ nama: 'International Seminar on AI Ethics', prodi: 'Teknik Informatika', jenis: 'International Seminar/Conference', tanggal: '28/01/2026' }] },
    { id: 'monash', nama: 'Monash University', negara: 'Australia', kontak: 'global.engagement@monash.edu', kegiatanCount: 2, statusAktif: 'Aktif', mouLabel: 'MoU Aktif (1)', mouCategory: 'Aktif', mouActiveCount: 1, prodiCount: 2, riwayat: [{ nama: 'International Seminar on ESG Reporting', prodi: 'Akuntansi', jenis: 'International Seminar/Conference', tanggal: '12/03/2026' }] },
    { id: 'chula', nama: 'Chulalongkorn University', negara: 'Thailand', kontak: 'int.off@chula.ac.th', kegiatanCount: 2, statusAktif: 'Aktif', mouLabel: 'MoU Aktif (1)', mouCategory: 'Aktif', mouActiveCount: 1, prodiCount: 2, riwayat: [{ nama: 'Community Service: ASEAN Micro-Enterprise', prodi: 'Manajemen', jenis: 'Community Service', tanggal: '15/01/2026' }] },
    { id: 'kaist', nama: 'KAIST', negara: 'Korea Selatan', kontak: 'irt@kaist.ac.kr', kegiatanCount: 1, statusAktif: 'Aktif', mouLabel: 'MoU Aktif (1)', mouCategory: 'Aktif', mouActiveCount: 1, prodiCount: 1, riwayat: [{ nama: 'Joint Publication: Federated Privacy', prodi: 'Teknik Informatika', jenis: 'Joint Publication', tanggal: '04/12/2025' }] },
    { id: 'eindhoven', nama: 'Eindhoven University of Technology', negara: 'Belanda', kontak: 'io@tue.nl', kegiatanCount: 1, statusAktif: 'Aktif', mouLabel: 'MoU Aktif (1)', mouCategory: 'Aktif', mouActiveCount: 1, prodiCount: 1, riwayat: [{ nama: 'Short Course: Inclusive Design Systems', prodi: 'Desain Komunikasi Visual', jenis: 'Short Course / Summer Program', tanggal: '11/03/2026' }] },
    { id: 'upm', nama: 'Universiti Putra Malaysia', negara: 'Malaysia', kontak: 'intl@upm.edu.my', kegiatanCount: 1, statusAktif: 'Aktif', mouLabel: 'MoU Aktif (1)', mouCategory: 'Aktif', mouActiveCount: 1, prodiCount: 1, riwayat: [{ nama: 'Joint Research: Climate-Smart Crops', prodi: 'Agroteknologi', jenis: 'Joint Research', tanggal: '09/01/2026' }] },
    // 5 additional Tidak Aktif partners (total 6 Tidak Aktif)
    { id: 'ubd', nama: 'Universiti Brunei Darussalam', negara: 'Brunei Darussalam', kontak: 'global@ubd.edu.bn', kegiatanCount: 0, statusAktif: 'Tidak Aktif', mouLabel: 'MoU Aktif (1)', mouCategory: 'Aktif', mouActiveCount: 1, prodiCount: 0, riwayat: [] },
    { id: 'snust', nama: 'Seoul National Univ. of Science', negara: 'Korea Selatan', kontak: 'oia@seoultech.ac.kr', kegiatanCount: 0, statusAktif: 'Tidak Aktif', mouLabel: 'MoU Aktif (1)', mouCategory: 'Aktif', mouActiveCount: 1, prodiCount: 0, riwayat: [] },
    { id: 'wur', nama: 'Wageningen University', negara: 'Belanda', kontak: 'international@wur.nl', kegiatanCount: 0, statusAktif: 'Tidak Aktif', mouLabel: 'MoU Aktif (1)', mouCategory: 'Aktif', mouActiveCount: 1, prodiCount: 0, riwayat: [] },
    { id: 'rwth', nama: 'RWTH Aachen University', negara: 'Jerman', kontak: 'international@rwth-aachen.de', kegiatanCount: 0, statusAktif: 'Tidak Aktif', mouLabel: 'MoU Aktif (1)', mouCategory: 'Aktif', mouActiveCount: 1, prodiCount: 0, riwayat: [] },
    { id: 'leiden', nama: 'Leiden University', negara: 'Belanda', kontak: 'international@leidenuniv.nl', kegiatanCount: 0, statusAktif: 'Tidak Aktif', mouLabel: 'MoU Berakhir', mouCategory: 'Berakhir', mouActiveCount: 0, prodiCount: 0, riwayat: [] },
  ];

  /* ------------------------------------------------------------------------
     LK03 — 24 MoU Aktif (12 Belum Digunakan, 6 Sering Digunakan >= 4, 6 Digunakan 1–3)
     Order tuned so each tab's Page 1 matches 27/28/29 verbatim!
     ------------------------------------------------------------------------ */
  const LK_MOUS = [
    // Frequently used (>= 4) — #1, #2, #3 match 29_LK03.1c & 28_LK03.1b
    { no: 'MoU/WU-NTU/2022/XI/004', judul: 'MoU Payung Riset & Pertukaran', partner: 'Nanyang Technological Univ.', negara: 'Singapura', tglMulai: '15/11/2022', tglBerakhir: '14/11/2027', status: 'Aktif', kegiatanCount: 8, ruangLingkup: 'Riset, Pertukaran Mahasiswa & Dosen', riwayat: [{ nama: 'Summer Course on AI 2026', prodi: 'Teknik Informatika', jenis: 'Short Course / Summer Program', tanggal: '10/07/2026' }, { nama: 'Joint Research Smart IoT', prodi: 'Sistem Informasi', jenis: 'Joint Research', tanggal: '14/02/2026' }] },
    { no: 'MoU/WU-UM/2023/II/009', judul: 'MoU Mobilitas Mahasiswa ASEAN', partner: 'Universiti Malaya', negara: 'Malaysia', tglMulai: '01/02/2023', tglBerakhir: '31/01/2028', status: 'Aktif', kegiatanCount: 5, ruangLingkup: 'Pertukaran Mahasiswa & Riset Kesehatan', riwayat: [{ nama: 'Tropical Infectious Disease Genomics', prodi: 'Kedokteran', jenis: 'Joint Research', tanggal: '02/06/2026' }] },
    // Dormant #1 (placed 3rd in Semua MoU matching 28_LK03.1b row 3, and 1st in Belum Digunakan matching 27_LK03.1a row 1!)
    { no: 'MoU/WU-UBD/2024/I/012', judul: 'MoU Payung Riset & Pertukaran', partner: 'Universiti Brunei Darussalam', negara: 'Brunei Darussalam', tglMulai: '10/01/2024', tglBerakhir: '09/01/2029', status: 'Aktif', kegiatanCount: 0, ruangLingkup: 'Riset & Pertukaran Mahasiswa', riwayat: [] },
    // Frequently used #2 (for Sering Digunakan tab: NTU=8, TUM=6, UM=5)
    { no: 'MoU/WU-TUM/2023/IV/011', judul: 'MoU Joint Degree Teknik & AI', partner: 'Technische Univ. München', negara: 'Jerman', tglMulai: '10/04/2023', tglBerakhir: '09/04/2028', status: 'Aktif', kegiatanCount: 6, ruangLingkup: 'Teknik, Rekayasa & Kecerdasan Buatan', riwayat: [{ nama: 'Sustainable Urban Drainage Modeling', prodi: 'Arsitektur', jenis: 'Joint Research', tanggal: '09/04/2026' }] },
    // Dormant #2 & #3 (matching 27_LK03.1a rows 2 & 3!)
    { no: 'MoU/WU-SNUST/2023/III/008', judul: 'MoU Kerja Sama Sains & Teknik', partner: 'Seoul National Univ. of Science', negara: 'Korea Selatan', tglMulai: '15/03/2023', tglBerakhir: '14/03/2028', status: 'Aktif', kegiatanCount: 0, ruangLingkup: 'Sains Terapan & Rekayasa', riwayat: [] },
    { no: 'MoU/WU-WUR/2024/VIII/021', judul: 'MoU Riset Agroteknologi & Pangan', partner: 'Wageningen University', negara: 'Belanda', tglMulai: '01/08/2024', tglBerakhir: '31/07/2029', status: 'Aktif', kegiatanCount: 0, ruangLingkup: 'Agroteknologi & Ketahanan Pangan', riwayat: [] },
    // More Frequently used (3 more -> total 6 Sering Digunakan)
    { no: 'MoU/WU-UTOKYO/2023/V/014', judul: 'MoU Riset Kota Tangguh & Arsitektur', partner: 'University of Tokyo', negara: 'Jepang', tglMulai: '05/05/2023', tglBerakhir: '04/05/2028', status: 'Aktif', kegiatanCount: 4, ruangLingkup: 'Arsitektur & Teknik Sipil', riwayat: [{ nama: 'Student Exchange: Heritage Studio', prodi: 'Arsitektur', jenis: 'Student Exchange', tanggal: '17/02/2026' }] },
    { no: 'MoU/WU-NUS/2022/IX/003', judul: 'MoU Transformasi Digital & GovTech', partner: 'National University of Singapore', negara: 'Singapura', tglMulai: '20/09/2022', tglBerakhir: '19/09/2027', status: 'Aktif', kegiatanCount: 4, ruangLingkup: 'Sistem Informasi & Kebijakan Digital', riwayat: [] },
    { no: 'MoU/WU-UMELB/2023/VI/015', judul: 'MoU Ekonomi Berkelanjutan & Sosial', partner: 'University of Melbourne', negara: 'Australia', tglMulai: '18/06/2023', tglBerakhir: '17/06/2028', status: 'Aktif', kegiatanCount: 4, ruangLingkup: 'Manajemen, Bisnis & Humaniora', riwayat: [] },
    // Moderately used (1–3 kegiatan, 6 MoUs)
    { no: 'MoU/WU-SNU/2023/VII/016', judul: 'MoU Media Digital & Riset AI', partner: 'Seoul National University', negara: 'Korea Selatan', tglMulai: '10/07/2023', tglBerakhir: '09/07/2028', status: 'Aktif', kegiatanCount: 3, ruangLingkup: 'Teknologi Informasi & Komunikasi', riwayat: [] },
    { no: 'MoU/WU-MONASH/2023/VIII/017', judul: 'MoU Kesehatan Masyarakat & Bisnis', partner: 'Monash University', negara: 'Australia', tglMulai: '14/08/2023', tglBerakhir: '13/08/2028', status: 'Aktif', kegiatanCount: 2, ruangLingkup: 'Kesehatan, Psikologi & Akuntansi', riwayat: [] },
    { no: 'MoU/WU-ETH/2023/IX/018', judul: 'MoU Publikasi Ilmiah & Etika AI', partner: 'ETH Zurich', negara: 'Swiss', tglMulai: '01/09/2023', tglBerakhir: '31/08/2028', status: 'Aktif', kegiatanCount: 2, ruangLingkup: 'Publikasi Bersama & Kuliah Tamu', riwayat: [] },
    { no: 'MoU/WU-CHULA/2023/X/019', judul: 'MoU Pengabdian Masyarakat ASEAN', partner: 'Chulalongkorn University', negara: 'Thailand', tglMulai: '12/10/2023', tglBerakhir: '11/10/2028', status: 'Aktif', kegiatanCount: 2, ruangLingkup: 'Community Service & Manajemen', riwayat: [] },
    { no: 'MoU/WU-OSAKA/2024/II/022', judul: 'MoU Riset Farmakologi & Sains', partner: 'Osaka University', negara: 'Jepang', tglMulai: '05/02/2024', tglBerakhir: '04/02/2029', status: 'Aktif', kegiatanCount: 1, ruangLingkup: 'Farmasi & Biomedis', riwayat: [] },
    { no: 'MoU/WU-UPM/2024/III/023', judul: 'MoU Pertanian Cerdas Tropis', partner: 'Universiti Putra Malaysia', negara: 'Malaysia', tglMulai: '18/03/2024', tglBerakhir: '17/03/2029', status: 'Aktif', kegiatanCount: 1, ruangLingkup: 'Agroteknologi & IoT Pertanian', riwayat: [] },
    // 9 more Dormant MoUs (total 12 Belum Digunakan)
    { no: 'MoU/WU-RWTH/2024/IV/024', judul: 'MoU Rekayasa Manufaktur Cerdas', partner: 'RWTH Aachen University', negara: 'Jerman', tglMulai: '02/04/2024', tglBerakhir: '01/04/2029', status: 'Aktif', kegiatanCount: 0, ruangLingkup: 'Teknik Mesin & Industri 4.0', riwayat: [] },
    { no: 'MoU/WU-KAIST/2024/V/025', judul: 'MoU Robotika & Sistem Otonom', partner: 'KAIST', negara: 'Korea Selatan', tglMulai: '10/05/2024', tglBerakhir: '09/05/2029', status: 'Aktif', kegiatanCount: 0, ruangLingkup: 'Robotika & Visi Komputer', riwayat: [] },
    { no: 'MoU/WU-UNSW/2024/VI/026', judul: 'MoU Energi Terbarukan & Fotovoltaik', partner: 'UNSW Sydney', negara: 'Australia', tglMulai: '14/06/2024', tglBerakhir: '13/06/2029', status: 'Aktif', kegiatanCount: 0, ruangLingkup: 'Energi Surya & Teknik Elektro', riwayat: [] },
    { no: 'MoU/WU-EPFL/2024/VII/027', judul: 'MoU Keamanan Siber & Kriptografi', partner: 'EPFL Lausanne', negara: 'Swiss', tglMulai: '01/07/2024', tglBerakhir: '30/06/2029', status: 'Aktif', kegiatanCount: 0, ruangLingkup: 'Keamanan Informasi & Riset', riwayat: [] },
    { no: 'MoU/WU-UTM/2024/IX/028', judul: 'MoU Sistem Tertanam & Mekatronika', partner: 'Universiti Teknologi Malaysia', negara: 'Malaysia', tglMulai: '09/09/2024', tglBerakhir: '08/09/2029', status: 'Aktif', kegiatanCount: 0, ruangLingkup: 'Teknik Elektro & Pertukaran Lab', riwayat: [] },
    { no: 'MoU/WU-YONSEI/2024/X/029', judul: 'MoU Kewirausahaan Global & Bisnis', partner: 'Yonsei University', negara: 'Korea Selatan', tglMulai: '15/10/2024', tglBerakhir: '14/10/2029', status: 'Aktif', kegiatanCount: 0, ruangLingkup: 'Manajemen & Program Musim Panas', riwayat: [] },
    { no: 'MoU/WU-MANC/2024/XI/030', judul: 'MoU Material Berkelanjutan', partner: 'University of Manchester', negara: 'Inggris', tglMulai: '01/11/2024', tglBerakhir: '31/10/2029', status: 'Aktif', kegiatanCount: 0, ruangLingkup: 'Teknik Mesin & Sains Material', riwayat: [] },
    { no: 'MoU/WU-TUE/2024/XII/031', judul: 'MoU Desain Inklusif & Mobilitas', partner: 'Eindhoven Univ. of Technology', negara: 'Belanda', tglMulai: '10/12/2024', tglBerakhir: '09/12/2029', status: 'Aktif', kegiatanCount: 0, ruangLingkup: 'Desain Industri & Arsitektur', riwayat: [] },
    { no: 'MoU/WU-ANU/2025/I/032', judul: 'MoU Kajian Diplomasi Asia Pasifik', partner: 'Australian National University', negara: 'Australia', tglMulai: '20/01/2025', tglBerakhir: '19/01/2030', status: 'Aktif', kegiatanCount: 0, ruangLingkup: 'Hubungan Internasional & Hukum', riwayat: [] },
  ];

  /* ------------------------------------------------------------------------
     LK04 — 60 Kegiatan Published across exact 8 SRS categories (14/11/9/8/6/5/4/3)
     ------------------------------------------------------------------------ */
  const CATEGORY_ORDER = [
    { jenis: 'Joint Research', count: 14 },
    { jenis: 'Guest Lecture', count: 11 },
    { jenis: 'International Seminar/Conference', count: 9 },
    { jenis: 'Student Exchange', count: 8 },
    { jenis: 'Lecturer Exchange', count: 6 },
    { jenis: 'Short Course / Summer Program', count: 5 },
    { jenis: 'Joint Publication', count: 4 },
    { jenis: 'Community Service', count: 3 },
  ];

  // Exact featured activities matching 31_LK04.1 & 32_LK04.2
  const LK_ACTIVITIES = [
    // 14 Joint Research (First 5 match 31_LK04.1 table verbatim!)
    { id: 'lk-keg-01', nama: 'Joint Research on Smart Campus IoT', partner: 'Nanyang Technological University', prodi: 'Sistem Informasi', negara: 'Singapura', jenis: 'Joint Research', tanggal: '14/02/2026', periode: '2026/2027', peserta: 18, bidang: ['Teknologi Informasi', 'Teknik'], deskripsi: 'Penelitian kolaboratif pengembangan jaringan sensor IoT hemat energi untuk pemantauan ruang kuliah dan konsumsi listrik gedung kampus secara real-time bersama laboratorium Smart Campus NTU.', hasil: 'Tersusunnya 1 prototipe dashboard analitik energi kampus, 2 manuskrip jurnal Q1, dan pertukaran dataset lintas kampus.' },
    { id: 'lk-keg-02', nama: 'AI-Driven Medical Imaging Diagnostics', partner: 'Kyoto University', prodi: 'Teknik Informatika', negara: 'Jepang', jenis: 'Joint Research', tanggal: '21/03/2026', periode: '2026/2027', peserta: 14, bidang: ['Teknologi Informasi', 'Kesehatan'], deskripsi: 'Kolaborasi riset pemodelan deep learning untuk deteksi dini anomali citra medis bersama kelompok riset informatika medis Kyoto University.', hasil: 'Model evaluasi akurasi tinggi pada 3 dataset klinis serta 1 artikel prosiding internasional terindeks Scopus.' },
    { id: 'lk-keg-03', nama: 'Sustainable Urban Drainage Modeling', partner: 'Technical University of Munich', prodi: 'Arsitektur', negara: 'Jerman', jenis: 'Joint Research', tanggal: '09/04/2026', periode: '2026/2027', peserta: 16, bidang: ['Teknik', 'Seni dan Desain'], deskripsi: 'Riset bersama simulasi sistem drainase perkotaan adaptif iklim untuk menurunkan risiko genangan pada kawasan padat penduduk.', hasil: 'Peta simulasi hidrologi perkotaan dan rekomendasi desain infrastruktur hijau bagi pemda.' },
    { id: 'lk-keg-04', nama: 'Cross-Cultural Digital Media Literacy', partner: 'Seoul National University', prodi: 'Ilmu Komunikasi', negara: 'Korea Selatan', jenis: 'Joint Research', tanggal: '18/05/2026', periode: '2026/2027', peserta: 22, bidang: ['Sosial dan Humaniora'], deskripsi: 'Studi komparatif literasi media digital generasi muda Indonesia dan Korea Selatan bersama Departemen Komunikasi SNU.', hasil: 'Laporan survei 800 responden lintas negara dan modul edukasi anti-disinformasi.' },
    { id: 'lk-keg-05', nama: 'Tropical Infectious Disease Genomics', partner: 'Universiti Malaya', prodi: 'Kedokteran', negara: 'Malaysia', jenis: 'Joint Research', tanggal: '02/06/2026', periode: '2026/2027', peserta: 12, bidang: ['Kesehatan', 'Sains'], deskripsi: 'Analisis genomik patogen penyakit tropis Asia Tenggara guna mempercepat pengembangan kit deteksi klinis.', hasil: 'Identifikasi 4 penanda genetik utama dan kolaborasi lanjutan laboratorium biomolekuler.' },
    { id: 'lk-keg-06', nama: 'Autonomous Drone Perception for Mapping', partner: 'Nanyang Technological University', prodi: 'Teknik Informatika', negara: 'Singapura', jenis: 'Joint Research', tanggal: '19/11/2025', periode: '2026/2027', peserta: 11, bidang: ['Teknologi Informasi', 'Teknik'], deskripsi: 'Pengembangan algoritma persepsi visual wahana nirawak untuk pemetaan kontur wilayah.', hasil: 'Repositori dataset terbuka dan 1 makalah konferensi IEEE.' },
    { id: 'lk-keg-07', nama: 'Low-Power IoT Networks for Rural Grids', partner: 'Tohoku University', prodi: 'Teknik Informatika', negara: 'Jepang', jenis: 'Joint Research', tanggal: '14/08/2025', periode: '2026/2027', peserta: 10, bidang: ['Teknologi Informasi', 'Teknik'], deskripsi: 'Riset protokol komunikasi hemat daya untuk telemetri energi pedesaan.', hasil: 'Purwarupa node LoRaWAN dengan efisiensi daya 32% lebih baik.' },
    { id: 'lk-keg-08', nama: 'Seismic Resilient Bridge Infrastructure', partner: 'Tohoku University', prodi: 'Teknik Sipil', negara: 'Jepang', jenis: 'Joint Research', tanggal: '27/02/2026', periode: '2026/2027', peserta: 15, bidang: ['Teknik'], deskripsi: 'Pengujian model peredam getaran gempa pada struktur jembatan bentang panjang.', hasil: 'Laporan uji struktur dan 1 draf publikasi jurnal Q2.' },
    { id: 'lk-keg-09', nama: 'Herbal Pharmacology Bioactive Screening', partner: 'Osaka University', prodi: 'Farmasi', negara: 'Jepang', jenis: 'Joint Research', tanggal: '20/02/2026', periode: '2026/2027', peserta: 9, bidang: ['Kesehatan', 'Sains'], deskripsi: 'Skrining senyawa bioaktif tanaman obat tropis menggunakan spektrometri massa.', hasil: 'Profil 6 ekstrak kandidat unggulan untuk uji pra-klinis.' },
    { id: 'lk-keg-10', nama: 'Climate-Smart Tropical Crop Sensing', partner: 'Universiti Putra Malaysia', prodi: 'Agroteknologi', negara: 'Malaysia', jenis: 'Joint Research', tanggal: '09/01/2026', periode: '2026/2027', peserta: 13, bidang: ['Sains', 'Teknologi Informasi'], deskripsi: 'Pemantauan kelembaban tanah dan stres tanaman padi berbasis sensor optik.', hasil: 'Model prediksi irigasi adaptif dan uji coba di 2 lahan percobaan.' },
    { id: 'lk-keg-11', nama: 'Smart Microgrid Load Balancing', partner: 'Technical University of Munich', prodi: 'Teknik Elektro', negara: 'Jerman', jenis: 'Joint Research', tanggal: '15/01/2026', periode: '2026/2027', peserta: 14, bidang: ['Teknik'], deskripsi: 'Optimasi keseimbangan beban jaringan tenaga surya skala kampus.', hasil: 'Algoritma penjadwalan beban puncak dengan penurunan rugi daya 18%.' },
    { id: 'lk-keg-12', nama: 'Green Supply Chain Carbon Accounting', partner: 'University of Melbourne', prodi: 'Manajemen', negara: 'Australia', jenis: 'Joint Research', tanggal: '28/02/2026', periode: '2026/2027', peserta: 12, bidang: ['Bisnis dan Manajemen'], deskripsi: 'Kerangka akuntansi emisi karbon pada rantai pasok manufaktur ASEAN–Australia.', hasil: 'Instrumen audit karbon UMKM ekspor dan 1 working paper bersama.' },
    { id: 'lk-keg-13', nama: 'Explainable Clinical Decision Support', partner: 'Kyoto University', prodi: 'Sistem Informasi', negara: 'Jepang', jenis: 'Joint Research', tanggal: '04/03/2026', periode: '2026/2027', peserta: 10, bidang: ['Teknologi Informasi', 'Kesehatan'], deskripsi: 'Riset transparansi model prediktif pendukung keputusan medis untuk dokter umum.', hasil: 'Purwarupa antarmuka penjelasan risiko pasien yang tervalidasi.' },
    { id: 'lk-keg-14', nama: 'Urban Heat Island Satellite Mapping', partner: 'University of Tokyo', prodi: 'Arsitektur', negara: 'Jepang', jenis: 'Joint Research', tanggal: '12/04/2026', periode: '2026/2027', peserta: 17, bidang: ['Teknik', 'Sains'], deskripsi: 'Pemetaan pulau panas perkotaan berbasis citra satelit termal untuk tata ruang hijau.', hasil: 'Atlas suhu permukaan 3 kota uji dan rekomendasi koridor vegetasi.' },

    // 11 Guest Lecture
    { id: 'lk-keg-15', nama: 'Guest Lecture: Enterprise Cybersecurity', partner: 'Technical University of Munich', prodi: 'Teknik Informatika', negara: 'Jerman', jenis: 'Guest Lecture', tanggal: '02/04/2026', periode: '2026/2027', peserta: 92, bidang: ['Teknologi Informasi'], deskripsi: 'Kuliah pakar arsitektur zero-trust dan mitigasi ancaman siber pada infrastruktur kritis.', hasil: '92 peserta mengikuti sesi interaktif dan studi kasus keamanan jaringan.' },
    { id: 'lk-keg-16', nama: 'Guest Lecture: Distributed Cloud Systems', partner: 'Nanyang Technological University', prodi: 'Teknik Informatika', negara: 'Singapura', jenis: 'Guest Lecture', tanggal: '12/03/2026', periode: '2026/2027', peserta: 84, bidang: ['Teknologi Informasi'], deskripsi: 'Kuliah tamu orkestrasi kontainer dan skalabilitas layanan cloud modern.', hasil: 'Pengayaan materi praktikum Komputasi Awan bagi 84 mahasiswa.' },
    { id: 'lk-keg-17', nama: 'Guest Lecture: Human-Centered AI Design', partner: 'University of Melbourne', prodi: 'Teknik Informatika', negara: 'Australia', jenis: 'Guest Lecture', tanggal: '09/10/2025', periode: '2026/2027', peserta: 76, bidang: ['Teknologi Informasi', 'Sosial dan Humaniora'], deskripsi: 'Kuliah tamu perancangan antarmuka sistem kecerdasan buatan yang etis dan inklusif.', hasil: '76 mahasiswa menyusun studi kasus evaluasi UX berbasis AI.' },
    { id: 'lk-keg-18', nama: 'Guest Lecture: Enterprise Architecture', partner: 'Universiti Sains Malaysia', prodi: 'Sistem Informasi', negara: 'Malaysia', jenis: 'Guest Lecture', tanggal: '19/03/2026', periode: '2026/2027', peserta: 68, bidang: ['Teknologi Informasi', 'Bisnis dan Manajemen'], deskripsi: 'Kuliah tamu penyelarasan strategi TI dan proses bisnis organisasi modern.', hasil: 'Template pemodelan TOGAF terapan untuk proyek kelas Sistem Informasi.' },
    { id: 'lk-keg-19', nama: 'Guest Lecture: Global Supply Chain Resilience', partner: 'Universiti Sains Malaysia', prodi: 'Manajemen', negara: 'Malaysia', jenis: 'Guest Lecture', tanggal: '08/03/2026', periode: '2026/2027', peserta: 104, bidang: ['Bisnis dan Manajemen'], deskripsi: 'Kuliah tamu manajemen risiko rantai pasok global pasca-disrupsi logistik.', hasil: '104 peserta menganalisis 3 studi kasus industri manufaktur ASEAN.' },
    { id: 'lk-keg-20', nama: 'Guest Lecture: Modern Urban Architecture', partner: 'Kyoto University', prodi: 'Arsitektur', negara: 'Jepang', jenis: 'Guest Lecture', tanggal: '08/10/2025', periode: '2026/2027', peserta: 85, bidang: ['Teknik', 'Seni dan Desain'], deskripsi: 'Kuliah tamu prinsip ruang kota tahan gempa dan adaptif iklim tropis.', hasil: 'Modul studi kasus tata kota Kyoto–Bandung untuk studio perancangan.' },
    { id: 'lk-keg-21', nama: 'Guest Lecture: Autonomous Robotics Systems', partner: 'Nanyang Technological University', prodi: 'Teknik Elektro', negara: 'Singapura', jenis: 'Guest Lecture', tanggal: '18/11/2025', periode: '2026/2027', peserta: 74, bidang: ['Teknik', 'Teknologi Informasi'], deskripsi: 'Kuliah tamu navigasi robot otonom dan fusi sensor multi-modal.', hasil: 'Demonstrasi simulasi ROS2 dan pembimbingan tim robotika.' },
    { id: 'lk-keg-22', nama: 'Guest Lecture: Indo-Pacific Diplomacy', partner: 'Australian National University', prodi: 'Hubungan Internasional', negara: 'Australia', jenis: 'Guest Lecture', tanggal: '14/01/2026', periode: '2026/2027', peserta: 115, bidang: ['Sosial dan Humaniora'], deskripsi: 'Kuliah tamu dinamika geopolitik dan kerja sama maritim Indo-Pasifik.', hasil: '115 mahasiswa menyusun ringkasan analisis kebijakan regional.' },
    { id: 'lk-keg-23', nama: 'Guest Lecture: Cross-Cultural Wellbeing', partner: 'Monash University', prodi: 'Psikologi', negara: 'Australia', jenis: 'Guest Lecture', tanggal: '16/04/2026', periode: '2026/2027', peserta: 90, bidang: ['Kesehatan', 'Sosial dan Humaniora'], deskripsi: 'Kuliah tamu kesehatan mental mahasiswa lintas budaya di pendidikan tinggi.', hasil: 'Panduan dukungan sebaya kampus dan bahan ajar Psikologi Lintas Budaya.' },
    { id: 'lk-keg-24', nama: 'Guest Lecture: Smart Manufacturing Analytics', partner: 'Technical University of Munich', prodi: 'Teknik Industri', negara: 'Jerman', jenis: 'Guest Lecture', tanggal: '25/04/2026', periode: '2026/2027', peserta: 62, bidang: ['Teknik'], deskripsi: 'Kuliah tamu pemanfaatan digital twin untuk efisiensi lini produksi.', hasil: '62 peserta menyelesaikan latihan simulasi pabrik cerdas.' },
    { id: 'lk-keg-25', nama: 'Guest Lecture: Clinical Genomics Ethics', partner: 'Universiti Malaya', prodi: 'Kedokteran', negara: 'Malaysia', jenis: 'Guest Lecture', tanggal: '06/05/2026', periode: '2026/2027', peserta: 78, bidang: ['Kesehatan'], deskripsi: 'Kuliah tamu bioetika pemanfaatan data genomik pasien pada riset klinis.', hasil: 'Kerangka persetujuan etik riset biomedis untuk mahasiswa koas.' },

    // 9 International Seminar/Conference
    { id: 'lk-keg-26', nama: 'International Seminar on AI Ethics & Governance', partner: 'ETH Zurich', prodi: 'Teknik Informatika', negara: 'Swiss', jenis: 'International Seminar/Conference', tanggal: '28/01/2026', periode: '2026/2027', peserta: 180, bidang: ['Teknologi Informasi'], deskripsi: 'Seminar internasional regulasi dan audit etika sistem AI skala global.', hasil: 'Prosiding 24 makalah dan rekomendasi tata kelola AI kampus.' },
    { id: 'lk-keg-27', nama: 'ASEAN Computing Research Colloquium', partner: 'Chulalongkorn University', prodi: 'Teknik Informatika', negara: 'Thailand', jenis: 'International Seminar/Conference', tanggal: '28/08/2025', periode: '2026/2027', peserta: 145, bidang: ['Teknologi Informasi'], deskripsi: 'Kolokium riset komputasi lintas universitas Asia Tenggara.', hasil: '18 kolaborasi topik skripsi dan jejaring peneliti muda ASEAN.' },
    { id: 'lk-keg-28', nama: 'International Seminar on Digital GovTech', partner: 'National University of Singapore', prodi: 'Sistem Informasi', negara: 'Singapura', jenis: 'International Seminar/Conference', tanggal: '04/05/2026', periode: '2026/2027', peserta: 160, bidang: ['Teknologi Informasi', 'Sosial dan Humaniora'], deskripsi: 'Seminar layanan publik digital terintegrasi dan keamanan identitas nasional.', hasil: 'Policy brief e-government dan 15 artikel prosiding.' },
    { id: 'lk-keg-29', nama: 'International Seminar on Sustainable Business', partner: 'University of Melbourne', prodi: 'Manajemen', negara: 'Australia', jenis: 'International Seminar/Conference', tanggal: '22/11/2025', periode: '2026/2027', peserta: 120, bidang: ['Bisnis dan Manajemen', 'Sosial dan Humaniora'], deskripsi: 'Seminar internasional praktik bisnis berkelanjutan, ekonomi sirkular, dan tata kelola ESG.', hasil: 'Prosiding diskusi panel dan penjajakan pertukaran dosen tamu.' },
    { id: 'lk-keg-30', nama: 'International Seminar on ESG Reporting', partner: 'Monash University', prodi: 'Akuntansi', negara: 'Australia', jenis: 'International Seminar/Conference', tanggal: '12/03/2026', periode: '2026/2027', peserta: 135, bidang: ['Bisnis dan Manajemen'], deskripsi: 'Seminar standar pelaporan keberlanjutan ISSB dan audit lingkungan.', hasil: 'Modul pelaporan ESG untuk mata kuliah Akuntansi Keberlanjutan.' },
    { id: 'lk-keg-31', nama: 'International Seminar on Digital Law', partner: 'Leiden University', prodi: 'Ilmu Hukum', negara: 'Belanda', jenis: 'International Seminar/Conference', tanggal: '15/11/2025', periode: '2026/2027', peserta: 130, bidang: ['Sosial dan Humaniora'], deskripsi: 'Seminar perlindungan data pribadi dan kedaulatan digital lintas yurisdiksi.', hasil: 'Bunga rampai hukum siber dan pemutakhiran silabus hukum telematika.' },
    { id: 'lk-keg-32', nama: 'Asia-Pacific Green Architecture Forum', partner: 'Kyoto University', prodi: 'Arsitektur', negara: 'Jepang', jenis: 'International Seminar/Conference', tanggal: '14/02/2026', periode: '2026/2027', peserta: 112, bidang: ['Teknik', 'Seni dan Desain'], deskripsi: 'Forum internasional desain bangunan rendah karbon dan material lokal.', hasil: 'Pameran 20 poster riset arsitektur dan prosiding ber-ISBN.' },
    { id: 'lk-keg-33', nama: 'Global Public Health Symposium', partner: 'Universiti Malaya', prodi: 'Kedokteran', negara: 'Malaysia', jenis: 'International Seminar/Conference', tanggal: '22/04/2026', periode: '2026/2027', peserta: 150, bidang: ['Kesehatan'], deskripsi: 'Simposium kesiapsiagaan epidemiologi dan layanan kesehatan primer regional.', hasil: 'Rekomendasi kurikulum kedokteran komunitas lintas negara.' },
    { id: 'lk-keg-34', nama: 'International Conference on Smart Energy', partner: 'Technical University of Munich', prodi: 'Teknik Elektro', negara: 'Jerman', jenis: 'International Seminar/Conference', tanggal: '19/05/2026', periode: '2026/2027', peserta: 170, bidang: ['Teknik'], deskripsi: 'Konferensi internasional transisi energi bersih dan penyimpanan baterai.', hasil: '28 makalah terpilih untuk publikasi prosiding terindeks.' },

    // 8 Student Exchange
    { id: 'lk-keg-35', nama: 'Outbound Student Exchange: Computing', partner: 'Universiti Malaya', prodi: 'Teknik Informatika', negara: 'Malaysia', jenis: 'Student Exchange', tanggal: '15/02/2026', periode: '2026/2027', peserta: 14, bidang: ['Teknologi Informasi'], deskripsi: 'Pertukaran mahasiswa satu semester bidang rekayasa perangkat lunak di UM.', hasil: '14 mahasiswa menyelesaikan konversi 18 SKS dengan predikat sangat baik.' },
    { id: 'lk-keg-36', nama: 'Inbound Student Mobility: Data Engineering', partner: 'University of Tokyo', prodi: 'Teknik Informatika', negara: 'Jepang', jenis: 'Student Exchange', tanggal: '18/02/2026', periode: '2026/2027', peserta: 8, bidang: ['Teknologi Informasi'], deskripsi: 'Program pertukaran mahasiswa masuk untuk praktikum data berskala besar.', hasil: '8 mahasiswa menyelesaikan proyek kolaboratif dan presentasi akhir.' },
    { id: 'lk-keg-37', nama: 'Student Exchange: Software Architecture', partner: 'Seoul National University', prodi: 'Teknik Informatika', negara: 'Korea Selatan', jenis: 'Student Exchange', tanggal: '05/09/2025', periode: '2026/2027', peserta: 6, bidang: ['Teknologi Informasi'], deskripsi: 'Pertukaran mahasiswa semester ganjil bidang rekayasa sistem perangkat lunak.', hasil: '6 mahasiswa menuntaskan konversi 15 SKS dan 2 proyek open-source.' },
    { id: 'lk-keg-38', nama: 'Student Exchange: Business Analytics', partner: 'Universiti Malaya', prodi: 'Sistem Informasi', negara: 'Malaysia', jenis: 'Student Exchange', tanggal: '22/01/2026', periode: '2026/2027', peserta: 10, bidang: ['Teknologi Informasi', 'Bisnis dan Manajemen'], deskripsi: 'Mobilitas mahasiswa bidang analitik bisnis dan sistem perusahaan.', hasil: '10 mahasiswa lulus transfer kredit 15 SKS.' },
    { id: 'lk-keg-39', nama: 'Student Exchange: Heritage Urban Studio', partner: 'University of Tokyo', prodi: 'Arsitektur', negara: 'Jepang', jenis: 'Student Exchange', tanggal: '17/02/2026', periode: '2026/2027', peserta: 7, bidang: ['Teknik', 'Seni dan Desain'], deskripsi: 'Pertukaran studio konservasi kawasan bersejarah di Tokyo.', hasil: '7 portofolio desain kawasan dan pameran bersama.' },
    { id: 'lk-keg-40', nama: 'Outbound Student Exchange Semester Genap', partner: 'Nanyang Technological University', prodi: 'Teknik Industri', negara: 'Singapura', jenis: 'Student Exchange', tanggal: '05/09/2025', periode: '2026/2027', peserta: 12, bidang: ['Teknik', 'Teknologi Informasi'], deskripsi: 'Pertukaran mahasiswa satu semester bidang sistem manufaktur dan rantai pasok di NTU.', hasil: '12 mahasiswa menyelesaikan konversi 18 SKS dan laporan proyek industri.' },
    { id: 'lk-keg-41', nama: 'Student Exchange: Global Management', partner: 'University of Melbourne', prodi: 'Manajemen', negara: 'Australia', jenis: 'Student Exchange', tanggal: '02/03/2026', periode: '2026/2027', peserta: 9, bidang: ['Bisnis dan Manajemen'], deskripsi: 'Program pertukaran satu semester pada mata kuliah manajemen strategis internasional.', hasil: '9 mahasiswa menyelesaikan 16 SKS dengan rata-rata IP 3,68.' },
    { id: 'lk-keg-42', nama: 'Student Exchange: Clinical Observership', partner: 'Universiti Malaya', prodi: 'Kedokteran', negara: 'Malaysia', jenis: 'Student Exchange', tanggal: '11/04/2026', periode: '2026/2027', peserta: 10, bidang: ['Kesehatan'], deskripsi: 'Observasi klinis rumah sakit pendidikan selama 4 pekan di Kuala Lumpur.', hasil: '10 laporan kasus klinis komparatif tervalidasi pembimbing.' },

    // 6 Lecturer Exchange
    { id: 'lk-keg-43', nama: 'Visiting Lecturer: Quantum Algorithms', partner: 'Technical University of Munich', prodi: 'Teknik Informatika', negara: 'Jerman', jenis: 'Lecturer Exchange', tanggal: '11/12/2025', periode: '2026/2027', peserta: 52, bidang: ['Teknologi Informasi', 'Sains'], deskripsi: 'Kunjungan dosen pakar komputasi kuantum dari TUM selama dua pekan.', hasil: '4 sesi kuliah intensif dan penyusunan proposal hibah riset bersama.' },
    { id: 'lk-keg-44', nama: 'Inbound Lecturer Exchange: TESOL Pedagogy', partner: 'University of Auckland', prodi: 'Pendidikan Bahasa Inggris', negara: 'Selandia Baru', jenis: 'Lecturer Exchange', tanggal: '03/04/2026', periode: '2026/2027', peserta: 48, bidang: ['Pendidikan'], deskripsi: 'Pertukaran dosen tamu metodologi pengajaran bahasa Inggris akademik modern.', hasil: 'Pembaruan 3 RPS mata kuliah dan lokakarya dosen prodi.' },
    { id: 'lk-keg-45', nama: 'Outbound Lecturer Exchange: Smart IoT', partner: 'Nanyang Technological University', prodi: 'Sistem Informasi', negara: 'Singapura', jenis: 'Lecturer Exchange', tanggal: '16/01/2026', periode: '2026/2027', peserta: 35, bidang: ['Teknologi Informasi'], deskripsi: 'Pengiriman dosen Sistem Informasi WU untuk co-teaching di NTU.', hasil: '2 modul kuliah bersama dan kolaborasi bimbingan mahasiswa.' },
    { id: 'lk-keg-46', nama: 'Visiting Lecturer: Renewable Energy Systems', partner: 'Kyoto University', prodi: 'Teknik Elektro', negara: 'Jepang', jenis: 'Lecturer Exchange', tanggal: '22/02/2026', periode: '2026/2027', peserta: 58, bidang: ['Teknik'], deskripsi: 'Kunjungan dosen sistem energi terbarukan dan konversi daya.', hasil: 'Pemutakhiran praktikum energi bersih bagi 58 mahasiswa.' },
    { id: 'lk-keg-47', nama: 'Inbound Lecturer Exchange: Biomedical Data', partner: 'Universiti Malaya', prodi: 'Kedokteran', negara: 'Malaysia', jenis: 'Lecturer Exchange', tanggal: '19/08/2025', periode: '2026/2027', peserta: 32, bidang: ['Kesehatan', 'Teknologi Informasi'], deskripsi: 'Kunjungan dosen tamu analisis data biomedis berbasis machine learning.', hasil: '4 sesi kuliah pakar dan lokakarya pengolahan citra medis.' },
    { id: 'lk-keg-48', nama: 'Outbound Lecturer Exchange: Islamic Finance', partner: 'Universiti Sains Malaysia', prodi: 'Akuntansi', negara: 'Malaysia', jenis: 'Lecturer Exchange', tanggal: '09/05/2026', periode: '2026/2027', peserta: 44, bidang: ['Bisnis dan Manajemen'], deskripsi: 'Pertukaran dosen mata kuliah akuntansi syariah dan keuangan berkelanjutan.', hasil: '1 bahan ajar bilingual dan penjajakan riset bersama.' },

    // 5 Short Course / Summer Program (includes exact 32_LK04.2 Summer Course on AI 2026!)
    { id: 'lk-keg-00', nama: 'Summer Course on Artificial Intelligence 2026', partner: 'Nanyang Technological University', prodi: 'S1 Teknik Informatika', negara: 'Singapura', jenis: 'Short Course / Summer Program', tanggal: '10/07/2026', periode: '2026/2027', peserta: 45, bidang: ['Teknologi Informasi', 'Teknik'], deskripsi: 'Program kursus intensif musim panas selama dua minggu bersama Nanyang Technological University mencakup kuliah pakar, lokakarya praktis pemodelan AI, serta proyek kolaboratif lintas negara.', hasil: 'Sebanyak 45 peserta menyelesaikan modul pelatihan dengan luaran 9 purwarupa aplikasi berbasis AI dan tindak lanjut program pertukaran mahasiswa.' },
    { id: 'lk-keg-49', nama: 'Short Course: DevOps & Cloud SRE Bootcamp', partner: 'Universiti Malaya', prodi: 'Teknik Informatika', negara: 'Malaysia', jenis: 'Short Course / Summer Program', tanggal: '24/10/2025', periode: '2026/2027', peserta: 38, bidang: ['Teknologi Informasi'], deskripsi: 'Pelatihan intensif satu pekan otomasi deployment dan observabilitas sistem cloud.', hasil: '38 peserta tersertifikasi dan 6 studi kasus proyek CI/CD.' },
    { id: 'lk-keg-50', nama: 'Short Course: Digital Transformation Lab', partner: 'Kyoto University', prodi: 'Sistem Informasi', negara: 'Jepang', jenis: 'Short Course / Summer Program', tanggal: '11/11/2025', periode: '2026/2027', peserta: 30, bidang: ['Teknologi Informasi', 'Bisnis dan Manajemen'], deskripsi: 'Kursus singkat perancangan peta jalan transformasi digital organisasi.', hasil: '30 sertifikat internasional dan 5 blueprint transformasi UMKM.' },
    { id: 'lk-keg-51', nama: 'Short Course: Inclusive Design Systems', partner: 'Eindhoven University of Technology', prodi: 'Desain Komunikasi Visual', negara: 'Belanda', jenis: 'Short Course / Summer Program', tanggal: '11/03/2026', periode: '2026/2027', peserta: 34, bidang: ['Seni dan Desain', 'Teknologi Informasi'], deskripsi: 'Lokakarya intensif aksesibilitas antarmuka dan desain produk inklusif.', hasil: 'Pameran 12 purwarupa produk inklusif dan katalog karya.' },
    { id: 'lk-keg-52', nama: 'Summer Program: Resilient Urban Planning', partner: 'University of Tokyo', prodi: 'Teknik Sipil', negara: 'Jepang', jenis: 'Short Course / Summer Program', tanggal: '04/08/2025', periode: '2026/2027', peserta: 24, bidang: ['Teknik'], deskripsi: 'Sekolah musim panas 10 hari mengenai infrastruktur kota tahan bencana.', hasil: '24 peserta memperoleh sertifikat kursus dan laporan komparatif.' },

    // 4 Joint Publication
    { id: 'lk-keg-54', nama: 'Joint Publication: Edge AI Inference', partner: 'Seoul National University', prodi: 'Teknik Informatika', negara: 'Korea Selatan', jenis: 'Joint Publication', tanggal: '20/01/2026', periode: '2026/2027', peserta: 8, bidang: ['Teknologi Informasi'], deskripsi: 'Kolaborasi publikasi ilmiah optimasi inferensi model neural ringan pada perangkat edge.', hasil: 'Terbit pada jurnal Q1 IEEE Internet of Things Journal dengan afiliasi bersama.' },
    { id: 'lk-keg-55', nama: 'Joint Publication: Federated Privacy Models', partner: 'KAIST', prodi: 'Teknik Informatika', negara: 'Korea Selatan', jenis: 'Joint Publication', tanggal: '04/12/2025', periode: '2026/2027', peserta: 6, bidang: ['Teknologi Informasi'], deskripsi: 'Artikel ilmiah bersama mengenai proteksi privasi pada pembelajaran terfederasi.', hasil: 'Diterbitkan di jurnal internasional bereputasi Q1.' },
    { id: 'lk-keg-56', nama: 'Joint Publication: Smart Grid Stability', partner: 'Technical University of Munich', prodi: 'Teknik Elektro', negara: 'Jerman', jenis: 'Joint Publication', tanggal: '18/03/2026', periode: '2026/2027', peserta: 7, bidang: ['Teknik'], deskripsi: 'Publikasi bersama analisis kestabilan tegangan pada jaringan energi terdistribusi.', hasil: 'Terbit pada jurnal Scopus Q2 dengan sitasi aktif.' },
    { id: 'lk-keg-57', nama: 'Joint Publication: Sustainable Tourism Index', partner: 'University of Melbourne', prodi: 'Manajemen', negara: 'Australia', jenis: 'Joint Publication', tanggal: '29/04/2026', periode: '2026/2027', peserta: 5, bidang: ['Bisnis dan Manajemen'], deskripsi: 'Penulisan artikel bersama indikator keberlanjutan destinasi wisata kawasan tropis.', hasil: 'Terbit di jurnal internasional pariwisata berkelanjutan Q1.' },

    // 3 Community Service
    { id: 'lk-keg-58', nama: 'Community Service: Digital Literacy Desa', partner: 'Universiti Malaya', prodi: 'Teknik Informatika', negara: 'Malaysia', jenis: 'Community Service', tanggal: '22/09/2025', periode: '2026/2027', peserta: 40, bidang: ['Teknologi Informasi', 'Pendidikan'], deskripsi: 'Pelatihan literasi keamanan digital dan pemasaran daring bagi perangkat desa binaan.', hasil: '120 warga desa terlatih dan 25 katalog produk lokal daring.' },
    { id: 'lk-keg-59', nama: 'Community Service: ASEAN Micro-Enterprise', partner: 'Chulalongkorn University', prodi: 'Manajemen', negara: 'Thailand', jenis: 'Community Service', tanggal: '15/01/2026', periode: '2026/2027', peserta: 30, bidang: ['Bisnis dan Manajemen', 'Sosial dan Humaniora'], deskripsi: 'Pendampingan pembukuan digital dan ekowisata bagi pelaku UMKM desa wisata.', hasil: '35 pelaku UMKM memiliki laporan keuangan digital dan peta wisata bilingual.' },
    { id: 'lk-keg-60', nama: 'Community Service: Clean Water Sensors', partner: 'Universiti Malaya', prodi: 'Teknik Lingkungan', negara: 'Malaysia', jenis: 'Community Service', tanggal: '12/06/2026', periode: '2026/2027', peserta: 36, bidang: ['Teknik', 'Sains'], deskripsi: 'Pemasangan stasiun pemantau kualitas air bersih berbasis sensor IoT bersama relawan UM.', hasil: '4 unit sensor aktif memantau sumber air bersih warga desa.' },
  ];

  /* ------------------------------------------------------------------------
     LK05 — 18 Negara Sasaran (Page 1 matches 33_LK05.1 verbatim!)
     ------------------------------------------------------------------------ */
  const COUNTRIES = [
    {
      id: 'jepang',
      nama: 'Jepang',
      status: 'Terjangkau',
      partnerCount: 6,
      kegiatanCount: 14,
      partners: [
        { id: 'kyoto', nama: 'Kyoto University', meta: '6 Kegiatan · MoU Berakhir' },
        { id: 'utokyo', nama: 'University of Tokyo', meta: '4 Kegiatan · MoU Aktif' },
        { id: 'tohoku', nama: 'Tohoku University', meta: '3 Kegiatan · Belum Ada MoU' },
        { id: 'osaka', nama: 'Osaka University', meta: '1 Kegiatan · MoU Aktif' },
      ],
    },
    {
      id: 'singapura',
      nama: 'Singapura',
      status: 'Terjangkau',
      partnerCount: 3,
      kegiatanCount: 12,
      partners: [
        { id: 'ntu', nama: 'Nanyang Technological University', meta: '8 Kegiatan · MoU Aktif' },
        { id: 'nus', nama: 'National University of Singapore', meta: '4 Kegiatan · MoU Aktif' },
      ],
    },
    {
      id: 'jerman',
      nama: 'Jerman',
      status: 'Terjangkau',
      partnerCount: 4,
      kegiatanCount: 9,
      partners: [
        { id: 'tum', nama: 'Technical University of Munich', meta: '6 Kegiatan · MoU Aktif' },
        { id: 'rwth', nama: 'RWTH Aachen University', meta: '3 Kegiatan · MoU Aktif' },
      ],
    },
    { id: 'finlandia', nama: 'Finlandia', status: 'Belum Terjangkau', partnerCount: 0, kegiatanCount: 0, partners: [] },
    { id: 'brasil', nama: 'Brasil', status: 'Belum Terjangkau', partnerCount: 0, kegiatanCount: 0, partners: [] },
    { id: 'afrika-selatan', nama: 'Afrika Selatan', status: 'Belum Terjangkau', partnerCount: 0, kegiatanCount: 0, partners: [] },
    // Pages 2 & 3 (12 more target countries = 18 total)
    { id: 'malaysia', nama: 'Malaysia', status: 'Terjangkau', partnerCount: 4, kegiatanCount: 11, partners: [{ id: 'um', nama: 'Universiti Malaya', meta: '5 Kegiatan · MoU Aktif' }, { id: 'usm', nama: 'Universiti Sains Malaysia', meta: '2 Kegiatan · Belum Ada MoU' }, { id: 'upm', nama: 'Universiti Putra Malaysia', meta: '1 Kegiatan · MoU Aktif' }] },
    { id: 'australia', nama: 'Australia', status: 'Terjangkau', partnerCount: 3, kegiatanCount: 8, partners: [{ id: 'melbourne', nama: 'University of Melbourne', meta: '3 Kegiatan · MoU Aktif' }, { id: 'monash', nama: 'Monash University', meta: '2 Kegiatan · MoU Aktif' }] },
    { id: 'korea-selatan', nama: 'Korea Selatan', status: 'Terjangkau', partnerCount: 3, kegiatanCount: 6, partners: [{ id: 'snu', nama: 'Seoul National University', meta: '3 Kegiatan · MoU Aktif' }, { id: 'kaist', nama: 'KAIST', meta: '1 Kegiatan · MoU Aktif' }] },
    { id: 'belanda', nama: 'Belanda', status: 'Terjangkau', partnerCount: 3, kegiatanCount: 4, partners: [{ id: 'eindhoven', nama: 'Eindhoven University of Technology', meta: '1 Kegiatan · MoU Aktif' }, { id: 'delft', nama: 'Delft University of Technology', meta: '0 Kegiatan · Belum Ada MoU' }] },
    { id: 'swiss', nama: 'Swiss', status: 'Terjangkau', partnerCount: 2, kegiatanCount: 3, partners: [{ id: 'eth', nama: 'ETH Zurich', meta: '2 Kegiatan · MoU Aktif' }] },
    { id: 'thailand', nama: 'Thailand', status: 'Terjangkau', partnerCount: 1, kegiatanCount: 2, partners: [{ id: 'chula', nama: 'Chulalongkorn University', meta: '2 Kegiatan · MoU Aktif' }] },
    { id: 'selandia-baru', nama: 'Selandia Baru', status: 'Terjangkau', partnerCount: 1, kegiatanCount: 2, partners: [{ id: 'auckland', nama: 'University of Auckland', meta: '2 Kegiatan · MoU Berakhir' }] },
    { id: 'brunei', nama: 'Brunei Darussalam', status: 'Terjangkau', partnerCount: 1, kegiatanCount: 0, partners: [{ id: 'ubd', nama: 'Universiti Brunei Darussalam', meta: '0 Kegiatan · MoU Aktif' }] },
    { id: 'kanada', nama: 'Kanada', status: 'Belum Terjangkau', partnerCount: 0, kegiatanCount: 0, partners: [] },
    { id: 'swedia', nama: 'Swedia', status: 'Belum Terjangkau', partnerCount: 0, kegiatanCount: 0, partners: [] },
    { id: 'prancis', nama: 'Prancis', status: 'Belum Terjangkau', partnerCount: 0, kegiatanCount: 0, partners: [] },
    { id: 'uni-emirat-arab', nama: 'Uni Emirat Arab', status: 'Belum Terjangkau', partnerCount: 0, kegiatanCount: 0, partners: [] },
  ];

  /* ------------------------------------------------------------------------
     LK06 — 4 Partner Aktif Tanpa MoU (matches 35_LK06.1 & 36_LK06.2 verbatim!)
     ------------------------------------------------------------------------ */
  const PARTNERS_NO_MOU = [
    {
      id: 'kyoto',
      nama: 'Kyoto University',
      negara: 'Jepang',
      riwayatMoU: 'Berakhir',
      kategori: 'MoU Pernah Berakhir',
      kegiatanCount: 4,
      prodiList: ['Teknik Mesin', 'Fisika'],
      prodiText: 'Teknik Mesin, Fisika',
      rekomendasiTitle: 'Rekomendasi Pembaruan MoU',
      rekomendasiBody:
        'Partner ini aktif menyelenggarakan 4 kegiatan Published lintas 2 prodi tanpa MoU aktif. Layak diprioritaskan untuk perpanjangan MoU.',
      riwayatTerakhir: 'Berakhir 31/08/2024',
    },
    {
      id: 'tohoku',
      nama: 'Tohoku University',
      negara: 'Jepang',
      riwayatMoU: 'Belum Ada MoU',
      kategori: 'Belum Pernah Memiliki MoU',
      kegiatanCount: 3,
      prodiList: ['Teknik Sipil'],
      prodiText: 'Teknik Sipil',
      rekomendasiTitle: 'Rekomendasi Inisiasi MoU Baru',
      rekomendasiBody:
        'Partner ini telah menyelenggarakan 3 kegiatan Published bersama Teknik Sipil tanpa dokumen MoU. Disarankan menyusun draf MoU payung agar kerja sama berkelanjutan.',
      riwayatTerakhir: 'Belum pernah menandatangani MoU dengan WU',
    },
    {
      id: 'auckland',
      nama: 'University of Auckland',
      negara: 'Selandia Baru',
      riwayatMoU: 'Berakhir',
      kategori: 'MoU Pernah Berakhir',
      kegiatanCount: 2,
      prodiList: ['Pendidikan Bahasa Inggris'],
      prodiText: 'Pendidikan Bahasa Inggris',
      rekomendasiTitle: 'Rekomendasi Pembaruan MoU',
      rekomendasiBody:
        'Partner ini masih aktif melaksanakan 2 kegiatan Published bersama Pendidikan Bahasa Inggris setelah masa berlaku MoU selesai. Layak dijadwalkan evaluasi pembaruan MoU.',
      riwayatTerakhir: 'Berakhir 15/12/2024',
    },
    {
      id: 'usm',
      nama: 'Universiti Sains Malaysia',
      negara: 'Malaysia',
      riwayatMoU: 'Belum Ada MoU',
      kategori: 'Belum Pernah Memiliki MoU',
      kegiatanCount: 2,
      prodiList: ['Sistem Informasi', 'Manajemen'],
      prodiText: 'Sistem Informasi, Manajemen',
      rekomendasiTitle: 'Rekomendasi Inisiasi MoU Baru',
      rekomendasiBody:
        'Partner ini aktif berkolaborasi pada 2 kegiatan Published lintas 2 prodi (Sistem Informasi & Manajemen) tanpa MoU. Potensial untuk inisiasi MoU resmi tingkat universitas.',
      riwayatTerakhir: 'Belum pernah menandatangani MoU dengan WU',
    },
  ];

  return {
    PERIODES,
    PRODI_LIST,
    PARTNERS,
    LK_MOUS,
    CATEGORY_ORDER,
    LK_ACTIVITIES,
    COUNTRIES,
    PARTNERS_NO_MOU,
  };
})();
