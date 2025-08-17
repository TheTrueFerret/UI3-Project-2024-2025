import z from "zod";

export const userSchema = z.object({
  firstname: z
    .string()
    .min(1, "First name is required")
    .max(50, "First name must be less than 50 characters"),
  lastname: z
    .string()
    .min(1, "Last name is required")
    .max(50, "Last name must be less than 50 characters"),
  email: z.string().email("Please enter a valid email address"),
  phoneNumber: z
    .string()
    .min(1, "Phone number is required")
    .regex(/^[\+]?[1-9][\d]{0,15}$/, "Please enter a valid phone number"),
  bio: z.string().max(500, "Bio must be less than 500 characters"),
  skills: z.array(z.string()).default([]),
  status: z.enum(["office", "remote", "vacation", "sick"]),
  role: z.enum(["admin", "user"]),
});

export type UserFormData = z.infer<typeof userSchema>;
