import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { config } from "dotenv";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { getDb } from "../db";
import { users } from "../db/schema";

config({ path: ".env.local" });

const readline = createInterface({ input, output });
const ask = (question: string) => readline.question(question);

async function main() {
  try {
    const name = (await ask("Admin name: ")).trim();
    const email = (await ask("Admin email: ")).trim().toLowerCase();
    const password = await ask("Admin password: ");
    if (!name || !/^\S+@\S+\.\S+$/.test(email) || password.length < 8) throw new Error("Use a name, valid email, and password with at least 8 characters.");
    const db = getDb();
    const existing = await db.select({ id: users.id }).from(users).where(eq(users.email, email)).limit(1);
    if (existing[0]) throw new Error("An admin with that email already exists.");
    await db.insert(users).values({ name, email, passwordHash: await bcrypt.hash(password, 12), role: "admin" });
    console.log(`Admin ${email} created.`);
  } catch (error) {
    console.error(error instanceof Error ? error.message : "Unable to create admin.");
    process.exitCode = 1;
  } finally {
    readline.close();
  }
}

void main();
