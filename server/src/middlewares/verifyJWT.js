import { request, response } from "express";
import jwt from "jsonwebtoken";
import prisma from "../config/db.js";

const verifyJWT = async (req = request, res = response, next) => {
  const authHeader = req.headers["authorization"];

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      msg: "Token no válido o ausente",
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const { user } = jwt.verify(token, process.env.JWT_SECRET);

    const userFound = await prisma.user.findUnique({
      where: {
        user_id: +user,
      },
    });

    if (!userFound || !userFound.is_active) {
      return res.status(401).json({
        msg: "Usuario no encontrado o deshabilitado",
      });
    }

    req.user = userFound; // ahora puedes acceder a req.user en cualquier ruta
    next();
  } catch (error) {
    res.status(401).json({
      msg: "Token inválido o expirado",
    });
  }
};

export { verifyJWT };
