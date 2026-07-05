import { z } from 'zod';

export const productSchema = z.object({
  name: z.string().min(3, { message: 'Product name must be at least 3 characters.' }).max(100),
  description: z.string().max(500).optional(),
  price: z.coerce
    .number({ message: 'Price must be a valid number.' })
    .positive({ message: 'Price must be a positive number.' }),
  category: z.string().min(2, { message: 'Please specify a category.' }),
  stock: z.coerce
    .number({ message: 'Stock must be a valid number.' })
    .int({ message: 'Stock must be a whole number.' })
    .nonnegative({ message: 'Stock cannot be negative.' }),
  image: z.string().url({ message: 'Please enter a valid image URL.' }).or(z.literal('')),
  status: z.enum(['active', 'draft', 'archived']),
});

export type ProductFormValues = z.infer<typeof productSchema>;
