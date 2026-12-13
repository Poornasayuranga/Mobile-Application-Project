/** The signed-in user, as the rest of the app sees it. */
export type User = {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image: string;
};

export type AuthTokens = {
  accessToken: string;
  refreshToken: string;
};

/** Everything kept in the Keychain so a session survives an app restart. */
export type StoredSession = AuthTokens & { user: User };

export type LoginRequest = { username: string; password: string };

/** DummyJSON POST /auth/login response. */
export type LoginResponse = User & AuthTokens & { gender?: string };

export type RegisterRequest = {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  password: string;
};

/** DummyJSON POST /users/add response (the user is not really stored). */
export type RegisterResponse = Pick<
  User,
  'id' | 'firstName' | 'lastName' | 'username' | 'email'
>;
