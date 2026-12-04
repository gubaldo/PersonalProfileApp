import { createContext, useContext, useEffect, useState } from "react";
import {
  clearAll as clearStoredData,
  emptyProfile,
  loadProfile,
  saveProfile,
} from "./profileStorage";

const ProfileContext = createContext(null);

export function ProfileProvider({ children }) {
  const [profile, setProfile] = useState(emptyProfile);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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
          setError("Could not load your profile. Showing an empty profile.");
        }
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

  async function updateProfile(next) {
    try {
      await saveProfile(next);
      setProfile(next);
      setError(null);
    } catch (saveError) {
      setError("Your changes could not be saved. Try again.");
      throw saveError;
    }
  }

  async function clearData() {
    await clearStoredData();
    setProfile(emptyProfile);
    setError(null);
  }

  const value = { profile, loading, error, updateProfile, clearData };

  return (
    <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
  );
}

export function useProfile() {
  const value = useContext(ProfileContext);
  if (!value) {
    throw new Error("useProfile must be used inside ProfileProvider");
  }
  return value;
}
