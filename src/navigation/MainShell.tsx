import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useColorScheme } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ExploreScreen } from '../screens/ExploreScreen';
import { LearnTabScreen } from '../screens/LearnTabScreen';
import { SearchTabScreen } from '../screens/SearchTabScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { useLearning } from '../store/learning';
import { resolveTheme, type AppTheme } from '../theme';
import type { MainTabParams } from '../types';

const Tab = createBottomTabNavigator<MainTabParams>();

<<<<<<< HEAD
export function MainShell({ theme: propTheme }: { theme?: AppTheme }) {
  const insets = useSafeAreaInsets();
  const themePreference = useLearning((s) => s.themePreference);
  const systemScheme = useColorScheme() ?? 'light';
  const theme = propTheme ?? resolveTheme(themePreference, systemScheme);
=======
export function MainShell({ theme: _propTheme }: { theme?: AppTheme }) {
  const insets = useSafeAreaInsets();
  const themePreference = useLearning((s) => s.themePreference);
  const systemScheme = useColorScheme() ?? 'light';
  const theme = resolveTheme(themePreference, systemScheme);

  const bottomPad = Math.max(insets.bottom, 6);
>>>>>>> a6e3505 (Update mobile app)

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: theme.textMuted,
        tabBarStyle: {
          backgroundColor: theme.tabBg,
          borderTopColor: theme.border,
          borderTopWidth: 1,
<<<<<<< HEAD
          height: 58 + Math.max(insets.bottom, 6),
          paddingBottom: Math.max(insets.bottom, 6),
=======
          height: 58 + bottomPad,
          paddingBottom: bottomPad,
>>>>>>> a6e3505 (Update mobile app)
          paddingTop: 6,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '700',
        },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'compass-outline';
          if (route.name === 'Explore') {
            iconName = focused ? 'compass' : 'compass-outline';
          } else if (route.name === 'Learn') {
            iconName = focused ? 'book' : 'book-outline';
          } else if (route.name === 'Search') {
            iconName = focused ? 'search' : 'search-outline';
          } else if (route.name === 'Settings') {
            iconName = focused ? 'settings' : 'settings-outline';
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
<<<<<<< HEAD
      <Tab.Screen name="Explore">{() => <ExploreScreen theme={theme} />}</Tab.Screen>
      <Tab.Screen name="Learn">{() => <LearnTabScreen theme={theme} />}</Tab.Screen>
      <Tab.Screen name="Search">{() => <SearchTabScreen theme={theme} />}</Tab.Screen>
      <Tab.Screen name="Settings">{() => <SettingsScreen theme={theme} />}</Tab.Screen>
=======
      <Tab.Screen name="Explore">
        {() => <ExploreScreen theme={theme} />}
      </Tab.Screen>
      <Tab.Screen name="Learn">
        {() => <LearnTabScreen theme={theme} />}
      </Tab.Screen>
      <Tab.Screen name="Search">
        {() => <SearchTabScreen theme={theme} />}
      </Tab.Screen>
      <Tab.Screen name="Settings">
        {() => <SettingsScreen theme={theme} />}
      </Tab.Screen>
>>>>>>> a6e3505 (Update mobile app)
    </Tab.Navigator>
  );
}