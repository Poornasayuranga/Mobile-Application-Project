import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type {
  AuthTokens,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
  User,
} from './types';

export const DUMMYJSON_BASE_URL = 'https://dummyjson.com';

/** How long DummyJSON access tokens stay valid. */
const TOKEN_LIFETIME_MINUTES = 60;

const toUser = (raw: User): User => ({
  id: raw.id,
  username: raw.username,
  email: raw.email,
  firstName: raw.firstName,
  lastName: raw.lastName,
  image: raw.image,
});

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({ baseUrl: DUMMYJSON_BASE_URL, timeout: 15000 }),
  endpoints: builder => ({
    login: builder.mutation<LoginResponse, LoginRequest>({
      query: credentials => ({
        url: '/auth/login',
        method: 'POST',
        body: { ...credentials, expiresInMins: TOKEN_LIFETIME_MINUTES },
      }),
    }),
    // DummyJSON only simulates this: it echoes the user back with a new id.
    register: builder.mutation<RegisterResponse, RegisterRequest>({
      query: user => ({ url: '/users/add', method: 'POST', body: user }),
    }),
    // The token is passed in explicitly (instead of read from Redux) because
    // on start-up it comes straight out of the Keychain.
    getMe: builder.query<User, string>({
      query: accessToken => ({
        url: '/auth/me',
        headers: { Authorization: `Bearer ${accessToken}` },
      }),
      transformResponse: toUser,
    }),
    refreshToken: builder.mutation<AuthTokens, string>({
      query: refreshToken => ({
        url: '/auth/refresh',
        method: 'POST',
        body: { refreshToken, expiresInMins: TOKEN_LIFETIME_MINUTES },
      }),
    }),
  }),
});

export const { useLoginMutation, useRegisterMutation } = authApi;
export { toUser };
