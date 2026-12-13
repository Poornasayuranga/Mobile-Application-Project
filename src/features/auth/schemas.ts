import { z } from 'zod';

const NAME_PATTERN = /^[\p{L}][\p{L}' -]*$/u;
const USERNAME_PATTERN = /^[a-zA-Z0-9_.]+$/;

export const loginSchema = z.object({
  username: z
    .string()
    .trim()
    .min(1, 'Username is required')
    .min(3, 'Username must be at least 3 characters'),
  password: z
    .string()
    .min(1, 'Password is required')
    .min(6, 'Password must be at least 6 characters'),
});

const nameField = (label: string) =>
  z
    .string()
    .trim()
    .min(1, `${label} is required`)
    .min(2, `${label} must be at least 2 characters`)
    .max(30, `${label} must be 30 characters or fewer`)
    .regex(NAME_PATTERN, `${label} can only contain letters`);

const registerFields = z.object({
  firstName: nameField('First name'),
  lastName: nameField('Last name'),
  username: z
    .string()
    .trim()
    .min(1, 'Username is required')
    .min(3, 'Username must be at least 3 characters')
    .max(20, 'Username must be 20 characters or fewer')
    .regex(USERNAME_PATTERN, 'Use only letters, numbers, dots and underscores'),
  email: z
    .string()
    .trim()
    .min(1, 'Email is required')
    .pipe(z.email('Enter a valid email address')),
  password: z
    .string()
    .min(1, 'Password is required')
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Za-z]/, 'Password must include at least one letter')
    .regex(/\d/, 'Password must include at least one number'),
  confirmPassword: z.string().min(1, 'Please confirm your password'),
});

const passwordPair = registerFields.pick({
  password: true,
  confirmPassword: true,
});

export const registerSchema = registerFields.refine(
  data => data.password === data.confirmPassword,
  {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
    // Check the match as soon as both password fields are filled in, even if
    // another field (e.g. email) is still invalid.
    when: payload => passwordPair.safeParse(payload.value).success,
  },
);

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;
