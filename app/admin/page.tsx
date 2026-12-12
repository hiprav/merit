import { desc, sql } from "drizzle-orm";
import { redirect } from "next/navigation";
import { getDb } from "@/db";
import { enquiries } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";
import AdminDashboard, { type DashboardEnquiry } from "./dashboard";

export const instant = false;

export default async function AdminPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/admin/login");
  const db = getDb();
  const rows = await db.select().from(enquiries).orderBy(desc(enquiries.createdAt));
  const counts = await db.select({ status: enquiries.status, count: sql<number>`count(*)::int` }).from(enquiries).groupBy(enquiries.status);
  const stats = counts.reduce<Record<string, number>>((result, item) => ({ ...result, [item.status]: item.count }), {});
  const dashboardEnquiries: DashboardEnquiry[] = rows.map((row) => ({ ...row, createdAt: row.createdAt.toISOString(), updatedAt: row.updatedAt.toISOString() }));
  return <AdminDashboard user={{ name: user.name, email: user.email }} enquiries={dashboardEnquiries} stats={stats} />;
}
