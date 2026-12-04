import AsyncStorage from "@react-native-async-storage/async-storage";

export const PROFILE_KEY = "m04:profile";
export const THEME_KEY = "m04:theme";

export const emptyProfile = { name: "", email: "", phone: "" };

export async function loadProfile() {
  try {
    const raw = await AsyncStorage.getItem(PROFILE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;

    return {
      name: typeof parsed.name === "string" ? parsed.name : "",
      email: typeof parsed.email === "string" ? parsed.email : "",
      phone: typeof parsed.phone === "string" ? parsed.phone : "",
    };
  } catch (error) {
    console.warn("Could not load the profile", error);
    return null;
  }
}

export async function saveProfile(profile) {
  await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}

export async function clearAll() {
  await AsyncStorage.multiRemove([PROFILE_KEY, THEME_KEY]);
}
