import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import prisma from "../config/db";
import type { user } from "@prisma/client";

declare global {
  namespace Express {
    interface Request {
      user?: user;
    }
  }
}

const verifyJWT = async (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers["authorization"];

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      msg: "Token no válido o ausente",
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (typeof decoded === "object" && decoded.user) {
      const userFound = await prisma.user.findUnique({
        where: {
          user_id: +decoded.user,
        },
      });

      if (!userFound || !userFound.is_active) {
        return res.status(401).json({
          msg: "Usuario no encontrado o deshabilitado",
        });
      }

      req.user = userFound; // ahora puedes acceder a req.user en cualquier ruta
      next();
    }
  } catch (error) {
    res.status(401).json({
      msg: "Token inválido o expirado",
    });
  }
};

export { verifyJWT };
