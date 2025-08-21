import z from "zod";

export const departmentSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .max(100, "Name must be less than 100 characters"),
  description: z
    .string()
    .max(500, "Description must be less than 500 characters"),
  image: z.string().nonempty("Image URL/Path is required"),
  width: z
    .number("Width must be a number")
    .int("Width must be an integer")
    .positive("Width must be greater than 0"),
  height: z
    .number("Height must be a number")
    .int("Height must be an integer")
    .positive("Height must be greater than 0"),
});

export type DepartmentFormData = z.infer<typeof departmentSchema>;
