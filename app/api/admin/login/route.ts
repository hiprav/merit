import { createAdminSession, verifyAdminCredentials } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { email?: string; password?: string };
    if (!body.email || !body.password) return Response.json({ error: "Email and password are required." }, { status: 400 });
    const user = await verifyAdminCredentials(body.email, body.password);
    if (!user) return Response.json({ error: "Invalid email or password." }, { status: 401 });
    await createAdminSession(user.id);
    return Response.json({ success: true });
  } catch {
    return Response.json({ error: "Unable to sign in." }, { status: 500 });
  }
}
