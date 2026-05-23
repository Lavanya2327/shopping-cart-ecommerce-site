import { z } from 'zod';

export const checkoutSchema = z.object({
  firstName: z
    .string()
    .min(2, 'First name must be at least 2 characters')
    .max(50, 'First name must be less than 50 characters'),

  lastName: z
    .string()
    .min(2, 'Last name must be at least 2 characters')
    .max(50, 'Last name must be less than 50 characters'),

  phone: z
    .string()
    .min(7, 'Phone number must be at least 7 digits')
    .regex(/^[+]?[\d\s\-()]+$/, 'Please enter a valid phone number'),

  email: z
    .string()
    .email('Please enter a valid email address'),

  country: z
    .string()
    .min(2, 'Country is required'),

  city: z
    .string()
    .min(2, 'City is required'),

  address: z
    .string()
    .min(5, 'Please enter a valid address'),

  zip: z
    .string()
    .min(3, 'Please enter a valid postal code')
    .regex(/^[\d\w\s\-]+$/, 'Invalid postal code format'),
});

export function validateCheckout(data) {
  const result = checkoutSchema.safeParse(data);
  if (result.success) {
    return { success: true, data: result.data, errors: {} };
  }

  const errors = {};
  result.error.issues.forEach((issue) => {
    const field = issue.path[0];
    if (!errors[field]) {
      errors[field] = issue.message;
    }
  });

  return { success: false, data: null, errors };
}
