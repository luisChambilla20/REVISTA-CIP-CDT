import { Router } from "express";
import { check } from "express-validator";
import { verifyError } from "../../middlewares/verifyError.js";
import {
  createUser,
  deleteUser,
  forgotPassword,
  getUser,
  getUsers,
  resetPassword,
  updatePassword,
  updateUser,
} from "./user.controller.js";
import {
  emailExists,
  emailNotExists,
  existCip,
  existEmail,
  userStatusActive,
  userStatusActiveByEmail,
} from "../../helpers/db-validator.js";
import { verifyJWT } from "../../middlewares/verifyJWT.js";
import { verifyRols } from "../../middlewares/verifyRols.js";

const router = Router();

//GET ALL USERS
router.get("/", getUsers);

//CREATE USER
router.post(
  "/register",
  [
    check("first_name", "El nombre es obligatorio").notEmpty(),
    check("last_name", "El apellido es obligatorio").notEmpty(),
    check("email", "El email es obligatorio").notEmpty(),
    check("email", "El email no es válido").isEmail(),
    check("email").custom(existEmail),
    check("cip").custom(existCip),
    check(
      "password",
      "La contraseña debe tener al menos 6 caracteres"
    ).isLength({ min: 6 }),
    check("country", "El país es obligatorio").notEmpty(),
    verifyError,
  ],
  createUser
);

//UPDATE PASSWORD
router.put(
  "/change-password",
  [
    verifyJWT,
    check("oldPassword", "La contraseña es requerida").notEmpty(),
    check(
      "newPassword",
      "La contraseña debe tener al menos 6 caracteres"
    ).isLength({ min: 6 }),
    check(
      "newPassword2",
      "La contraseña debe tener al menos 6 caracteres"
    ).isLength({ min: 6 }),
    verifyError,
  ],
  updatePassword
);

//FORGOT PASSWORD
router.post(
  "/forgot-password",
  [
    check("email", "El correo es requerido").custom(emailNotExists),
    check("email", "El usuario se encuentra inhabilitado").custom(
      userStatusActiveByEmail
    ),
    check("email", "Formato inavlido").isEmail(),
    verifyError,
  ],
  forgotPassword
);

//UPDATE PASSWORD BY TOKEN
router.put(
  "/reset-password",
  [
    check("token", "El token es requerido").notEmpty(),
    check(
      "newPassword",
      "La contraseña debe tener al menos 6 caracteres"
    ).isLength({ min: 6 }),
    check(
      "newPassword2",
      "La contraseña debe tener al menos 6 caracteres"
    ).isLength({ min: 6 }),
    verifyError,
  ],
  resetPassword
);

//GET USER BY ID
router.get("/:id", getUser);

//UPDATE USER
router.put(
  "/:id",
  [
    verifyJWT,
    check("id").custom(userStatusActive),
    check("password", "La contraseña es requerida").notEmpty(),
    check("email", "Formato inavlido").isEmail(),
    check("email").custom(emailExists),
    verifyError,
  ],
  updateUser
);

router.delete(
  "/:id",
  [
    verifyJWT,
    verifyRols("SUPERADMIN", "ADMIN"),
    check("id").custom(userStatusActive),
    verifyError,
  ],
  deleteUser
);

export default router;
