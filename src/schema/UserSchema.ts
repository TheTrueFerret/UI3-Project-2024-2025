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
  email: z
    .email("Please enter a valid email address")
    .min(1, "Email is required"),
  phoneNumber: z.preprocess(
    (v) => {
      if (typeof v === "string") {
        const s = v.trim();
        return s === "" ? undefined : s;
      }
      return v;
    },
    z
      .string()
      .regex(/^[\+]?[1-9][\d]{0,15}$/, "Please enter a valid phone number")
      .optional(),
  ),
  bio: z.preprocess((v) => {
    if (typeof v === "string") {
      const s = v.trim();
      return s === "" ? undefined : s;
    }
    return v;
  }, z.string().max(500, "Bio must be less than 500 characters").optional()),
  skills: z.array(z.string()).default([]),
  status: z.enum(["office", "remote", "vacation", "sick"]).default("office"),
  role: z.enum(["admin", "user"]).default("user"),
  profilePicture: z.preprocess((v) => {
    if (typeof v === "string") {
      const s = v.trim();
      return s === "" ? undefined : s;
    }
    return v;
  }, z.url("Please enter a valid URL").optional()),
});

export type UserFormData = z.infer<typeof userSchema>;
