"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { municipalities } from "@/lib/db/schema";
import { municipalitySchema } from "@/schemas/municipality";
import { eq } from "drizzle-orm";

export async function createMunicipality(formData: FormData) {
  const rawData = {
    name: formData.get("name") as string,
    prefecture: formData.get("prefecture") as string,
    portalCount: formData.get("portalCount")
      ? parseInt(formData.get("portalCount") as string)
      : undefined,
    returnGiftCount: formData.get("returnGiftCount")
      ? parseInt(formData.get("returnGiftCount") as string)
      : undefined,
    listedBusinessCount: formData.get("listedBusinessCount")
      ? parseInt(formData.get("listedBusinessCount") as string)
      : undefined,
    localBusinessCount: formData.get("localBusinessCount")
      ? parseInt(formData.get("localBusinessCount") as string)
      : undefined,
  };

  const validated = municipalitySchema.safeParse(rawData);

  if (!validated.success) {
    return { error: validated.error.flatten().fieldErrors };
  }

  try {
    const [result] = await db.insert(municipalities).values(validated.data).returning();
    revalidatePath("/municipalities");
    return { success: true, data: result };
  } catch (error) {
    return { error: "Failed to create municipality" };
  }
}

export async function getMunicipalities() {
  try {
    const result = await db.select().from(municipalities);
    return { data: result };
  } catch (error) {
    return { error: "Failed to fetch municipalities" };
  }
}

export async function getMunicipality(id: string) {
  try {
    const [result] = await db
      .select()
      .from(municipalities)
      .where(eq(municipalities.id, id));
    return { data: result };
  } catch (error) {
    return { error: "Failed to fetch municipality" };
  }
}
