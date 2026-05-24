import Constants from 'expo-constants';

const raw =
  process.env.EXPO_PUBLIC_API_URL ??
  Constants.expoConfig?.extra?.apiUrl ??
  'http://127.0.0.1:8000';

export const BASE_URL = raw.replace(/\/$/, '');

if (__DEV__) {
  console.log('[config] API base URL:', BASE_URL);
}
