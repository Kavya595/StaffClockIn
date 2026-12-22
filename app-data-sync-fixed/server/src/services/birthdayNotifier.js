import nodemailer from "nodemailer";
import Staff from "../models/Staff.js";

const DEFAULT_RECIPIENT = "qwikdigitalsolutions@gmail.com";
const CHECK_INTERVAL_MS = 60 * 60 * 1000; // Check once per hour

let lastNotifiedDate = null;

function getTodayParts() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return {
    isoDate: `${year}-${month}-${day}`,
    monthDay: `${month}-${day}`,
  };
}

function createTransporter() {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!user || !pass) {
    return null;
  }

  const host = process.env.SMTP_HOST || "smtp.gmail.com";
  const port = Number(process.env.SMTP_PORT || 465);
  const secure = process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE === "true"
    : port === 465;

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });
}

export async function checkAndSendBirthdayNotifications() {
  const { isoDate, monthDay } = getTodayParts();

  if (lastNotifiedDate === isoDate) {
    return;
  }

  const staffWithBirthdays = await Staff.find({
    status: { $ne: "inactive" },
    birthDate: { $nin: [null, ""] },
  }).lean();

  const todaysBirthdays = staffWithBirthdays.filter((member) => {
    if (typeof member.birthDate !== "string") return false;
    const parts = member.birthDate.trim().split("-");
    if (parts.length !== 3) return false;
    return `${parts[1].padStart(2, "0")}-${parts[2].padStart(2, "0")}` === monthDay;
  });

  if (todaysBirthdays.length === 0) {
    lastNotifiedDate = isoDate;
    return;
  }

  const transporter = createTransporter();
  if (!transporter) {
    console.warn(
      "[birthday-notifier] SMTP_USER / SMTP_PASS not configured; skipping birthday email.",
    );
    return;
  }

  const to = process.env.BIRTHDAY_NOTIFY_EMAIL || DEFAULT_RECIPIENT;
  const from = process.env.SMTP_FROM || process.env.SMTP_USER;

  const namesList = todaysBirthdays
    .map((m) => `- ${m.name}${m.department ? ` (${m.department})` : ""}${m.role ? ` — ${m.role}` : ""}`)
    .join("\n");

  const htmlList = todaysBirthdays
    .map(
      (m) =>
        `<li><strong>${m.name}</strong>${m.department ? ` (${m.department})` : ""}${m.role ? ` — ${m.role}` : ""}</li>`,
    )
    .join("");

  const subject =
    todaysBirthdays.length === 1
      ? `Birthday Reminder: ${todaysBirthdays[0].name} (${isoDate})`
      : `Birthday Reminder: ${todaysBirthdays.length} Employees (${isoDate})`;

  await transporter.sendMail({
    from,
    to,
    subject,
    text: `Employee Birthday Notification for ${isoDate}:\n\n${namesList}\n\n— StaffClockIn`,
    html: `<p>Employee Birthday Notification for <strong>${isoDate}</strong>:</p><ul>${htmlList}</ul><p>— StaffClockIn</p>`,
  });

  lastNotifiedDate = isoDate;
  console.log(
    `[birthday-notifier] Sent birthday notification for ${todaysBirthdays.length} staff member(s) to ${to}.`,
  );
}

export function startBirthdayNotifier() {
  // Run once on startup, then every hour (deduplicated per calendar day).
  checkAndSendBirthdayNotifications().catch((err) => {
    console.error("[birthday-notifier] Error:", err.message);
  });

  const timer = setInterval(() => {
    checkAndSendBirthdayNotifications().catch((err) => {
      console.error("[birthday-notifier] Error:", err.message);
    });
  }, CHECK_INTERVAL_MS);

  if (typeof timer.unref === "function") {
    timer.unref();
  }
}
