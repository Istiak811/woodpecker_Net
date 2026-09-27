import { z } from "zod";

export const manpowerSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters"),

  phone: z
    .string()
    .min(11, "Please enter a valid phone number"),

  status: z.enum([
    "available",
    "assigned",
    "busy",
  ]),
});

export type ManpowerFormData = z.infer<
  typeof manpowerSchema
>;