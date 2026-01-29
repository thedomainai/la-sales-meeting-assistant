"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { meetings } from "@/lib/db/schema";
import { meetingPreparationSchema } from "@/schemas/municipality";
import { eq } from "drizzle-orm";

export async function createMeeting(formData: FormData) {
  const rawData = {
    municipalityId: formData.get("municipalityId") as string,
    title: formData.get("title") as string,
    scheduledAt: formData.get("scheduledAt") as string || undefined,
  };

  const validated = meetingPreparationSchema.safeParse(rawData);

  if (!validated.success) {
    return { error: validated.error.flatten().fieldErrors };
  }

  try {
    const [result] = await db.insert(meetings).values({
      municipalityId: validated.data.municipalityId,
      title: validated.data.title,
      scheduledAt: validated.data.scheduledAt ? new Date(validated.data.scheduledAt) : null,
      status: "draft",
    }).returning();

    revalidatePath("/meetings");
    return { success: true, data: result };
  } catch (error) {
    return { error: "Failed to create meeting" };
  }
}

export async function getMeetings() {
  try {
    const result = await db.select().from(meetings);
    return { data: result };
  } catch (error) {
    return { error: "Failed to fetch meetings" };
  }
}

export async function getMeeting(id: string) {
  try {
    const [result] = await db
      .select()
      .from(meetings)
      .where(eq(meetings.id, id));
    return { data: result };
  } catch (error) {
    return { error: "Failed to fetch meeting" };
  }
}
