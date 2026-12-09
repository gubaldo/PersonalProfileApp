import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useProfile } from '../services/ProfileProvider';
import { useTheme } from '../theme/ThemeProvider';
import { fontSizes, radii, spacing } from '../theme/tokens';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';

const SKILLS = ['React Native', 'Navigation', 'AsyncStorage', 'Accessibility'];

export default function ProfileScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { colors } = useTheme();
  const { profile, loading, error } = useProfile();
  const insets = useSafeAreaInsets();

  if (loading) {
    return (
      <View style={[styles.centered, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.textMuted }}>Loading your profile…</Text>
      </View>
    );
  }

  return (
    <FlatList
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={[
        styles.content,
        { paddingBottom: spacing.xl + insets.bottom },
      ]}
      data={SKILLS}
      keyExtractor={(item) => item}
      ListHeaderComponent={
        <View style={styles.header}>
          {error ? (
            <Text style={[styles.error, { color: colors.danger }]}>
              {error}
            </Text>
          ) : null}
          <Image
            source={require('../../assets/icons/icon-prod.png')}
            style={styles.avatar}
            accessibilityLabel="Profile photo placeholder"
          />
          <Text style={[styles.name, { color: colors.text }]}>
            {profile.name || 'Your name'}
          </Text>
          <Text style={[styles.meta, { color: colors.textMuted }]}>
            {profile.email || 'Add your email'}
          </Text>
          <Text style={[styles.meta, { color: colors.textMuted }]}>
            {profile.phone || 'Add your phone'}
          </Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Edit profile"
            onPress={() => navigation.navigate('EditProfile')}
            style={({ pressed }) => [
              styles.primaryButton,
              { backgroundColor: colors.primary, opacity: pressed ? 0.8 : 1 },
            ]}
          >
            <Text
              style={[styles.primaryButtonText, { color: colors.primaryText }]}
            >
              Edit profile
            </Text>
          </Pressable>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Skills
          </Text>
        </View>
      }
      renderItem={({ item }) => (
        <View style={[styles.row, { borderColor: colors.border }]}>
          <Text style={{ color: colors.text }}>{item}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  content: { padding: spacing.md, gap: spacing.sm },
  header: { gap: spacing.sm, alignItems: 'center' },
  avatar: { width: 96, height: 96, borderRadius: 48, marginBottom: spacing.sm },
  name: { fontSize: fontSizes.hero, fontWeight: '700' },
  meta: { fontSize: fontSizes.body },
  error: { fontSize: fontSizes.caption, textAlign: 'center' },
  primaryButton: {
    alignSelf: 'stretch',
    borderRadius: radii.md,
    minHeight: 48,
    justifyContent: 'center',
    paddingVertical: spacing.sm,
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  primaryButtonText: { fontSize: fontSizes.body, fontWeight: '700' },
  sectionTitle: {
    alignSelf: 'flex-start',
    fontSize: fontSizes.title,
    fontWeight: '700',
    marginTop: spacing.md,
  },
  row: {
    borderWidth: 1,
    borderRadius: radii.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
});
