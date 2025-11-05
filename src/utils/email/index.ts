import nodemailer from 'nodemailer';

export async function sendEmail(to: string, subject: string, html?: string) {
  // إنشاء transporter داخل الدالة
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  console.log('📬 Trying to send via:', process.env.SMTP_HOST); // للتأكد
  await transporter.sendMail({
    from: `"nest-project" <${process.env.SMTP_USER}>`,
    to,
    subject,
    html,
  });
}
