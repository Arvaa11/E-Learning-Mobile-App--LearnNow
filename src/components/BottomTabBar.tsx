import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { TabKey } from '../store/learning';
import type { AppTheme } from '../theme';

const TAB_CONFIG: {
  key: TabKey;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  activeIcon: keyof typeof Ionicons.glyphMap;
}[] = [
  { key: 'Explore', label: 'Explore', icon: 'compass-outline', activeIcon: 'compass' },
  { key: 'Learn', label: 'Learn', icon: 'book-outline', activeIcon: 'book' },
  { key: 'Search', label: 'Search', icon: 'search-outline', activeIcon: 'search' },
  { key: 'Settings', label: 'Settings', icon: 'settings-outline', activeIcon: 'settings' },
];

export function BottomTabBar({
  activeTab,
  onSelect,
  theme,
}: {
  activeTab: TabKey;
  onSelect: (tab: TabKey) => void;
  theme: AppTheme;
}) {
  return (
    <View style={[styles.bar, { backgroundColor: theme.tabBg, borderTopColor: theme.border }]}>
      {TAB_CONFIG.map((tab) => {
        const focused = activeTab === tab.key;
        return (
          <Pressable
            key={tab.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: focused }}
            onPress={() => onSelect(tab.key)}
            style={styles.item}
          >
            <View style={[styles.pill, focused && { backgroundColor: theme.pillActive }]}>
              <Ionicons
                name={focused ? tab.activeIcon : tab.icon}
                size={21}
                color={focused ? theme.primary : theme.textMuted}
              />
            </View>
            <Text
              style={[
                styles.label,
                {
                  color: focused ? theme.primary : theme.textMuted,
                  fontWeight: focused ? '800' : '500',
                },
              ]}
            >
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    paddingTop: 10,
    paddingBottom: 14,
    paddingHorizontal: 8,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingHorizontal: 2,
  },
  pill: {
    width: 58,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 11,
  },
});