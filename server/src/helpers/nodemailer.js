import nodemailer from "nodemailer";

export const nodemailerConfig = async (
  from = "",
  to = "",
  subject = "",
  html = ""
) => {
  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });

    // Enviar el correo
    await transporter.sendMail({
      from,
      to,
      subject,
      html,
    });
  } catch (error) {
    console.error("Error al crear el transporter:", error);
    throw new Error("No se pudo enviar el correo electrónico");
  }
};
