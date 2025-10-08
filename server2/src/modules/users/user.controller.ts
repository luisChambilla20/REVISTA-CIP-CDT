import { request, response } from "express";
import prisma from "../../config/db";
import bcrypt from "bcryptjs";
import jwt, { JwtPayload } from "jsonwebtoken";
import "dotenv/config";
import { nodemailerConfig } from "../../helpers/nodemailer";

export class userController {
  static getUsers = async (req = request, res = response) => {
    // SE OBTIENEN TODOS LOS USUARIOS

    try {
      const users = await prisma.user.findMany({
        select: {
          first_name: true,
          last_name: true,
          email: true,
          cip: true,
          phone: true,
          orcid: true,
        },
      });

      if (users.length === 0) {
        return res.status(404).json({
          msg: "No hay usuarios registrados",
        });
      }

      res.status(200).json({
        users,
      });
    } catch (error) {
      return res.status(500).json({
        msg: "Error interno del servidor",
      });
    }
  };

  static getUser = async (req = request, res = response) => {
    const { id } = req.params;

    try {
      const user = await prisma.user.findUnique({
        where: {
          user_id: +id,
        },
        select: {
          user_id: true,
          first_name: true,
          last_name: true,
          email: true,
          cip: true,
          phone: true,
          orcid: true,
        },
      });

      if (!user) {
        return res.status(404).json({
          msg: "Usuario no encontrado",
        });
      }

      res.status(200).json({ user });
    } catch (error) {
      return res.status(500).json({
        msg: "Error interno del servidor",
      });
    }
  };

  static createUser = async (req = request, res = response) => {
    const {
      first_name,
      last_name,
      email,
      cip,
      phone,
      orcid,
      password,
      country,
      chapter_id,
    } = req.body;

    try {
      // SE CREA EL USUARIO
      const salt = bcrypt.genSaltSync();
      const hashedPassword = bcrypt.hashSync(password, salt);

      const newUser = await prisma.user.create({
        data: {
          first_name,
          last_name,
          email,
          cip,
          phone,
          orcid,
          country,
          password: hashedPassword,
          chapter_id: chapter_id ? +chapter_id : null,
        },
      });

      const { password: _, ...userWithoutPassword } = newUser;

      res.status(201).json({
        msg: "Usuario creado correctamente",
        userWithoutPassword,
      });
    } catch (error) {
      return res.status(500).json({
        msg: "Error interno del servidor",
      });
    }
  };

  static updateUser = async (req = request, res = response) => {
    const { id } = req.params;
    const {
      first_name,
      last_name,
      email,
      cip,
      phone,
      orcid,
      password,
      country,
      chapter_id,
    } = req.body;

    const salt = bcrypt.genSaltSync();
    const hashedPassword = bcrypt.hashSync(password, salt);

    try {
      // SE ACTUALIZA EL USUARIO POR ID
      await prisma.user.update({
        where: {
          user_id: +id,
        },
        data: {
          first_name,
          last_name,
          email,
          cip,
          phone,
          orcid,
          password: hashedPassword,
          country,
          chapter_id: +chapter_id,
        },
      });

      res.status(200).json({
        msg: "Usuario actualizado correctamente",
      });
    } catch (error) {
      res.status(500).json({
        msg: "Error interno del servidor",
      });
    }
  };

  static updatePassword = async (req = request, res = response) => {
    const user = req.user;
    const { oldPassword, newPassword, newPassword2 } = req.body;

    if (newPassword !== newPassword2) {
      return res.status(400).json({
        msg: "Las nuevas contraseñas no coinciden",
      });
    }

    const userFound = await prisma.user.findUnique({
      where: { user_id: user.user_id },
    });

    const validPassword = bcrypt.compareSync(oldPassword, userFound.password);
    if (!validPassword) {
      return res.status(400).json({
        msg: "La contraseña actual no es válida",
      });
    }

    const salt = bcrypt.genSaltSync();
    const hashedPassword = bcrypt.hashSync(newPassword, salt);

    try {
      await prisma.user.update({
        where: { user_id: user.user_id },
        data: { password: hashedPassword },
      });

      res.status(200).json({ msg: "Contraseña actualizada correctamente" });
    } catch (error) {
      console.error(error);
      res.status(500).json({ msg: "Error interno del servidor" });
    }
  };

  static forgotPassword = async (req = request, res = response) => {
    const { email } = req.body;

    try {
      const user = await prisma.user.findUnique({
        where: { email },
      });

      // Generar token JWT (válido por 15 min)
      const token = jwt.sign(
        { user_id: user.user_id },
        process.env.JWT_SECRET,
        {
          expiresIn: "15m",
        }
      );

      const resetLink = `${process.env.ROUTE_RESET_PASSWORD}?token=${token}`;

      const from = `"Revista CIP Tacna" <informatica@ciptacna.org.pe>`;
      const to = user.email;
      const subject = "Recuperación de contraseña";
      const html = `
      <p>Haz clic en el siguiente enlace para restablecer tu contraseña:</p>  
      <a href="${resetLink}">Resetear contraseña</a>
      <p>Este enlace expirará en 15 minutos.</p>
    `;

      await nodemailerConfig(from, to, subject, html);

      res.json({ msg: "Correo de recuperación enviado" });
    } catch (error) {
      console.log(error);

      return res.status(500).json({
        msg: "Error interno del servidor al generar el enlace de recuperación",
      });
    }
  };

  static resetPassword = async (req = request, res = response) => {
    const { token } = req.query;
    const { newPassword, newPassword2 } = req.body;

    if (!token || typeof token !== "string") {
      return res.status(400).json({ msg: "Falta el token de recuperación" });
    }

    if (newPassword !== newPassword2) {
      return res.status(400).json({
        msg: "Las nuevas contraseñas no coinciden",
      });
    }

    try {
      const secret = process.env.JWT_SECRET;
      if (!secret) {
        throw new Error("JWT_SECRET no está definido en el archivo .env");
      }

      const decoded = jwt.verify(token, secret) as JwtPayload;

      const userId = Number(decoded.user_id); // Asegúrate que en el token incluyes "user_id"

      if (!userId || isNaN(userId)) {
        return res.status(400).json({ msg: "Token inválido o malformado" });
      }

      const user = await prisma.user.findUnique({
        where: { user_id: userId },
      });

      if (!user) {
        return res.status(404).json({ msg: "Usuario no encontrado" });
      }

      const salt = bcrypt.genSaltSync();
      const hashedPassword = bcrypt.hashSync(newPassword, salt);

      await prisma.user.update({
        where: { user_id: userId },
        data: { password: hashedPassword },
      });

      res.json({ msg: "Contraseña actualizada correctamente" });
    } catch (error: any) {
      console.error("Error en resetPassword:", error);

      if (error.name === "TokenExpiredError") {
        return res.status(401).json({ msg: "El enlace ha expirado" });
      }

      if (error.name === "JsonWebTokenError") {
        return res.status(401).json({ msg: "Token inválido" });
      }

      return res.status(500).json({ msg: "Error interno del servidor" });
    }
  };

  static deleteUser = async (req = request, res = response) => {
    const { id } = req.params;

    try {
      // SE ELIMINA EL USUARIO
      await prisma.user.update({
        where: {
          user_id: +id,
        },
        data: {
          is_active: false,
        },
      });

      res.status(200).json({
        msg: "Usuario eliminado correctamente",
      });
    } catch (error) {
      return res.status(500).json({
        msg: "Error interno del servidor",
      });
    }
  };
}
