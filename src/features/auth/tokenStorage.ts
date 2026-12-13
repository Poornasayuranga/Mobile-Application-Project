import * as Keychain from 'react-native-keychain';
import type { StoredSession } from './types';

/**
 * Session storage backed by the iOS Keychain / Android Keystore.
 *
 * Tokens are secrets, so they never go into AsyncStorage or MMKV, which are
 * plain unencrypted files. The whole session (tokens + basic profile) is
 * stored as one JSON string in the Keychain "password" slot.
 */
const SERVICE = 'com.passport.session';

const options = {
  service: SERVICE,
  accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
};

export async function saveSession(session: StoredSession): Promise<void> {
  const result = await Keychain.setGenericPassword(
    session.user.username,
    JSON.stringify(session),
    options,
  );
  if (!result) {
    throw new Error('Could not save your session securely on this device.');
  }
}

export async function loadSession(): Promise<StoredSession | null> {
  try {
    const credentials = await Keychain.getGenericPassword({ service: SERVICE });
    if (!credentials) {
      return null;
    }
    const parsed = JSON.parse(credentials.password) as Partial<StoredSession>;
    if (!parsed.accessToken || !parsed.refreshToken || !parsed.user) {
      return null;
    }
    return parsed as StoredSession;
  } catch {
    // Corrupt entry or Keystore failure: treat it as signed out.
    return null;
  }
}

export async function clearSession(): Promise<void> {
  await Keychain.resetGenericPassword({ service: SERVICE });
}
