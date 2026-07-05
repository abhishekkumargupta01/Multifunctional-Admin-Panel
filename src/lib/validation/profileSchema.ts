import { z } from 'zod';

export const profileSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }).max(50),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  role: z.enum(['admin', 'editor']),
  avatar: z.string().url({ message: 'Please enter a valid avatar URL.' }).or(z.literal('')),
});

export type ProfileFormValues = z.infer<typeof profileSchema>;

export const storeConfigSchema = z.object({
  storeName: z.string().min(3, { message: 'Store name must be at least 3 characters.' }),
  contactEmail: z.string().email({ message: 'Please enter a valid contact email.' }),
  currency: z.string().min(1, { message: 'Please select a currency.' }),
  taxRate: z.coerce
    .number({ message: 'Tax rate must be a valid number.' })
    .min(0, { message: 'Tax rate cannot be negative.' })
    .max(100, { message: 'Tax rate cannot exceed 100%.' }),
});

export type StoreConfigFormValues = z.infer<typeof storeConfigSchema>;
