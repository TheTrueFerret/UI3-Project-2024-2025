import z from "zod";

export const departmentSchema = z.object({
  id: z.number().nullable(),
  name: z
    .string()
    .min(1, "Name is required")
    .max(100, "Name must be less than 100 characters"),
  description: z
    .string()
    .min(1, "Description is required")
    .max(1000, "Description must be less than 1000 characters"),
  image: z.string().min(1, "Image path/URL is required"),
  width: z.number().int().nonnegative(),
  height: z.number().int().nonnegative(),
});

export type DepartmentFormData = z.infer<typeof departmentSchema>;
