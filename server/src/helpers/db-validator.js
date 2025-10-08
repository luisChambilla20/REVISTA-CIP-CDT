import prisma from "../config/db.js";

const existEmail = async (email = "") => {
  // Check if the email already exists in the database
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (user) {
    throw new Error("El correo electrónico ya está en uso");
  }
};

const existCip = async (cip = "") => {
  // Check if the CIP already exists in the database
  const user = await prisma.user.findUnique({
    where: { cip },
  });

  if (user) {
    throw new Error("El CIP ya está en uso");
  }
};

const existOrcid = async (orcid = "") => {
  // Check if the ORCID already exists in the database
  const user = await prisma.user.findUnique({
    where: { orcid },
  });

  if (user) {
    throw new Error("El ORCID ya está en uso");
  }
};

const emailExists = async (email = "") => {
  const emailExists = await prisma.user.findFirst({
    where: {
      email,
    },
  });

  if (emailExists) {
    throw new Error(`El correo ${correo} ya existe`);
  }
};

const userStatusActive = async (id) => {
  const user = await prisma.user.findUnique({
    where: { user_id: +id },
  });

  if (!user || !user.is_active) {
    throw new Error("El usuario no está activo o no existe");
  }
};

const emailNotExists = async (email) => {
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    throw new Error("El correo electrónico no existe");
  }
};

const userStatusActiveByEmail = async (email = "") => {
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user.is_active) {
    throw new Error("El usuario no está activo o no existe");
  }
};

export {
  existEmail,
  existCip,
  existOrcid,
  emailExists,
  userStatusActive,
  emailNotExists,
  userStatusActiveByEmail,
};
