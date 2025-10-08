import { request, response } from "express";
import bycript from "bcryptjs";
import prisma from "../../config/db";
import { generateJWT } from "../../helpers/generate-jwt";

const login = async (req = request, res = response) => {
  const { email, password } = req.body;

  try {
    const userFound = await prisma.user.findFirst({
      where: {
        email,
      },
    });

    // SE VERIFICA SI EL USUARIO EXISTE
    if (!userFound) {
      return res.status(400).json({
        msg: "Usuario o contraseña incorrectos - email",
      });
    }

    // SE VERIFICA SI LA CONTRASEÑA ES CORRECTA
    const validatePassword = bycript.compareSync(password, userFound.password);

    if (!validatePassword) {
      return res.status(400).json({
        msg: "Usuario o contraseña incorrectos - password",
      });
    }
    // SE GENERA EL JWT Y SE GUARDA EN LAS COOKIES
    const token = await generateJWT(userFound.user_id);

    return res.status(200).json({
      msg: "Login correcto",
      token,
    });
  } catch (error) {
    res.status(500).json({
      msg: "Hable con el administrador",
    });
  }
};

const logout = async (req = request, res = response) => {
  // SE LIMPIAN LAS COOKIES
  res.clearCookie("jwt");
  res.status(200).json({
    msg: "Logout correcto",
  });
};

export { login, logout };
