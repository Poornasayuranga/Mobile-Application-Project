import type { z } from 'zod';
import { loginSchema, registerSchema } from '../schemas';

/** Returns the first error message per field, e.g. { email: '...' }. */
function fieldErrors(result: z.ZodSafeParseResult<unknown>) {
  if (result.success) {
    return {};
  }
  const errors: Record<string, string> = {};
  for (const issue of result.error.issues) {
    const field = String(issue.path[0]);
    errors[field] ??= issue.message;
  }
  return errors;
}

describe('loginSchema', () => {
  it('accepts the DummyJSON demo credentials', () => {
    expect(
      loginSchema.safeParse({ username: 'emilys', password: 'emilyspass' })
        .success,
    ).toBe(true);
  });

  it('trims the username before validating', () => {
    const result = loginSchema.safeParse({
      username: '  emilys  ',
      password: 'emilyspass',
    });
    expect(result.success && result.data.username).toBe('emilys');
  });

  it('requires both fields', () => {
    const result = loginSchema.safeParse({ username: '', password: '' });
    expect(result.success).toBe(false);
    expect(fieldErrors(result)).toEqual({
      username: 'Username is required',
      password: 'Password is required',
    });
  });

  it('rejects a short username and password', () => {
    const result = loginSchema.safeParse({ username: 'ab', password: '12345' });
    expect(fieldErrors(result)).toEqual({
      username: 'Username must be at least 3 characters',
      password: 'Password must be at least 6 characters',
    });
  });
});

describe('registerSchema', () => {
  const valid = {
    firstName: 'Nimal',
    lastName: 'Perera',
    username: 'nimal_p',
    email: 'nimal@example.com',
    password: 'travel2026',
    confirmPassword: 'travel2026',
  };

  it('accepts a valid registration', () => {
    expect(registerSchema.safeParse(valid).success).toBe(true);
  });

  it('rejects an invalid email', () => {
    const result = registerSchema.safeParse({ ...valid, email: 'nimal@' });
    expect(fieldErrors(result)).toEqual({
      email: 'Enter a valid email address',
    });
  });

  it('rejects a username with spaces or symbols', () => {
    const result = registerSchema.safeParse({ ...valid, username: 'nimal p!' });
    expect(fieldErrors(result).username).toBe(
      'Use only letters, numbers, dots and underscores',
    );
  });

  it('requires a password with at least one number', () => {
    const result = registerSchema.safeParse({
      ...valid,
      password: 'onlyletters',
      confirmPassword: 'onlyletters',
    });
    expect(fieldErrors(result).password).toBe(
      'Password must include at least one number',
    );
  });

  it('reports mismatched passwords on confirmPassword', () => {
    const result = registerSchema.safeParse({
      ...valid,
      confirmPassword: 'different1',
    });
    expect(fieldErrors(result)).toEqual({
      confirmPassword: 'Passwords do not match',
    });
  });

  it('reports the mismatch even while another field is still invalid', () => {
    const result = registerSchema.safeParse({
      ...valid,
      email: 'not-an-email',
      confirmPassword: 'different1',
    });
    expect(fieldErrors(result)).toEqual({
      email: 'Enter a valid email address',
      confirmPassword: 'Passwords do not match',
    });
  });
});
