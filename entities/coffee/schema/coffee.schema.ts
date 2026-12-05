
import { z } from "zod";

export const createCoffeeSchema = z.object({
  name: z.string().trim().min(1, {
    message: "Coffee name is required",
  }),

  base_price: z.number().finite().min(0, {
    message: "Price must be a valid non-negative number",
  }),
});

export type CreateCoffeeSchema = z.infer<typeof createCoffeeSchema>;

export const editCoffeeSchema = z.object({
  name: z.string().trim().min(1, {
    message: "Coffee name is required",
  }),

  base_price: z.number().finite().min(0, {
    message: "Price must be a valid non-negative number",
  }),
});

export type EditCoffeeSchema = z.infer<typeof editCoffeeSchema>;
