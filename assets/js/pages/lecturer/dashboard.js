/* =========================================================
   dashboard.js: dashboard page only. Load this AFTER main.js.
   ========================================================= */

/* =========================================================
     Dashboard translations (added to I18N from main.js)
     ========================================================= */

Object.assign(I18N.en, {
  keyFigures: "Key figures",

  timetable: "Today's timetable",
  filterProgram: "Filter by program",
  all: "All",
  classesN: "{n} classes",
  class1: "1 class",
  nowAt: "Now {t}",
  tagNow: "In session",
  tagNext: "Next",
  tagDone: "Finished",
  detailLine: "{course} with {lecturer}, {room}, {start}–{end}",
  dayOver: "All of today's classes have finished.",
  noClasses: "No classes for this program today.",

  figStudents: "Active students",
  figStudentsSub: "{d} since last semester",
  figClasses: "Classes today",
  figInSession: "{n} in session now",
  figNoneInSession: "None in session right now",
  figAttendance: "Attendance in {m}",
  figVs: "{d} pts on {m}",
  figBelow: "Below {n}% attendance",
  figBelowLink: "See who",

  attendancePct: "Attendance",
  program: "Program",
  periodType: "Period",
  byMonth: "Last 6 months",
  bySemester: "By semester",
  byRange: "Custom range",
  export: "Export",
  exportRaw: "Export raw data",
  from: "From",
  to: "To",
  view: "View",
  chart: "Chart",
  table: "Table",
  capMonth: "average over the last 6 months",
  capSemester: "average across both semesters",
  capRange: "average, {a} to {b} 2026",
  semBreak: "Semester break",
  breakShort: "break",
  minLabel: "Min. {n}%",
  meetsMin: "Meets minimum",
  belowMin: "Below minimum",
  minAttendance: "Minimum attendance ({n}%)",
  tipAttendance: "attendance",
  period_: "Period",
  status: "Status",
  semEven: "Even 2025/26",
  semOdd: "Odd 2026/27",
  exported: "Exported attendance for {p}.",
  exportedRaw: "Exported raw attendance for all programs.",
  month: "Month",

  announcements: "Announcements",
  newShort: "New",
  newAnnouncement: "New announcement",
  noAnnouncement:
    "No announcements yet. Post one and it appears on every student's dashboard.",
  allPrograms: "All programs",

  needAttention: "Students to follow up",
  riskCaption: "Attendance under the {n}% minimum, lowest first",
  student: "Student",
  attendance: "Attendance",
  absences: "Absences",
  action: "Action",
  sendReminder: "Send reminder",
  reminderSent: "Reminder sent",
  reminderToast: "Reminder sent to {name}.",
  undo: "Undo",

  deadlines: "Deadlines",
  openCount: "{n} open",
  openOverdue: "{n} open, {o} overdue",
  dueOverdue: "{n}d overdue",
  dueToday: "Today",
  dueTomorrow: "Tomorrow",
  dueInDays: "In {n} days",
  done: "Done",

  activeStudent: "Active students",
  studentsAcross: "{t} across {n} programs",

  fieldTitle: "Title",
  titleError: "Add a title so students know what this is about.",
  fieldMessage: "Message",
  fieldAudience: "Audience",
  cancel: "Cancel",
  publish: "Publish announcement",
  published: "Announcement published.",
});

Object.assign(I18N.id, {
  keyFigures: "Angka utama",

  timetable: "Jadwal hari ini",
  filterProgram: "Saring per program studi",
  all: "Semua",
  classesN: "{n} kelas",
  class1: "1 kelas",
  nowAt: "Sekarang {t}",
  tagNow: "Berlangsung",
  tagNext: "Berikutnya",
  tagDone: "Selesai",
  detailLine: "{course} bersama {lecturer}, {room}, {start}–{end}",
  dayOver: "Semua kelas hari ini sudah selesai.",
  noClasses: "Tidak ada kelas untuk program studi ini hari ini.",

  figStudents: "Mahasiswa aktif",
  figStudentsSub: "{d} sejak semester lalu",
  figClasses: "Kelas hari ini",
  figInSession: "{n} sedang berlangsung",
  figNoneInSession: "Tidak ada kelas berlangsung",
  figAttendance: "Kehadiran {m}",
  figVs: "{d} poin dari {m}",
  figBelow: "Kehadiran di bawah {n}%",
  figBelowLink: "Lihat siapa",

  attendancePct: "Kehadiran",
  program: "Program studi",
  periodType: "Periode",
  byMonth: "6 bulan terakhir",
  bySemester: "Per semester",
  byRange: "Rentang khusus",
  export: "Ekspor",
  exportRaw: "Ekspor data mentah",
  from: "Dari",
  to: "Sampai",
  view: "Tampilan",
  chart: "Grafik",
  table: "Tabel",
  capMonth: "rata-rata 6 bulan terakhir",
  capSemester: "rata-rata kedua semester",
  capRange: "rata-rata, {a} sampai {b} 2026",
  semBreak: "Libur semester",
  breakShort: "libur",
  minLabel: "Min. {n}%",
  meetsMin: "Memenuhi minimum",
  belowMin: "Di bawah minimum",
  minAttendance: "Kehadiran minimum ({n}%)",
  tipAttendance: "kehadiran",
  period_: "Periode",
  status: "Status",
  semEven: "Genap 2025/26",
  semOdd: "Ganjil 2026/27",
  exported: "Data kehadiran {p} berhasil diekspor.",
  exportedRaw: "Data mentah kehadiran semua program studi berhasil diekspor.",
  month: "Bulan",

  announcements: "Pengumuman",
  newShort: "Baru",
  newAnnouncement: "Pengumuman baru",
  noAnnouncement:
    "Belum ada pengumuman. Pengumuman yang Anda buat akan tampil di dasbor semua mahasiswa.",
  allPrograms: "Semua program studi",

  needAttention: "Mahasiswa perlu ditindaklanjuti",
  riskCaption: "Kehadiran di bawah minimum {n}%, terendah di atas",
  student: "Mahasiswa",
  attendance: "Kehadiran",
  absences: "Absen",
  action: "Aksi",
  sendReminder: "Kirim pengingat",
  reminderSent: "Pengingat terkirim",
  reminderToast: "Pengingat dikirim ke {name}.",
  undo: "Urungkan",

  deadlines: "Tenggat",
  openCount: "{n} belum selesai",
  openOverdue: "{n} belum selesai, {o} terlambat",
  dueOverdue: "Terlambat {n} hari",
  dueToday: "Hari ini",
  dueTomorrow: "Besok",
  dueInDays: "{n} hari lagi",
  done: "Selesai",

  activeStudent: "Mahasiswa aktif",
  studentsAcross: "{t} di {n} program studi",

  fieldTitle: "Judul",
  titleError: "Tambahkan judul agar mahasiswa tahu isi pengumuman ini.",
  fieldMessage: "Pesan",
  fieldAudience: "Penerima",
  cancel: "Batal",
  publish: "Terbitkan pengumuman",
  published: "Pengumuman diterbitkan.",
});

/* =========================================================
         Dashboard sample data
         ========================================================= */

// Today's timetable (local time). Course names are proper names, so they stay in Indonesian.
const SCHEDULE = [
  {
    start: "07:30",
    end: "09:10",
    course: "Hukum Pidana",
    program: "s1",
    room: "R. 201",
    lecturer: "Dr. Hendra Wijaya",
  },
  {
    start: "07:30",
    end: "09:10",
    course: "Etika Profesi Kepolisian",
    program: "bintara",
    room: "Aula A",
    lecturer: "Kombes Pol. Sari Utami",
  },
  {
    start: "09:30",
    end: "11:10",
    course: "Kriminologi Lanjut",
    program: "s2",
    room: "R. 305",
    lecturer: "Prof. Arief Nugroho",
  },
  {
    start: "09:30",
    end: "11:10",
    course: "Manajemen Operasional",
    program: "s1",
    room: "R. 202",
    lecturer: "Dr. Rina Kartika",
  },
  {
    start: "10:00",
    end: "12:30",
    course: "Seminar Disertasi",
    program: "s3",
    room: "R. Sidang",
    lecturer: "Prof. Bambang Setiadi",
  },
  {
    start: "13:00",
    end: "14:40",
    course: "Sosiologi Hukum",
    program: "s1",
    room: "R. 201",
    lecturer: "Dr. Yusuf Hamdani",
  },
  {
    start: "13:00",
    end: "14:40",
    course: "Teknik Investigasi",
    program: "bintara",
    room: "Lab Forensik",
    lecturer: "AKBP Dewi Lestari",
  },
  {
    start: "15:00",
    end: "16:40",
    course: "Metodologi Penelitian",
    program: "s2",
    room: "R. 305",
    lecturer: "Dr. Maya Puspita",
  },
  {
    start: "19:00",
    end: "20:40",
    course: "Kebijakan Publik",
    program: "s2",
    room: "Online",
    lecturer: "Dr. Fajar Ramadhan",
  },
];
const DAY_START = 7 * 60; // 07:00
const DAY_END = 21 * 60; // 21:00

// Average attendance % per month (Jan–Dec 2026), per program. July is semester break (0 = no classes).
const ATTENDANCE = {
  bintara: [94, 95, 93, 92, 94, 90, 0, 91, 93, 94, 92, 93],
  s1: [88, 86, 84, 87, 85, 79, 0, 86, 84, 81, 78, 80],
  s2: [83, 85, 82, 78, 76, 72, 0, 84, 82, 79, 74, 77],
  s3: [90, 88, 91, 86, 84, 80, 0, 89, 91, 87, 85, 88],
};

const SEMESTERS = [
  { key: "semEven", months: [1, 2, 3, 4, 5] }, // Feb–Jun
  { key: "semOdd", months: [7, 8, 9, 10, 11] }, // Aug–Dec
];

const AT_RISK = [
  {
    name: "Rizky Pratama",
    nim: "2401118",
    program: "s1",
    attendance: 61,
    absences: 9,
  },
  {
    name: "Dimas Saputra",
    nim: "2402034",
    program: "s2",
    attendance: 68,
    absences: 7,
  },
  {
    name: "Ayu Wulandari",
    nim: "2401092",
    program: "s1",
    attendance: 72,
    absences: 6,
  },
  {
    name: "Andi Firmansyah",
    nim: "2403011",
    program: "bintara",
    attendance: 70,
    absences: 8,
  },
  {
    name: "Putri Anggraini",
    nim: "2402051",
    program: "s2",
    attendance: 74,
    absences: 5,
  },
  {
    name: "Galih Prasetyo",
    nim: "2401144",
    program: "s1",
    attendance: 58,
    absences: 11,
  },
];

const DEADLINES = [
  {
    title: { en: "Submit midterm grades", id: "Kirim nilai UTS" },
    detail: {
      en: "S1-IK, 4 courses still open",
      id: "S1-IK, 4 mata kuliah belum lengkap",
    },
    due: "2026-12-04",
  },
  {
    title: { en: "Approve exam schedule", id: "Setujui jadwal ujian" },
    detail: { en: "Final exams, odd semester", id: "UAS semester ganjil" },
    due: "2026-12-07",
  },
  {
    title: {
      en: "Review dissertation proposals",
      id: "Review proposal disertasi",
    },
    detail: { en: "S3-IK, 2 candidates", id: "S3-IK, 2 kandidat" },
    due: "2026-12-09",
  },
  {
    title: { en: "Lecturer evaluation closes", id: "Evaluasi dosen ditutup" },
    detail: { en: "All programs", id: "Semua program studi" },
    due: "2026-12-15",
  },
  {
    title: { en: "Upload semester archive", id: "Unggah arsip semester" },
    detail: { en: "Even semester 2025/26", id: "Semester genap 2025/26" },
    due: "2026-12-20",
  },
];

// audience: "all" or a program id. title/body may be bilingual objects or plain strings (user-created).
let announcements = [
  {
    title: { en: "Final exam schedule is out", id: "Jadwal UAS sudah terbit" },
    body: {
      en: "The final exam schedule for the odd semester is available. Check your room before 10 December.",
      id: "Jadwal UAS semester ganjil sudah tersedia. Periksa ruang ujian sebelum 10 Desember.",
    },
    audience: "all",
    date: "2026-12-03",
  },
  {
    title: {
      en: "Library open until 21:00",
      id: "Perpustakaan buka hingga 21.00",
    },
    body: {
      en: "During the exam period the library stays open until 21:00, Monday to Saturday.",
      id: "Selama masa ujian, perpustakaan buka hingga pukul 21.00, Senin sampai Sabtu.",
    },
    audience: "all",
    date: "2026-12-01",
  },
  {
    title: {
      en: "Present at the January dissertation seminar",
      id: "Presentasi di seminar disertasi Januari",
    },
    body: {
      en: "S3 candidates who want to present in January can register with the program office.",
      id: "Kandidat S3 yang ingin presentasi pada bulan Januari dapat mendaftar ke kantor program studi.",
    },
    audience: "s3",
    date: "2026-11-28",
  },
];

const audienceName = (a) =>
  a === "all" ? t("allPrograms") : (program(a)?.name ?? a);
const MIN_ATTENDANCE = 75;

/* =========================================================
         Timetable (hero)
         ========================================================= */

let ttFilter = null; // program id or null for all
let ttSelected = null; // index into SCHEDULE or null

function slotState(c, nowMin) {
  const s = toMinutes(c.start),
    e = toMinutes(c.end);
  return nowMin >= e ? "done" : nowMin >= s ? "now" : "next";
}

function renderTimetable() {
  const nowMin = nowMinutes();
  const span = DAY_END - DAY_START;
  const pos = (min) => ((min - DAY_START) / span) * 100;
  const countLabel = (n) => (n === 1 ? t("class1") : t("classesN", { n }));

  // Filter chips
  const chip = (id, label, count, color) => `
          <button type="button" class="chip" data-program="${id || ""}" aria-pressed="${ttFilter === id}" ${color ? `style="--c:${color}"` : ""}>
            ${color ? "<i></i>" : ""}${esc(label)} <b>${count}</b>
          </button>`;
  $("#ttChips").innerHTML =
    chip(null, t("all"), SCHEDULE.length) +
    PROGRAMS.map((p) =>
      chip(
        p.id,
        p.short,
        SCHEDULE.filter((c) => c.program === p.id).length,
        p.color,
      ),
    ).join("");

  // Hour scale: label every 2 hours
  let scale = "";
  for (let h = DAY_START / 60; h <= DAY_END / 60; h += 2) {
    scale += `<span style="left:${pos(h * 60)}%">${String(h).padStart(2, "0")}:00</span>`;
  }

  const lanes = PROGRAMS.filter((p) => !ttFilter || p.id === ttFilter)
    .map((p) => {
      const classes = SCHEDULE.map((c, i) => ({ ...c, i })).filter(
        (c) => c.program === p.id,
      );
      const slots = classes
        .map((c) => {
          const state = slotState(c, nowMin);
          const left = pos(toMinutes(c.start));
          const width = pos(toMinutes(c.end)) - left;
          return `
              <button type="button" class="slot is-${state}" data-i="${c.i}" aria-pressed="${ttSelected === c.i}"
                style="left:${left}%;width:${width}%" title="${esc(c.course)}, ${esc(c.lecturer)}, ${esc(c.room)}"
                aria-label="${esc(c.course)}, ${c.start}–${c.end}, ${esc(c.room)}, ${t({ now: "tagNow", next: "tagNext", done: "tagDone" }[state])}">
                <b>${esc(c.course)}</b><span>${c.start}–${c.end}</span>
              </button>`;
        })
        .join("");
      return `
            <div class="tt-lane" style="--c:${p.color}">
              <div class="tt-label"><i></i><div><strong>${esc(p.short)}</strong><span>${countLabel(classes.length)}</span></div></div>
              <div class="tt-track">${slots}</div>
            </div>`;
    })
    .join("");

  const showNow = nowMin >= DAY_START && nowMin <= DAY_END;
  $("#tt").innerHTML = `
          <div class="tt-ruler"><div></div><div class="tt-scale">${scale}</div></div>
          <div class="tt-lanes">${lanes}</div>
          ${showNow ? `<div class="tt-now" style="left:calc(var(--label-w) + (100% - var(--label-w)) * ${pos(nowMin) / 100})"><span>${t("nowAt", { t: fromMinutes(nowMin) })}</span></div>` : ""}`;

  renderTimetableDetail(nowMin);
}

function renderTimetableDetail(nowMin = nowMinutes()) {
  const pool = SCHEDULE.map((c, i) => ({ ...c, i })).filter(
    (c) => !ttFilter || c.program === ttFilter,
  );
  let pick = ttSelected !== null ? pool.find((c) => c.i === ttSelected) : null;
  if (!pick) {
    // Default: what's running now, otherwise the next class.
    pick =
      pool.find((c) => slotState(c, nowMin) === "now") ||
      pool
        .filter((c) => slotState(c, nowMin) === "next")
        .sort((a, b) => toMinutes(a.start) - toMinutes(b.start))[0];
  }
  const el = $("#ttDetail");
  if (!pool.length) {
    el.textContent = t("noClasses");
    return;
  }
  if (!pick) {
    el.textContent = t("dayOver");
    return;
  }

  const state = slotState(pick, nowMin);
  const tag = {
    now: ["now", "tagNow"],
    next: ["next", "tagNext"],
    done: ["done", "tagDone"],
  }[state];
  el.innerHTML =
    `<span class="tag ${tag[0]}">${t(tag[1])}</span>` +
    t("detailLine", {
      course: `<strong>${esc(pick.course)}</strong>`,
      lecturer: esc(pick.lecturer),
      room: esc(pick.room),
      start: pick.start,
      end: pick.end,
    });
}

$("#ttChips").addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  ttFilter = btn.dataset.program || null;
  ttSelected = null;
  renderTimetable();
  $(`.chip[data-program="${ttFilter || ""}"]`).focus();
});

$("#tt").addEventListener("click", (e) => {
  const slot = e.target.closest(".slot");
  if (!slot) return;
  const i = Number(slot.dataset.i);
  ttSelected = ttSelected === i ? null : i;
  $$(".slot").forEach((s) =>
    s.setAttribute("aria-pressed", String(Number(s.dataset.i) === ttSelected)),
  );
  renderTimetableDetail();
});

// Scroll the timetable so "now" is in view on narrow screens.
function scrollTimetableToNow() {
  const scroller = $(".tt-scroll");
  const marker = $(".tt-now");
  if (marker && scroller.scrollWidth > scroller.clientWidth) {
    scroller.scrollLeft = marker.offsetLeft - scroller.clientWidth / 2;
  }
}

/* =========================================================
         Key figures
         ========================================================= */

function renderFigures() {
  const totalStudents = PROGRAMS.reduce((s, p) => s + p.students, 0);
  const nowMin = nowMinutes();
  const inSession = SCHEDULE.filter(
    (c) => slotState(c, nowMin) === "now",
  ).length;
  const m = now.getMonth();
  const prev = m === 0 ? 11 : m - 1;
  const monthAvg = avg(PROGRAMS.map((p) => ATTENDANCE[p.id][m]));
  const prevAvg = avg(PROGRAMS.map((p) => ATTENDANCE[p.id][prev]));
  const diff = monthAvg - prevAvg;
  const sign = diff >= 0 ? "+" : "−";

  const figures = [
    {
      label: t("figStudents"),
      value: totalStudents.toLocaleString(t("locale")),
      sub: t("figStudentsSub", { d: `<span class="delta up">+8</span>` }),
    },
    {
      label: t("figClasses"),
      value: SCHEDULE.length,
      sub: inSession
        ? t("figInSession", { n: inSession })
        : t("figNoneInSession"),
    },
    {
      label: t("figAttendance", { m: month(m) }),
      value: pct(monthAvg),
      sub: t("figVs", {
        d: `<span class="delta ${diff >= 0 ? "up" : "down"}">${sign}${num1(Math.abs(diff))}</span>`,
        m: month(prev),
      }),
    },
    {
      label: t("figBelow", { n: MIN_ATTENDANCE }),
      value: AT_RISK.length,
      sub: `<a href="#riskTitle">${t("figBelowLink")}</a>`,
    },
  ];

  $("#figures").innerHTML = figures
    .map(
      (f) => `
          <dl class="figure">
            <dt>${f.label}</dt>
            <dd><span class="value">${f.value}</span><span class="sub">${f.sub}</span></dd>
          </dl>`,
    )
    .join("");

  const open = DEADLINES.filter((d) => !d.done).length;
  const overdue = DEADLINES.filter(
    (d) => !d.done && daysUntil(d.due) < 0,
  ).length;
  $("#deadlineCount").textContent = overdue
    ? t("openOverdue", { n: open, o: overdue })
    : t("openCount", { n: open });
}

/* =========================================================
         Announcements
         ========================================================= */

let freshAnnouncement = null;

function renderAnnouncements() {
  const list = $("#annList");
  if (!announcements.length) {
    list.innerHTML = `
            <li class="ann-empty">
              <p>${t("noAnnouncement")}</p>
              <button type="button" class="solid-btn" data-action="new-ann">${t("newAnnouncement")}</button>
            </li>`;
    return;
  }
  list.innerHTML = announcements
    .map(
      (a) => `
          <li class="${a === freshAnnouncement ? "fresh" : ""}">
            <h3>${esc(L(a.title))}</h3>
            ${L(a.body) ? `<p>${esc(L(a.body))}</p>` : ""}
            <div class="ann-meta"><span class="aud">${esc(audienceName(a.audience))}</span><time datetime="${a.date}">${fmtDate(a.date)}</time></div>
          </li>`,
    )
    .join("");
  freshAnnouncement = null;
}

$("#annList").addEventListener("click", (e) => {
  if (e.target.closest("[data-action='new-ann']")) openAnnouncementDialog();
});

const dialog = $("#announcementDialog");
const form = $("#announcementForm");
const titleInput = $("#annTitle");

function renderAudienceOptions() {
  const sel = $("#annAudience");
  const current = sel.value || "all";
  sel.innerHTML =
    `<option value="all">${esc(t("allPrograms"))}</option>` +
    PROGRAMS.map((p) => `<option value="${p.id}">${esc(p.name)}</option>`).join(
      "",
    );
  sel.value = current;
}

function openAnnouncementDialog() {
  form.reset();
  titleInput.removeAttribute("aria-invalid");
  $("#annTitleError").hidden = true;
  dialog.showModal();
  titleInput.focus();
}
$("#newAnnouncementBtn").addEventListener("click", openAnnouncementDialog);
$("#annCancel").addEventListener("click", () => dialog.close());

function validateTitle() {
  const ok = titleInput.value.trim().length > 0;
  if (ok) titleInput.removeAttribute("aria-invalid");
  else titleInput.setAttribute("aria-invalid", "true");
  $("#annTitleError").hidden = ok;
  return ok;
}
titleInput.addEventListener("blur", validateTitle);
titleInput.addEventListener("input", () => {
  if (titleInput.hasAttribute("aria-invalid")) validateTitle();
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validateTitle()) {
    titleInput.focus();
    return;
  }
  const data = new FormData(form);
  const created = {
    title: data.get("title").trim(),
    body: data.get("body").trim(),
    audience: data.get("audience"),
    date: new Date().toISOString().slice(0, 10),
  };
  announcements.unshift(created);
  freshAnnouncement = created;
  renderAnnouncements();
  dialog.close();
  toast(t("published"), {
    label: t("undo"),
    run: () => {
      announcements = announcements.filter((a) => a !== created);
      renderAnnouncements();
    },
  });
});

/* =========================================================
         Students by program
         ========================================================= */

function renderStudents() {
  const total = PROGRAMS.reduce((s, p) => s + p.students, 0);
  const max = Math.max(...PROGRAMS.map((p) => p.students));
  $("#studentTotal").textContent = t("studentsAcross", {
    t: total,
    n: PROGRAMS.length,
  });
  $("#programList").innerHTML = PROGRAMS.map(
    (p) => `
          <li style="--c:${p.color}">
            <b>${esc(p.name)}</b><span class="count">${p.students}</span>
            <span class="bar" aria-hidden="true"><i style="width:${(p.students / max) * 100}%"></i></span>
          </li>`,
  ).join("");
}

/* =========================================================
         Attendance chart
         ========================================================= */

const programSelect = $("#programSelect");
programSelect.innerHTML = PROGRAMS.map(
  (p) => `<option value="${p.id}">${esc(p.name)}</option>`,
).join("");
programSelect.value = "s2";

function renderRangeOptions() {
  const from = $("#rangeFrom"),
    to = $("#rangeTo");
  const keepFrom = from.value || "0";
  const keepTo =
    to.value || String(now.getFullYear() === 2026 ? now.getMonth() : 11);
  const options = t("months")
    .map((m, i) => `<option value="${i}">${m} 2026</option>`)
    .join("");
  from.innerHTML = options;
  to.innerHTML = options;
  from.value = keepFrom;
  to.value = keepTo;
}

function currentSeries() {
  const data = ATTENDANCE[programSelect.value];
  const mode = $("#rangeSeg input:checked").value;

  if (mode === "semester") {
    return {
      caption: t("capSemester"),
      points: SEMESTERS.map((s) => ({
        label: t(s.key),
        value: avg(s.months.map((m) => data[m])),
      })),
    };
  }

  let from, to;
  if (mode === "month") {
    to = now.getFullYear() === 2026 ? now.getMonth() : 11;
    from = Math.max(0, to - 5);
  } else {
    from = Number($("#rangeFrom").value);
    to = Number($("#rangeTo").value);
    if (from > to) [from, to] = [to, from];
  }

  const points = [];
  for (let m = from; m <= to; m++)
    points.push({
      label: month(m),
      value: data[m],
      note: data[m] === 0 ? t("semBreak") : null,
    });
  return {
    caption:
      mode === "month"
        ? t("capMonth")
        : t("capRange", { a: month(from), b: month(to) }),
    points,
  };
}

function renderChart() {
  const { caption, points } = currentSeries();
  const teaching = points.filter((p) => !p.note);
  $("#chartAvg").textContent = teaching.length
    ? pct(avg(teaching.map((p) => p.value)))
    : "–";
  $("#chartCaption").textContent = caption;

  // Table view: kept in sync, and the accessible alternative to the chart.
  $("#chartTable").innerHTML = `
          <thead><tr><th>${t("period_")}</th><th class="num">${t("attendance")}</th><th>${t("status")}</th></tr></thead>
          <tbody>${points
            .map(
              (p) => `
            <tr><td>${esc(p.label)}</td>
            <td class="num">${p.note ? "–" : pct(p.value)}</td>
            <td>${p.note ? esc(p.note) : p.value < MIN_ATTENDANCE ? `<span class="status bad"><svg aria-hidden="true"><use href="${LmsIcons.href("i-alert")}"/></svg>${t("belowMin")}</span>` : t("meetsMin")}</td></tr>`,
            )
            .join("")}
          </tbody>`;

  const svg = $("#chart");
  const W = svg.clientWidth || 700;
  const H = 260;
  const m = { top: 22, right: 64, bottom: 28, left: 38 };
  const iw = W - m.left - m.right;
  const ih = H - m.top - m.bottom;
  const yMin = 50; // attendance rarely drops below 50%; zoom in for readability
  const y = (v) =>
    m.top + ih - ((Math.max(v, yMin) - yMin) / (100 - yMin)) * ih;
  const band = iw / points.length;
  const barW = Math.min(48, band * 0.5);

  let html = `
          <defs>
            <pattern id="belowHatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect class="hatch-bg" width="6" height="6"/><rect class="hatch-fg" width="2.5" height="6"/>
            </pattern>
          </defs>
          <g class="grid">${[50, 60, 70, 80, 90, 100]
            .map(
              (
                tk,
              ) => `<line x1="${m.left}" x2="${W - m.right}" y1="${y(tk)}" y2="${y(tk)}"/>
            <text x="${m.left - 8}" y="${y(tk) + 4}" text-anchor="end">${tk}%</text>`,
            )
            .join("")}</g>`;

  points.forEach((p, i) => {
    const cx = m.left + band * i + band / 2;
    const top = y(p.value);
    const r = Math.min(4, m.top + ih - top);
    const x0 = cx - barW / 2;
    const below = !p.note && p.value < MIN_ATTENDANCE;
    const bar = p.note
      ? ""
      : `<path class="bar ${below ? "below" : ""}" d="M${x0},${m.top + ih} V${top + r} Q${x0},${top} ${x0 + r},${top} H${x0 + barW - r} Q${x0 + barW},${top} ${x0 + barW},${top + r} V${m.top + ih} Z"/>`;
    html += `
            <g class="col" data-i="${i}" tabindex="0" role="img" aria-label="${esc(p.label)}: ${p.note ? esc(p.note) : pct(p.value)}">
              <rect class="hit" x="${m.left + band * i}" y="${m.top}" width="${band}" height="${ih}" rx="4"/>
              ${bar}
              ${p.note ? `<text x="${cx}" y="${m.top + ih - 8}" text-anchor="middle">${t("breakShort")}</text>` : ""}
              <text x="${cx}" y="${H - 8}" text-anchor="middle">${esc(p.label)}</text>
            </g>`;
  });

  // Direct label on the latest value only.
  const lastIdx = points.map((p) => !p.note).lastIndexOf(true);
  if (lastIdx >= 0) {
    const cx = m.left + band * lastIdx + band / 2;
    html += `<text class="val" x="${cx}" y="${y(points[lastIdx].value) - 7}" text-anchor="middle">${pct(points[lastIdx].value)}</text>`;
  }

  html += `
          <line class="baseline" x1="${m.left}" x2="${W - m.right}" y1="${m.top + ih}" y2="${m.top + ih}"/>
          <line class="threshold" x1="${m.left}" x2="${W - m.right}" y1="${y(MIN_ATTENDANCE)}" y2="${y(MIN_ATTENDANCE)}"/>
          <text class="threshold-label" x="${W - m.right + 8}" y="${y(MIN_ATTENDANCE) + 4}" text-anchor="start">${t("minLabel", { n: MIN_ATTENDANCE })}</text>`;

  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.innerHTML = html;

  const tip = $("#chartTip");
  const show = (g) => {
    $$(".col.hot", svg).forEach((c) => c.classList.remove("hot"));
    g.classList.add("hot");
    const i = Number(g.dataset.i);
    const p = points[i];
    const scale = svg.getBoundingClientRect().width / W;
    tip.innerHTML = p.note
      ? `<b>${esc(p.label)}</b><br>${esc(p.note)}`
      : `<b>${pct(p.value)}</b> ${t("tipAttendance")}<br>${esc(p.label)}, ${p.value >= MIN_ATTENDANCE ? t("meetsMin").toLowerCase() : t("belowMin").toLowerCase()}`;
    tip.style.left = `${(m.left + band * i + band / 2) * scale}px`;
    tip.style.top = `${(p.note ? y(55) : y(p.value)) * scale}px`;
    tip.hidden = false;
  };
  const hide = () => {
    tip.hidden = true;
    $$(".col.hot", svg).forEach((c) => c.classList.remove("hot"));
  };
  $$(".col", svg).forEach((g) => {
    g.addEventListener("mouseenter", () => show(g));
    g.addEventListener("focus", () => show(g));
    g.addEventListener("mouseleave", hide);
    g.addEventListener("blur", hide);
  });
}

programSelect.addEventListener("change", renderChart);
$$("#rangeSeg input").forEach((input) =>
  input.addEventListener("change", () => {
    $("#rangeRow").hidden = input.value !== "range";
    renderChart();
  }),
);
$("#rangeFrom").addEventListener("change", renderChart);
$("#rangeTo").addEventListener("change", renderChart);

$$(".view-btn").forEach((btn) =>
  btn.addEventListener("click", () => {
    const view = btn.dataset.view;
    $$(".view-btn").forEach((b) =>
      b.setAttribute("aria-pressed", String(b === btn)),
    );
    $("#chartWrap").hidden = view !== "chart";
    $("#chartTable").hidden = view !== "table";
  }),
);

let resizeRaf;
window.addEventListener("resize", () => {
  cancelAnimationFrame(resizeRaf);
  resizeRaf = requestAnimationFrame(renderChart);
});

$("#exportBtn").addEventListener("click", () => {
  const { points } = currentSeries();
  const p = program(programSelect.value);
  downloadCsv(`attendance-${p.id}.csv`, [
    [t("program"), t("period_"), `${t("attendance")} %`],
    ...points.map((pt) => [
      p.name,
      pt.label,
      pt.note ? "" : pt.value.toFixed(1),
    ]),
  ]);
  toast(t("exported", { p: p.short }));
});

$("#exportRawBtn").addEventListener("click", () => {
  const rows = [[t("program"), t("month"), `${t("attendance")} %`]];
  PROGRAMS.forEach((p) =>
    t("months").forEach((mo, i) =>
      rows.push([p.name, `${mo} 2026`, ATTENDANCE[p.id][i] || ""]),
    ),
  );
  downloadCsv("attendance-raw-2026.csv", rows);
  toast(t("exportedRaw"));
});

/* =========================================================
         Students to follow up
         ========================================================= */

let riskSort = { key: "attendance", dir: 1 };

function renderRisk() {
  const rows = [...AT_RISK].sort((a, b) => {
    const k = riskSort.key;
    const va = k === "program" ? program(a.program).short : a[k];
    const vb = k === "program" ? program(b.program).short : b[k];
    return (va > vb ? 1 : va < vb ? -1 : 0) * riskSort.dir;
  });

  $("#riskBody").innerHTML = rows
    .map((s) => {
      const p = program(s.program);
      return `
            <tr>
              <td><b>${esc(s.name)}</b><span>NIM ${esc(s.nim)}</span></td>
              <td><span class="prog" style="--c:${p.color}"><i></i>${esc(p.short)}</span></td>
              <td class="num"><span class="status ${s.attendance < 65 ? "bad" : "warn"}"><svg aria-hidden="true"><use href="${LmsIcons.href("i-alert")}"/></svg>${s.attendance}%</span></td>
              <td class="num">${s.absences}</td>
              <td class="num"><button type="button" class="small-btn" data-nim="${esc(s.nim)}" ${s.reminded ? "disabled" : ""}>${s.reminded ? t("reminderSent") : t("sendReminder")}</button></td>
            </tr>`;
    })
    .join("");
}

$$(".sort").forEach((btn) =>
  btn.addEventListener("click", () => {
    const key = btn.dataset.key;
    riskSort = { key, dir: riskSort.key === key ? -riskSort.dir : 1 };
    $$(".sort").forEach((b) => {
      const on = b === btn;
      b.classList.toggle("active", on);
      if (on)
        b.setAttribute(
          "aria-sort",
          riskSort.dir === 1 ? "ascending" : "descending",
        );
      else b.removeAttribute("aria-sort");
    });
    renderRisk();
  }),
);

$("#riskBody").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-nim]");
  if (!btn) return;
  const s = AT_RISK.find((x) => x.nim === btn.dataset.nim);
  s.reminded = true;
  renderRisk();
  toast(t("reminderToast", { name: s.name }), {
    label: t("undo"),
    run: () => {
      s.reminded = false;
      renderRisk();
    },
  });
});

/* =========================================================
         Deadlines
         ========================================================= */

function daysUntil(iso) {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((new Date(iso + "T00:00") - today) / 86400000);
}

function dueLabel(iso) {
  const d = daysUntil(iso);
  if (d < 0) return { text: t("dueOverdue", { n: -d }), cls: "overdue" };
  if (d === 0) return { text: t("dueToday"), cls: "soon" };
  if (d === 1) return { text: t("dueTomorrow"), cls: "soon" };
  if (d <= 3) return { text: t("dueInDays", { n: d }), cls: "soon" };
  return { text: fmtDate(iso), cls: "" };
}

function renderDeadlines() {
  const list = [...DEADLINES].sort(
    (a, b) => Boolean(a.done) - Boolean(b.done) || a.due.localeCompare(b.due),
  );
  $("#deadlines").innerHTML = list
    .map((d) => {
      const i = DEADLINES.indexOf(d);
      const due = dueLabel(d.due);
      return `
            <li class="${d.done ? "checked" : ""}">
              <input type="checkbox" id="dl-${i}" data-i="${i}" ${d.done ? "checked" : ""}>
              <label for="dl-${i}">${esc(L(d.title))}<span>${esc(L(d.detail))}</span></label>
              <span class="due ${d.done ? "" : due.cls}">${d.done ? t("done") : due.text}</span>
            </li>`;
    })
    .join("");
}

$("#deadlines").addEventListener("change", (e) => {
  const i = Number(e.target.dataset.i);
  DEADLINES[i].done = e.target.checked;
  renderDeadlines();
  renderFigures();
  $(`#dl-${i}`).focus();
});

/* =========================================================
         Boot
         ========================================================= */

function renderDashboard() {
  $("#legendMinLabel").textContent = t("minAttendance", { n: MIN_ATTENDANCE });
  $("#riskCaption").textContent = t("riskCaption", { n: MIN_ATTENDANCE });
  renderTimetable();
  renderFigures();
  renderAnnouncements();
  renderAudienceOptions();
  renderStudents();
  renderRangeOptions();
  renderChart();
  renderRisk();
  renderDeadlines();
}

pageRenderers.push(renderDashboard);

// main.js registered its listener first, so the page is already rendered here.
document.addEventListener("DOMContentLoaded", () => {
  scrollTimetableToNow();

  // Keep "now" current: move the marker and update states every minute.
  setInterval(() => {
    renderTimetable();
    renderFigures();
  }, 60000);
});
