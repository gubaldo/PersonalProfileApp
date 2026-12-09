import type { Profile } from '../types';
import { storage } from './storage';

export const PROFILE_KEY = 'm04:profile';
export const THEME_KEY = 'm04:theme';

export const emptyProfile: Profile = { name: '', email: '', phone: '' };

export async function loadProfile(): Promise<Profile | null> {
  try {
    const parsed = await storage.getJSON<Profile>(PROFILE_KEY);
    if (!parsed || typeof parsed !== 'object') return null;

    return {
      name: typeof parsed.name === 'string' ? parsed.name : '',
      email: typeof parsed.email === 'string' ? parsed.email : '',
      phone: typeof parsed.phone === 'string' ? parsed.phone : '',
    };
  } catch (error) {
    console.warn('Could not load the profile', error);
    return null;
  }
}

export async function saveProfile(profile: Profile): Promise<void> {
  await storage.setJSON(PROFILE_KEY, profile);
}

export async function clearAll(): Promise<void> {
  await storage.multiRemove([PROFILE_KEY, THEME_KEY]);
}
