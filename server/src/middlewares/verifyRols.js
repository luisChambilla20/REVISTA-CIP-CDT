import { request, response } from "express";
import prisma from "../config/db.js";

const verifyRols = (...allowedRoleNames) => {
  return async (req = request, res = response, next) => {
    if (!req.user) {
      return res.status(500).json({
        msg: "Token inválido, no se ha verificado el rol del usuario",
      });
    }

    const userType = await prisma.userType.findUnique({
      where: { user_type_id: +req.user.user_type_id },
    });

    if (!userType || !allowedRoleNames.includes(userType.type_name)) {
      return res.status(401).json({
        msg: `El servicio requiere uno de estos roles: ${allowedRoleNames}`,
      });
    }

    next();
  };
};

export { verifyRols };
