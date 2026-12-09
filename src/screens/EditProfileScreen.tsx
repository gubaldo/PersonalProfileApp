import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useHeaderHeight } from '@react-navigation/elements';
import { useProfile } from '../services/ProfileProvider';
import { useTheme } from '../theme/ThemeProvider';
import { fontSizes, radii, spacing } from '../theme/tokens';
import { isValid, validateProfile } from '../utils/validation';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { Profile, RootStackParamList } from '../types';
import type { ProfileErrors } from '../utils/validation';
import type { TextInputProps } from 'react-native';
import type { ThemeColors } from '../theme/tokens';

type FieldProps = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  error?: string;
  colors: ThemeColors;
} & Omit<TextInputProps, 'value' | 'onChangeText' | 'style'>;

function Field({
  label,
  value,
  onChangeText,
  error,
  colors,
  ...inputProps
}: FieldProps) {
  return (
    <View style={styles.field}>
      <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholderTextColor={colors.textMuted}
        accessibilityLabel={label}
        style={[
          styles.input,
          {
            color: colors.text,
            backgroundColor: colors.surface,
            borderColor: error ? colors.danger : colors.border,
          },
        ]}
        {...inputProps}
      />
      {error ? (
        <Text
          accessibilityLiveRegion="polite"
          style={[styles.error, { color: colors.danger }]}
        >
          {error}
        </Text>
      ) : null}
    </View>
  );
}

export default function EditProfileScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { colors } = useTheme();
  const { profile, updateProfile } = useProfile();
  const [values, setValues] = useState<Profile>(profile);
  const [errors, setErrors] = useState<ProfileErrors>({});
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();

  function change(field: keyof Profile, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  async function onSave() {
    const nextErrors = validateProfile(values);
    setErrors(nextErrors);
    if (!isValid(nextErrors)) return;

    setSaving(true);
    setSaveError(null);
    try {
      await updateProfile({
        name: values.name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
      });
      navigation.goBack();
    } catch {
      setSaveError('Your changes could not be saved. Try again.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.background }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={headerHeight}
    >
      <ScrollView
        style={{ backgroundColor: colors.background }}
        contentContainerStyle={[
          styles.content,
          { paddingBottom: spacing.xl + insets.bottom },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <Field
          label="Name"
          value={values.name}
          onChangeText={(text) => change('name', text)}
          error={errors.name}
          colors={colors}
          autoCapitalize="words"
          textContentType="name"
        />
        <Field
          label="Email"
          value={values.email}
          onChangeText={(text) => change('email', text)}
          error={errors.email}
          colors={colors}
          autoCapitalize="none"
          keyboardType="email-address"
          textContentType="emailAddress"
        />
        <Field
          label="Phone"
          value={values.phone}
          onChangeText={(text) => change('phone', text)}
          error={errors.phone}
          colors={colors}
          keyboardType="phone-pad"
          textContentType="telephoneNumber"
        />

        {saveError ? (
          <Text
            accessibilityLiveRegion="polite"
            style={[styles.error, { color: colors.danger }]}
          >
            {saveError}
          </Text>
        ) : null}

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Save profile"
          accessibilityHint="Validates the form and returns to your profile"
          disabled={saving}
          onPress={onSave}
          style={({ pressed }) => [
            styles.primaryButton,
            {
              backgroundColor: colors.primary,
              opacity: pressed || saving ? 0.7 : 1,
            },
          ]}
        >
          <Text
            style={[styles.primaryButtonText, { color: colors.primaryText }]}
          >
            {saving ? 'Saving…' : 'Save'}
          </Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Cancel editing"
          onPress={() => navigation.goBack()}
          style={styles.secondaryButton}
        >
          <Text style={{ color: colors.textMuted }}>Cancel</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.md, gap: spacing.md },
  field: { gap: spacing.xs },
  label: { fontSize: fontSizes.caption, fontWeight: '600' },
  input: {
    borderWidth: 1,
    borderRadius: radii.md,
    minHeight: 48,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    fontSize: fontSizes.body,
  },
  primaryButton: {
    borderRadius: radii.md,
    minHeight: 48,
    justifyContent: 'center',
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  primaryButtonText: { fontSize: fontSizes.body, fontWeight: '700' },
  secondaryButton: {
    minHeight: 48,
    justifyContent: 'center',
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  error: { fontSize: fontSizes.caption },
});
