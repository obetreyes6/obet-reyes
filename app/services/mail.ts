import nodemailer from "nodemailer";

const googleAppPassword = import.meta.env.VITE_APP_GOOGLE_APP_PASSWORD;
const mail = import.meta.env.VITE_APP_MAIL;

export const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: mail,
    pass: googleAppPassword,
  },
});

export async function sendEmail(from: string, subject: string, text: string) {
  // Input validation
  if (!from || typeof from !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(from)) {
    throw new Error("Invalid 'from' email address provided.");
  }
  if (!subject || typeof subject !== 'string' || subject.trim().length === 0) {
    throw new Error("Invalid 'subject'. It must be a non-empty string.");
  }
  if (!text || typeof text !== 'string' || text.trim().length === 0) {
    throw new Error("Invalid 'text' content. It must be a non-empty string.");
  }

  try {
    const sendEmail = await transporter.sendMail({
      from: from,
      to: mail,
      subject: subject,
      text: text,
    });
    return sendEmail
  } catch (error) {
    console.error("Transporter Error:", error);
    throw new Error(`no se ha podido enviar el correo electronico`)
  }

}