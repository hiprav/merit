import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { enquiries } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const body = (await request.json()) as { status?: string; notes?: string };
  const allowedStatuses = ["new", "contacted", "in_progress", "closed"];
  if (body.status && !allowedStatuses.includes(body.status)) return Response.json({ error: "Invalid status" }, { status: 400 });
  const updated = await getDb().update(enquiries).set({ ...(body.status ? { status: body.status } : {}), ...(typeof body.notes === "string" ? { notes: body.notes } : {}), updatedAt: new Date() }).where(eq(enquiries.id, id)).returning();
  if (!updated[0]) return Response.json({ error: "Enquiry not found" }, { status: 404 });
  return Response.json({ enquiry: updated[0] });
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const deleted = await getDb().delete(enquiries).where(eq(enquiries.id, id)).returning({ id: enquiries.id });
  if (!deleted[0]) return Response.json({ error: "Enquiry not found" }, { status: 404 });
  return Response.json({ success: true });
}
