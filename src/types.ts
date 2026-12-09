export type ThemeMode = 'light' | 'dark';

export type Profile = {
  name: string;
  email: string;
  phone: string;
};

export type ProfileContextValue = {
  profile: Profile;
  loading: boolean;
  error: string | null;
  updateProfile: (next: Profile) => Promise<void>;
  clearData: () => Promise<void>;
};

export type RootStackParamList = {
  Tabs: undefined;
  EditProfile: undefined;
};

export type TabParamList = {
  Profile: undefined;
  Settings: undefined;
};
