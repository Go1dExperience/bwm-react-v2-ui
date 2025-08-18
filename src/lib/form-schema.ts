import { z } from "zod";
export const loginFormSchema = z.object({
  email: z
    .email({
      error: "Email must be a valid email address",
    })
    .min(1, "Email must be at least 1 character long")
    .max(50, "Email must be at most 50 characters long"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters long")
    .max(50, "Password must be at most 50 characters long")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
});

export const registerFormSchema = z
  .object({
    email: z
      .email({
        error: "Email must be a valid email address",
      })
      .min(1, "Email must be at least 1 character long")
      .max(50, "Email must be at most 50 characters long"),
    username: z
      .string()
      .min(6, "Username must be at least 6 characters long")
      .max(50, "Username must be at most 50 characters long"),
    password: z
      .string()
      .min(6, "Password must be at least 6 characters long")
      .max(50, "Password must be at most 50 characters long")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(/[0-9]/, "Password must contain at least one number"),
    confirmPassword: z.string().min(6).max(50),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords must match",
    path: ["confirmPassword"],
  });
