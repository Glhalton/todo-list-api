import bcrypt from "bcryptjs";
import { prisma } from "../../lib/prisma";
import type { UserCreateBody, UserUpdateBody } from "./users.schemas";

export const getUserService = async (id: number) => {
  const user = await prisma.usuarios.findUnique({ where: { id } });

  return user;
};

export const listUsersService = async () => {
  const users = await prisma.usuarios.findMany({});

  return users;
};

export const createUserService = async ({
  nome,
  email,
  senha,
}: UserCreateBody) => {
  const senhaHash = await bcrypt.hash(senha, 10);

  const UserCreated = await prisma.usuarios.create({
    data: {
      nome,
      email,
      senha: senhaHash,
    },
  });

  return UserCreated;
};

export const updateUserService = async (
  id: number,
  { nome, email, senha }: UserUpdateBody,
) => {
  let senhaHash;

  if (senha) {
    senhaHash = await bcrypt.hash(senha, 10);
  }

  const UserUpdated = await prisma.usuarios.update({
    where: { id },
    data: {
      nome,
      email,
      senha: senhaHash,
    },
  });

  return UserUpdated;
};

export const deleteUserService = async (id: number) => {
  const UserDeleted = await prisma.usuarios.delete({
    where: { id },
  });

  return UserDeleted;
};
