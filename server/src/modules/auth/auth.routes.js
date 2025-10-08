import { Router } from "express";
import { check } from "express-validator";
import { verifyError } from "../../middlewares/verifyError.js";
import { verifyJWT } from "../../middlewares/verifyJWT.js";
import { AuthController } from "./auth.controller.js";

const router = Router();

router.post(
  "/login",
  [
    check("email", "El correo es obligatorio").notEmpty(),
    check("email", "El correo no es válido").isEmail(),
    check("password", "La contraseña es obligatoria").notEmpty(),
    verifyError,
  ],
  AuthController.login
);

router.post("/logout", verifyJWT, AuthController.logout);

export default router;
