import { createAppAsyncThunk } from '@/app/createAppAsyncThunk';
import {
  getErrorMessage,
  isAuthError,
  isFetchBaseQueryError,
} from '@/shared/api/errors';
import { authApi, toUser } from './authApi';
import { sessionEnded, sessionStarted, userUpdated } from './authSlice';
import { clearSession, loadSession, saveSession } from './tokenStorage';
import type { LoginRequest, StoredSession } from './types';

/**
 * Login flow: call the API, store tokens in the Keychain, then flip the
 * auth state so the navigator switches to the main tabs.
 */
export const signIn = createAppAsyncThunk(
  'auth/signIn',
  async (credentials: LoginRequest, { dispatch, rejectWithValue }) => {
    try {
      const response = await dispatch(
        authApi.endpoints.login.initiate(credentials),
      ).unwrap();
      const user = toUser(response);
      await saveSession({
        accessToken: response.accessToken,
        refreshToken: response.refreshToken,
        user,
      });
      dispatch(sessionStarted(user));
      return user;
    } catch (error) {
      if (
        isFetchBaseQueryError(error) &&
        (error.status === 400 || error.status === 401)
      ) {
        return rejectWithValue('Incorrect username or password.');
      }
      return rejectWithValue(
        getErrorMessage(error, 'Sign in failed. Please try again.'),
      );
    }
  },
);

export const signOut = createAppAsyncThunk(
  'auth/signOut',
  async (_: void, { dispatch }) => {
    try {
      await clearSession();
    } finally {
      dispatch(sessionEnded());
      dispatch(authApi.util.resetApiState());
    }
  },
);

/**
 * Checks a stored session against the server. A rejected token is refreshed
 * once; if that also fails the user is signed out. Network errors are ignored
 * so the app still opens offline.
 */
export const validateSession = createAppAsyncThunk(
  'auth/validateSession',
  async (session: StoredSession, { dispatch }) => {
    const fetchMe = (token: string) =>
      dispatch(
        authApi.endpoints.getMe.initiate(token, {
          subscribe: false,
          forceRefetch: true,
        }),
      ).unwrap();

    try {
      const user = await fetchMe(session.accessToken);
      dispatch(userUpdated(user));
      await saveSession({ ...session, user });
    } catch (error) {
      if (!isAuthError(error)) {
        return;
      }
      try {
        const tokens = await dispatch(
          authApi.endpoints.refreshToken.initiate(session.refreshToken),
        ).unwrap();
        const user = await fetchMe(tokens.accessToken);
        await saveSession({ ...tokens, user });
        dispatch(userUpdated(user));
      } catch {
        await dispatch(signOut());
      }
    }
  },
);

/**
 * Runs on app start. If the Keychain has a session we sign the user in
 * straight away (fast, and works offline) and validate it in the background.
 */
export const restoreSession = createAppAsyncThunk(
  'auth/restoreSession',
  async (_: void, { dispatch }) => {
    const session = await loadSession();
    if (!session) {
      dispatch(sessionEnded());
      return;
    }
    dispatch(sessionStarted(session.user));
    dispatch(validateSession(session));
  },
);
