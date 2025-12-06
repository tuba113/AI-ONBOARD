// backend/services/automation.js
const db = require('../db/db');
const nodemailer = require('nodemailer');

async function runAutomations({ name, email, tasks }) {
  const created = [];
  for (const t of tasks) {
    db.insertTask(t, name);
    created.push(t);
  }
  // schedule a mock meeting tomorrow 10:00
  const when = new Date();
  when.setDate(when.getDate() + 1);
  when.setHours(10,0,0,0);
  db.insertMeeting('Orientation', when.toISOString());

  let emailSent = false;
  if (process.env.SMTP_HOST && process.env.SMTP_USER && email) {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: false,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
    });
    try {
      await transporter.sendMail({
        from: process.env.SMTP_USER,
        to: email,
        subject: `Welcome ${name}`,
        text: `Hi ${name}, welcome aboard!`
      });
      emailSent = true;
    } catch (err) {
      console.error('Email failed:', err.message);
    }
  }
  return { tasksCreated: created.length, meetingScheduled: true, emailSent };
}

module.exports = { runAutomations };
