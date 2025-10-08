import { Router } from "express";
import { check } from "express-validator";
import { verifyError } from "../../middlewares/verifyError";
import { userController } from "./user.controller";
import { dbValidator } from "../../helpers/db-validator";
import { verifyJWT } from "../../middlewares/verifyJWT";
import { verifyRols } from "../../middlewares/verifyRols";

const router = Router();

//GET ALL USERS
router.get("/", userController.getUsers);

//CREATE USER
router.post(
  "/register",
  [
    check("first_name", "El nombre es obligatorio").notEmpty(),
    check("last_name", "El apellido es obligatorio").notEmpty(),
    check("email", "El email es obligatorio").notEmpty(),
    check("email", "El email no es válido").isEmail(),
    check("email").custom(dbValidator.existEmail),
    check("cip").custom(dbValidator.existCip),
    check(
      "password",
      "La contraseña debe tener al menos 6 caracteres"
    ).isLength({ min: 6 }),
    check("country", "El país es obligatorio").notEmpty(),
    verifyError,
  ],
  userController.createUser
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
  userController.updatePassword
);

//FORGOT PASSWORD
router.post(
  "/forgot-password",
  [
    check("email", "El correo es requerido").custom(dbValidator.emailNotExists),
    check("email", "El usuario se encuentra inhabilitado").custom(
      dbValidator.userStatusActiveByEmail
    ),
    check("email", "Formato inavlido").isEmail(),
    verifyError,
  ],
  userController.forgotPassword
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
  userController.resetPassword
);

//GET USER BY ID
router.get("/:id", userController.getUser);

//UPDATE USER
router.put(
  "/:id",
  [
    verifyJWT,
    check("id").custom(dbValidator.userStatusActive),
    check("password", "La contraseña es requerida").notEmpty(),
    check("email", "Formato inavlido").isEmail(),
    check("email").custom(dbValidator.emailExists),
    verifyError,
  ],
  userController.updateUser
);

router.delete(
  "/:id",
  [
    verifyJWT,
    verifyRols("SUPERADMIN", "ADMIN"),
    check("id").custom(dbValidator.userStatusActive),
    verifyError,
  ],
  userController.deleteUser
);

export default router;
