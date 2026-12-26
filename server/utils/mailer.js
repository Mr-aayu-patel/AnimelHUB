import nodemailer from 'nodemailer';
import { env, hasSmtp } from '../config/env.js';

let transporter = null;

function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: env.smtpHost,
      port: env.smtpPort,
      secure: env.smtpPort === 465,
      auth: {
        user: env.smtpUser,
        pass: env.smtpPass,
      },
    });
  }
  return transporter;
}

function escapeHtml(value) {
  return String(value || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export async function sendOtpEmail(email, otp, name = '', purpose = 'signup') {
  if (!hasSmtp) {
    const error = new Error(
      'Email service is not configured. Set SMTP_USER (or EMAIL_USER) and a 16-character Google App Password in SMTP_PASS (or EMAIL_PASS) inside .env, then restart the server.',
    );
    error.statusCode = 503;
    throw error;
  }

  const isReset = purpose === 'reset';
  const cleanName = String(name || '').trim().slice(0, 80);
  const greetingText = cleanName ? `Hello ${cleanName},\n\n` : '';
  const greetingHtml = cleanName
    ? `<p style="margin:0 0 10px;font-size:14px;">Hello ${escapeHtml(cleanName)},</p>`
    : '';
  const subject = isReset
    ? 'Animal-Hub - Password Reset OTP'
    : 'Your Animal-Hub verification code';
  const bodyLead = isReset
    ? 'Use this verification code to reset your Animal-Hub account password:'
    : 'Use this verification code to confirm your email address and create your account:';
  const ignoreNote = isReset
    ? 'If you did not request a password reset, you can safely ignore this email.'
    : 'If you did not request this registration, please ignore this email.';

  try {
    await getTransporter().sendMail({
      from: env.smtpFrom,
      to: email,
      subject,
      text: `${greetingText}Your Animal-Hub OTP is ${otp}. It expires in 10 minutes. ${ignoreNote}`,
      html: `<div style="font-family:Inter,Arial,sans-serif;padding:24px;color:#171f1a;background:#f7faf5;border-radius:16px;max-width:460px;">
        <h2 style="color:#1f7333;margin:0 0 10px;">🐾 Animal-Hub</h2>
        ${greetingHtml}
        <p style="margin:0 0 12px;font-size:14px;">${bodyLead}</p>
        <div style="font-size:30px;font-weight:700;letter-spacing:8px;margin:18px 0;padding:14px 18px;background:#dbf2e0;color:#14291a;border-radius:12px;text-align:center;">${otp}</div>
        <p style="color:#616b63;font-size:12px;margin:0;">This code expires in 10 minutes. ${ignoreNote}</p>
      </div>`,
    });
  } catch (err) {
    console.error('[mailer] Failed to send OTP email:', err.code || err.message);
    const wrapped = new Error(
      err.code === 'EAUTH'
        ? 'Gmail rejected the SMTP login. Set SMTP_USER (or EMAIL_USER) to your Gmail address and SMTP_PASS (or EMAIL_PASS) to a 16-character Google App Password (with 2-Step Verification enabled).'
        : 'Could not send OTP email right now. Check your SMTP settings in .env.',
    );
    wrapped.statusCode = 502;
    throw wrapped;
  }

  console.log(`[mailer] Sent OTP email via ${env.smtpHost} to ${email}`);
  return { deliveredViaSmtp: true };
}

export async function sendSupportEmail({
  userName,
  userEmail,
  userPhone = '',
  topic,
  orderId = '',
  message,
}) {
  if (!hasSmtp) {
    const error = new Error(
      'Email service is not configured. Check SMTP settings in .env and restart the server.',
    );
    error.statusCode = 503;
    throw error;
  }

  const supportInbox = process.env.SUPPORT_EMAIL || env.smtpUser || 'animalhub.200211@gmail.com';
  const safeName = escapeHtml(userName);
  const safeEmail = escapeHtml(userEmail);
  const safePhone = escapeHtml(userPhone || 'Not provided');
  const safeTopic = escapeHtml(topic);
  const safeOrder = escapeHtml(orderId || 'N/A');
  const safeMessage = escapeHtml(message).replaceAll('\n', '<br />');

  try {
    await getTransporter().sendMail({
      from: env.smtpFrom,
      to: supportInbox,
      replyTo: userEmail,
      subject: `[Animal-Hub Support] ${topic}${orderId ? ` (${orderId})` : ''} - ${userName}`,
      text: [
        `New Animal-Hub Support Request`,
        `Topic: ${topic}`,
        `From: ${userName} <${userEmail}>`,
        `Phone: ${userPhone || 'Not provided'}`,
        `Order ID: ${orderId || 'N/A'}`,
        ``,
        `Message:`,
        message,
      ].join('\n'),
      html: `<div style="font-family:Inter,Arial,sans-serif;padding:24px;color:#171f1a;background:#f7faf5;border-radius:16px;max-width:540px;">
        <h2 style="color:#1f7333;margin:0 0 12px;">🐾 Animal-Hub Support Request</h2>
        <table style="width:100%;border-collapse:collapse;font-size:13px;margin-bottom:14px;">
          <tr><td style="padding:4px 0;color:#616b63;width:110px;">Support topic</td><td style="padding:4px 0;font-weight:700;">${safeTopic}</td></tr>
          <tr><td style="padding:4px 0;color:#616b63;">From</td><td style="padding:4px 0;">${safeName} (&lt;${safeEmail}&gt;)</td></tr>
          <tr><td style="padding:4px 0;color:#616b63;">Phone</td><td style="padding:4px 0;">${safePhone}</td></tr>
          <tr><td style="padding:4px 0;color:#616b63;">Order ID</td><td style="padding:4px 0;">${safeOrder}</td></tr>
        </table>
        <div style="background:#ffffff;border:1px solid #e1e8e0;border-radius:12px;padding:14px;font-size:13.5px;line-height:1.55;">
          ${safeMessage}
        </div>
        <p style="color:#616b63;font-size:11.5px;margin:14px 0 0;">Reply directly to this email to respond to ${safeName}.</p>
      </div>`,
    });
  } catch (err) {
    console.error('[mailer] Failed to send support email:', err.code || err.message);
    const wrapped = new Error('Could not send your support email right now. Please try again.');
    wrapped.statusCode = 502;
    throw wrapped;
  }

  console.log(`[mailer] Sent support email (${topic}) to ${supportInbox}`);
  return { deliveredViaSmtp: true, supportInbox };
}
