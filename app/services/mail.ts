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

export async function sendEmail(from:string, subject:string, text:string) {
    try {
        const sendEmail = await transporter.sendMail({
            from: from,
            to: mail,
            subject: subject,
            text: text,
          });     
          return sendEmail
    } catch (error) {
      throw new Error(`no se ha podido enviar el correo electronico ${ error}`,)
    }
   
}