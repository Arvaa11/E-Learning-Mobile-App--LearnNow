import { Ionicons } from '@expo/vector-icons';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLearning, type AppLanguage } from '../store/learning';
import { LIGHT_THEME, type AppTheme } from '../theme';

export function SettingsScreen({ theme = LIGHT_THEME }: { theme?: AppTheme }) {
  const store = useLearning() as unknown as {
    themePreference?: 'light' | 'dark' | 'system';
    setThemePreference?: (pref: 'light' | 'dark') => void;
    language?: AppLanguage;
    setLanguage?: (lang: AppLanguage) => void;
  };

  const activeTheme: 'light' | 'dark' =
    store.themePreference === 'dark' ? 'dark' : 'light';
  const activeLanguage: AppLanguage = store.language === 'ur-en' ? 'ur-en' : 'en';

  const primaryTextColor =
    (theme as AppTheme & { primaryText?: string }).primaryText ?? '#FFFFFF';

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.bg }}
      contentContainerStyle={styles.container}
    >
      <Text style={[styles.heading, { color: theme.text }]}>Settings</Text>

      {/* Theme: Light / Dark */}
      <View
        style={[
          styles.card,
          { backgroundColor: theme.surface, borderColor: theme.border },
        ]}
      >
        <View style={styles.cardHeader}>
          <Ionicons name="contrast-outline" size={20} color={theme.primary} />
          <Text style={[styles.cardTitle, { color: theme.text }]}>Appearance</Text>
        </View>
        <Text style={[styles.cardHint, { color: theme.textMuted }]}>
          Current theme: {activeTheme === 'dark' ? 'Dark' : 'Light'}
        </Text>

        <View style={styles.optionRow}>
          {(
            [
              { key: 'light', label: 'Light', icon: 'sunny-outline' },
              { key: 'dark', label: 'Dark', icon: 'moon-outline' },
            ] as const
          ).map((item) => {
            const selected = activeTheme === item.key;
            return (
              <Pressable
                key={item.key}
                onPress={() => store.setThemePreference?.(item.key)}
                style={[
                  styles.optionBtn,
                  {
                    backgroundColor: selected ? theme.primary : theme.surfaceAlt,
                    borderColor: selected ? theme.primary : theme.border,
                  },
                ]}
              >
                <Ionicons
                  name={item.icon}
                  size={18}
                  color={selected ? primaryTextColor : theme.textMuted}
                />
                <Text
                  style={[
                    styles.optionLabel,
                    { color: selected ? primaryTextColor : theme.text },
                  ]}
                >
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      {/* Language */}
      <View
        style={[
          styles.card,
          { backgroundColor: theme.surface, borderColor: theme.border },
        ]}
      >
        <View style={styles.cardHeader}>
          <Ionicons name="language-outline" size={20} color={theme.primary} />
          <Text style={[styles.cardTitle, { color: theme.text }]}>Language</Text>
        </View>
        <Text style={[styles.cardHint, { color: theme.textMuted }]}>
          Selected: {activeLanguage === 'ur-en' ? 'Urdu / English' : 'English'}
        </Text>

        <View style={styles.optionRow}>
          {(
            [
              { key: 'en', label: 'English' },
              { key: 'ur-en', label: 'Urdu / English' },
            ] as const
          ).map((item) => {
            const selected = activeLanguage === item.key;
            return (
              <Pressable
                key={item.key}
                onPress={() => store.setLanguage?.(item.key)}
                style={[
                  styles.optionBtn,
                  {
                    backgroundColor: selected ? theme.primary : theme.surfaceAlt,
                    borderColor: selected ? theme.primary : theme.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.optionLabel,
                    { color: selected ? primaryTextColor : theme.text },
                  ]}
                >
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 18, gap: 16 },
  heading: { fontSize: 28, fontWeight: '800', marginTop: 6 },
  card: { borderWidth: 1, borderRadius: 14, padding: 14, gap: 10 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  cardTitle: { fontSize: 17, fontWeight: '800' },
  cardHint: { fontSize: 13, fontWeight: '600' },
  optionRow: { flexDirection: 'row', gap: 10, marginTop: 2 },
  optionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 13,
    borderRadius: 12,
    borderWidth: 1,
  },
  optionLabel: { fontSize: 14, fontWeight: '700' },
});