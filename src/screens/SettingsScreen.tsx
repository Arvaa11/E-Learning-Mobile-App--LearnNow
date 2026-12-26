import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
<<<<<<< HEAD
import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, useColorScheme, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLearning } from '../store/learning';
import { resolveTheme, type AppTheme } from '../theme';
import type { AppLanguage, RootStackParams, ThemePreference } from '../types';

export function SettingsScreen({ theme: propTheme }: { theme?: AppTheme }) {
=======
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLearning } from '../store/learning';
import { LIGHT_THEME, type AppTheme } from '../theme';
import type { AppLanguage, RootStackParams, ThemePreference } from '../types';

export function SettingsScreen({ theme = LIGHT_THEME }: { theme?: AppTheme }) {
>>>>>>> a6e3505 (Update mobile app)
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParams>>();
  const insets = useSafeAreaInsets();

  const themePreference = useLearning((s) => s.themePreference);
  const setThemePreference = useLearning((s) => s.setThemePreference);
  const language = useLearning((s) => s.language);
  const setLanguage = useLearning((s) => s.setLanguage);
  const resetProgress = useLearning((s) => s.resetProgress);

  const systemScheme = useColorScheme() ?? 'light';
  const theme = propTheme ?? resolveTheme(themePreference, systemScheme);

  const [confirmingReset, setConfirmingReset] = useState(false);

  const executeReset = () => {
    resetProgress();
    setConfirmingReset(false);
    Alert.alert('Progress reset', 'Your course completions, quiz scores, and notes have been cleared.');
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.bg }}
      contentContainerStyle={[styles.container, { paddingTop: Math.max(insets.top, 12) + 18 }]}
    >
      <Text style={[styles.heading, { color: theme.text }]}>Settings</Text>

      <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
        <View style={styles.cardHeader}>
          <Ionicons name="folder-outline" size={20} color={theme.primary} />
          <Text style={[styles.cardTitle, { color: theme.text }]}>Library & Alerts</Text>
        </View>

        <Pressable
          onPress={() => navigation.navigate('Downloads')}
          style={[styles.navRow, { backgroundColor: theme.surfaceAlt, borderColor: theme.border }]}
        >
          <Ionicons name="download-outline" size={18} color={theme.primary} />
          <Text style={[styles.navRowLabel, { color: theme.text }]}>Downloads</Text>
          <Ionicons name="chevron-forward" size={18} color={theme.textMuted} />
        </Pressable>

        <Pressable
          onPress={() => navigation.navigate('Notifications')}
          style={[styles.navRow, { backgroundColor: theme.surfaceAlt, borderColor: theme.border }]}
        >
          <Ionicons name="notifications-outline" size={18} color={theme.primary} />
          <Text style={[styles.navRowLabel, { color: theme.text }]}>Notifications</Text>
          <Ionicons name="chevron-forward" size={18} color={theme.textMuted} />
        </Pressable>
      </View>

      <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
        <View style={styles.cardHeader}>
          <Ionicons name="contrast-outline" size={20} color={theme.primary} />
          <Text style={[styles.cardTitle, { color: theme.text }]}>Appearance</Text>
        </View>
        <Text style={[styles.cardHint, { color: theme.textMuted }]}>
          Active mode: {theme.isDark ? 'Dark' : 'Light'} ({themePreference})
        </Text>

        <View style={styles.optionRow}>
          {(
            [
              { key: 'system', label: 'System', icon: 'phone-portrait-outline' },
              { key: 'light', label: 'Light', icon: 'sunny-outline' },
              { key: 'dark', label: 'Dark', icon: 'moon-outline' },
            ] as { key: ThemePreference; label: string; icon: keyof typeof Ionicons.glyphMap }[]
          ).map((item) => {
            const selected = themePreference === item.key;
            return (
              <Pressable
                key={item.key}
                onPress={() => setThemePreference(item.key)}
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
                  size={17}
                  color={selected ? theme.primaryText : theme.textMuted}
                />
                <Text style={[styles.optionLabel, { color: selected ? theme.primaryText : theme.text }]}>
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
        <View style={styles.cardHeader}>
          <Ionicons name="language-outline" size={20} color={theme.primary} />
          <Text style={[styles.cardTitle, { color: theme.text }]}>Language</Text>
        </View>
        <Text style={[styles.cardHint, { color: theme.textMuted }]}>
          Selected: {language === 'ur-en' ? 'Urdu / English' : 'English'}
        </Text>

        <View style={styles.optionRow}>
          {(
            [
              { key: 'en', label: 'English' },
              { key: 'ur-en', label: 'Urdu / English' },
            ] as { key: AppLanguage; label: string }[]
          ).map((item) => {
            const selected = language === item.key;
            return (
              <Pressable
                key={item.key}
                onPress={() => setLanguage(item.key)}
                style={[
                  styles.optionBtn,
                  {
                    backgroundColor: selected ? theme.primary : theme.surfaceAlt,
                    borderColor: selected ? theme.primary : theme.border,
                  },
                ]}
              >
                <Text style={[styles.optionLabel, { color: selected ? theme.primaryText : theme.text }]}>
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
        <View style={styles.cardHeader}>
          <Ionicons name="refresh-outline" size={20} color={theme.primary} />
          <Text style={[styles.cardTitle, { color: theme.text }]}>Learning Data</Text>
        </View>
        <Text style={[styles.cardHint, { color: theme.textMuted }]}>
          Clear completed lessons, quiz scores, enrollments, and timestamped notes.
        </Text>

        {!confirmingReset ? (
          <Pressable
            onPress={() => setConfirmingReset(true)}
            style={[styles.resetBtn, { backgroundColor: theme.surfaceAlt, borderColor: theme.border }]}
          >
            <Ionicons name="trash-outline" size={18} color={theme.text} />
            <Text style={[styles.resetBtnText, { color: theme.text }]}>Reset Progress</Text>
          </Pressable>
        ) : (
          <View style={styles.confirmRow}>
            <Pressable
              onPress={() => setConfirmingReset(false)}
              style={[styles.confirmCancelBtn, { backgroundColor: theme.surfaceAlt, borderColor: theme.border }]}
            >
              <Text style={[styles.optionLabel, { color: theme.text }]}>Cancel</Text>
            </Pressable>
            <Pressable
              onPress={executeReset}
              style={[styles.confirmDangerBtn, { backgroundColor: theme.primary }]}
            >
              <Text style={[styles.optionLabel, { color: theme.primaryText }]}>Confirm Reset</Text>
            </Pressable>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 18, paddingBottom: 36, gap: 16 },
  heading: { fontSize: 28, fontWeight: '800' },
  card: { borderWidth: 1, borderRadius: 14, padding: 14, gap: 10 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  cardTitle: { fontSize: 17, fontWeight: '800' },
  cardHint: { fontSize: 13, fontWeight: '600' },
  navRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 13,
    borderRadius: 12,
    borderWidth: 1,
  },
  navRowLabel: { flex: 1, fontSize: 15, fontWeight: '700' },
<<<<<<< HEAD
  optionRow: { flexDirection: 'row', gap: 8, marginTop: 2 },
=======
  optionRow: { flexDirection: 'row', gap: 10, marginTop: 2 },
>>>>>>> a6e3505 (Update mobile app)
  optionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
    paddingHorizontal: 6,
    borderRadius: 12,
    borderWidth: 1,
  },
  optionLabel: { fontSize: 13, fontWeight: '700' },
  resetBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 13,
    borderRadius: 12,
    borderWidth: 1,
    marginTop: 2,
  },
  resetBtnText: { fontSize: 14, fontWeight: '700' },
  confirmRow: { flexDirection: 'row', gap: 10, marginTop: 2 },
  confirmCancelBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    borderRadius: 12,
    borderWidth: 1,
  },
  confirmDangerBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    borderRadius: 12,
  },
});