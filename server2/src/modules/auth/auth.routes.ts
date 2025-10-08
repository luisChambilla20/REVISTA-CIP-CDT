import { Router } from "express";
import { login, logout } from "./auth.controller";
import { verifyError } from "../../middlewares/verifyError";
import { verifyJWT } from "../../middlewares/verifyJWT";
import { body } from "express-validator";

const router = Router();
router.post(
  "/login",
  [
    body("email")
      .notEmpty()
      .withMessage("El correo es obligatorio")
      .bail()
      .isEmail()
      .withMessage("El correo no es válido"),

    body("password").notEmpty().withMessage("La contraseña es obligatoria"),

    verifyError,
  ],
  login
);

router.post("/logout", verifyJWT, logout);

export default router;
