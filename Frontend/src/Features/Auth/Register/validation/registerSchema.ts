import { z } from "zod";

export const registerSchema = z
  .object({
    first_name: z
      .string()
      .trim()
      .min(2, "First name must be at least 2 characters.")
      .max(50, "First name cannot exceed 50 characters.")
      .regex(
        /^[A-Za-z]+(?: [A-Za-z]+)*$/,
        "First name can only contain letters."
      ),

    last_name: z
      .string()
      .trim()
      .min(2, "Last name must be at least 2 characters.")
      .max(50, "Last name cannot exceed 50 characters.")
      .regex(
        /^[A-Za-z]+(?: [A-Za-z]+)*$/,
        "Last name can only contain letters."
      ),

    email: z
      .string()
      .trim()
      .min(1, "Email is required.")
      .email("Please enter a valid email address."),

    password: z
      .string()
      .min(8, "Password must be at least 8 characters.")
      .max(50, "Password cannot exceed 50 characters.")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter.")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter.")
      .regex(/[0-9]/, "Password must contain at least one number.")
      .regex(
        /[@$!%*?&^#()_\-+=<>./[\]{}|\\~`:;",']/,
        "Password must contain at least one special character."
      ),

    confirm_password: z
      .string()
      .min(1, "Confirm password is required."),
  })
  .refine(
    (data) => data.password === data.confirm_password,
    {
      path: ["confirm_password"],
      message: "Passwords do not match.",
    }
  );

export type RegisterSchema = z.infer<
  typeof registerSchema
>;