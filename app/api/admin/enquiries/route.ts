import { desc, sql } from "drizzle-orm";
import { getDb } from "@/db";
import { enquiries } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const db = getDb();
  const rows = await db.select().from(enquiries).orderBy(desc(enquiries.createdAt));
  const stats = await db.select({ status: enquiries.status, count: sql<number>`count(*)::int` }).from(enquiries).groupBy(enquiries.status);
  return Response.json({ enquiries: rows, stats });
}
