import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import type { Profile, ProfileContextValue } from '../types';
import {
  clearAll as clearStoredData,
  emptyProfile,
  loadProfile,
  saveProfile,
} from './profileStorage';

const ProfileContext = createContext<ProfileContextValue | null>(null);

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile>(emptyProfile);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const stored = await loadProfile();
        if (!cancelled) {
          setProfile(stored ?? emptyProfile);
        }
      } catch (loadError) {
        if (!cancelled) {
          setError('Could not load your profile. Showing an empty profile.');
        }
        console.warn('Could not load the profile', loadError);
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  async function updateProfile(next: Profile) {
    try {
      await saveProfile(next);
      setProfile(next);
      setError(null);
    } catch (saveError) {
      setError('Your changes could not be saved. Try again.');
      throw saveError;
    }
  }

  async function clearData() {
    await clearStoredData();
    setProfile(emptyProfile);
    setError(null);
  }

  const value: ProfileContextValue = {
    profile,
    loading,
    error,
    updateProfile,
    clearData,
  };

  return (
    <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
  );
}

export function useProfile(): ProfileContextValue {
  const value = useContext(ProfileContext);
  if (!value) {
    throw new Error('useProfile must be used inside ProfileProvider');
  }
  return value;
}
