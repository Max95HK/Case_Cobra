"use server";

import {
  CaseColor,
  CaseFinish,
  CaseMaterial,
  PhoneModel,
} from "@/app/generated/prisma/enums";
import prisma from "@/lib/prisma";

export type SaveConfigArgs = {
  color: CaseColor;
  finish: CaseFinish;
  material: CaseMaterial;
  model: PhoneModel;
  configId: string;
};

export async function saveConfig({
  color,
  finish,
  material,
  model,
  configId,
}: SaveConfigArgs) {
  await prisma.configuration.update({
    where: { id: configId },
    data: { color, finish, material, model },
  });
}
