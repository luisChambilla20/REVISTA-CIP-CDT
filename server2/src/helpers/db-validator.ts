import prisma from "../config/db";

export class dbValidator {
  static existEmail = async (email = "") => {
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (user) {
      throw new Error("El correo electrónico ya está en uso");
    }
  };

  static existCip = async (cip = "") => {
    const user = await prisma.user.findUnique({
      where: { cip },
    }); 

    if (user) {
      throw new Error("El CIP ya está en uso");
    }
  };

  static existOrcid = async (orcid = "") => {
    const user = await prisma.user.findUnique({
      where: { orcid },
    });

    if (user) {
      throw new Error("El ORCID ya está en uso");
    }
  };

  static emailExists = async (email = "") => {
    const emailExists = await prisma.user.findFirst({
      where: {
        email,
      },
    });

    if (emailExists) {
      throw new Error(`El correo ${email} ya existe`);
    }
  };

  static userStatusActive = async (id: number) => {
    const user = await prisma.user.findUnique({
      where: { user_id: +id },
    });

    if (!user || !user.is_active) {
      throw new Error("El usuario no está activo o no existe");
    }
  };

  static emailNotExists = async (email = "") => {
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new Error("El correo electrónico no existe");
    }
  };

  static userStatusActiveByEmail = async (email = "") => {
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user || !user.is_active) {
      throw new Error("El usuario no está activo o no existe");
    }
  };
}
