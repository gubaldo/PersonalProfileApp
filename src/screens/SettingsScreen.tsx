import Constants from 'expo-constants';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { useProfile } from '../services/ProfileProvider';
import { useTheme } from '../theme/ThemeProvider';
import { fontSizes, radii, spacing } from '../theme/tokens';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { TabParamList } from '../types';

export default function SettingsScreen() {
  const navigation = useNavigation<BottomTabNavigationProp<TabParamList>>();
  const { colors, mode, toggleTheme, resetTheme } = useTheme();
  const { clearData } = useProfile();
  const version = Constants.expoConfig?.version ?? 'unknown';
  const insets = useSafeAreaInsets();

  function confirmClear() {
    Alert.alert(
      'Clear all data?',
      'This removes your saved profile and theme from this device.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            await clearData();
            resetTheme();
            navigation.navigate('Profile');
          },
        },
      ],
    );
  }

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={[
        styles.content,
        { paddingBottom: spacing.xl + insets.bottom },
      ]}
    >
      <View
        style={[
          styles.card,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        <Text style={[styles.rowLabel, { color: colors.text }]}>Dark mode</Text>
        <Switch
          value={mode === 'dark'}
          onValueChange={toggleTheme}
          accessibilityRole="switch"
          accessibilityLabel="Dark mode"
          accessibilityState={{ checked: mode === 'dark' }}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        />
      </View>

      <View
        style={[
          styles.card,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        <Text style={[styles.rowLabel, { color: colors.text }]}>
          App version
        </Text>
        <Text style={{ color: colors.textMuted }}>{version}</Text>
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Clear all data"
        accessibilityHint="Removes your saved profile and theme after confirmation"
        onPress={confirmClear}
        style={({ pressed }) => [
          styles.dangerButton,
          { borderColor: colors.danger, opacity: pressed ? 0.7 : 1 },
        ]}
      >
        <Text style={{ color: colors.danger, fontWeight: '600' }}>
          Clear all data
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.md, gap: spacing.md },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: radii.md,
    padding: spacing.md,
  },
  rowLabel: { fontSize: fontSizes.body, fontWeight: '600' },
  dangerButton: {
    borderWidth: 1,
    borderRadius: radii.md,
    minHeight: 48,
    justifyContent: 'center',
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
});
