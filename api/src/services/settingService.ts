import { prisma } from "./prismaClient";
import { PrismaClient } from "../generated/client";
// import { PrismaClient} from "../generated/prisma/client"; // For Latest Prisma


export const getSettingStatus = async (key: string) => {
  return prisma.setting.findUnique({
    where: { key },
  });
};

export const createOrUpdateSettingStatus = async (
  key: string,
  value: string
) => {
  return prisma.setting.upsert({
    where: { key },
    update: {
      value,
    },
    create: {
      key,
      value,
    },
  });
};
