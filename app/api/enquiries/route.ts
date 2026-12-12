import { getDb } from "@/db";
import { enquiries } from "@/db/schema";

const requiredFields = [
  "fullName",
  "whatsappNumber",
  "email",
  "currentCity",
  "highestAcademicQualification",
  "preferredStudyLevel",
  "preferredIntake",
] as const;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const missing = requiredFields.find((field) => typeof body[field] !== "string" || !body[field]?.trim());
    if (missing) return Response.json({ error: `${missing} is required` }, { status: 400 });

    const email = body.email as string;
    if (!/^\S+@\S+\.\S+$/.test(email)) return Response.json({ error: "A valid email is required" }, { status: 400 });
    await getDb().insert(enquiries).values({
      fullName: body.fullName as string,
      whatsappNumber: body.whatsappNumber as string,
      email,
      currentCity: body.currentCity as string,
      highestAcademicQualification: body.highestAcademicQualification as string,
      preferredStudyLevel: body.preferredStudyLevel as string,
      preferredIntake: body.preferredIntake as string,
    });
    return Response.json({ success: true }, { status: 201 });
  } catch {
    return Response.json({ error: "Unable to save enquiry" }, { status: 500 });
  }
}
