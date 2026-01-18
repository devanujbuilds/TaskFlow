import { storage } from "../server/storage";
import { insertUserSchema, insertTaskSchema } from "@shared/schema";
import { scrypt, randomBytes } from "crypto";
import { promisify } from "util";

const scryptAsync = promisify(scrypt);

async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const buf = (await scryptAsync(password, salt, 64)) as Buffer;
  return `${buf.toString("hex")}.${salt}`;
}

async function main() {
  console.log("Seeding database...");

  const existingUser = await storage.getUserByUsername("demo");
  if (!existingUser) {
    const hashedPassword = await hashPassword("password");
    const user = await storage.createUser({
      username: "demo",
      password: hashedPassword,
      name: "Demo User",
    });
    console.log("Created demo user");

    await storage.createTask({
      title: "Welcome to TaskFlow",
      description: "This is your first task. You can edit or delete it.",
      status: "pending",
      dueDate: new Date(),
      userId: user.id,
    });
    
    await storage.createTask({
      title: "Completed Task Example",
      description: "This task is already done.",
      status: "completed",
      dueDate: new Date(Date.now() - 86400000), // Yesterday
      userId: user.id,
    });

    console.log("Created sample tasks");
  } else {
    console.log("Demo user already exists, skipping seed");
  }
  
  console.log("Done!");
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
