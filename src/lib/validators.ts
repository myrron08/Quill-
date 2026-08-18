import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(60),
  email: z.email("Enter a valid email").max(120),
  password: z.string().min(8, "Password must be at least 8 characters").max(72),
});

export const loginSchema = z.object({
  email: z.email("Enter a valid email").max(120),
  password: z.string().min(1, "Password is required").max(72),
});

export const generateSchema = z.object({
  topic: z
    .string()
    .trim()
    .min(3, "Describe what the email is about")
    .max(240, "Keep the topic under 240 characters"),
  tone: z.enum(["professional", "friendly", "formal", "persuasive", "concise"]),
  length: z.enum(["short", "medium", "long"]),
  recipient: z.string().trim().max(80).optional(),
  extra: z.string().trim().max(600).optional(),
});

export function formatZodError(error: z.ZodError) {
  return error.issues[0]?.message ?? "Invalid input";
}
