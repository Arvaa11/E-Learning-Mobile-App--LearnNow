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

interface MainShellProps {
  theme?: AppTheme;
}

export function MainShell({ theme: propTheme }: MainShellProps) {
  const insets = useSafeAreaInsets();
  const themePreference = useLearning((s) => s.themePreference);
  const systemScheme = useColorScheme() ?? 'light';
  const theme = propTheme ?? resolveTheme(themePreference, systemScheme);

  const bottomPad = Math.max(insets.bottom, 8);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: theme.textMuted,
        tabBarStyle: {
          backgroundColor: theme.tabBg ?? theme.surface,
          borderTopColor: theme.border,
          borderTopWidth: 1,
          height: 58 + bottomPad,
          paddingBottom: bottomPad,
          paddingTop: 6,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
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
      <Tab.Screen name="Explore" options={{ title: 'Explore' }}>
        {() => <ExploreScreen theme={theme} />}
      </Tab.Screen>
      <Tab.Screen name="Learn" options={{ title: 'My Courses' }}>
        {() => <LearnTabScreen theme={theme} />}
      </Tab.Screen>
      <Tab.Screen name="Search" options={{ title: 'Search' }}>
        {() => <SearchTabScreen theme={theme} />}
      </Tab.Screen>
      <Tab.Screen name="Settings" options={{ title: 'Settings' }}>
        {() => <SettingsScreen theme={theme} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}