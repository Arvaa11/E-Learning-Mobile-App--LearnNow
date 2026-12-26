import { NavigationContainer, DarkTheme as NavDark, DefaultTheme as NavLight } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as Notifications from 'expo-notifications';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { SafeAreaView } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { BottomTabBar } from './src/components/BottomTabBar';
import { CourseScreen } from './src/screens/CourseScreen';
import { DownloadsScreen } from './src/screens/DownloadsScreen';
import { ExploreScreen } from './src/screens/ExploreScreen';
import { LearnTabScreen } from './src/screens/LearnTabScreen';
import { LessonScreen } from './src/screens/LessonScreen';
import { NotificationsScreen } from './src/screens/NotificationsScreen';
import { SearchTabScreen } from './src/screens/SearchTabScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';
import { useDownloads } from './src/store/downloads';
import { useLearning } from './src/store/learning';
import { resolveTheme } from './src/theme';
import type { RootStackParams } from './src/types';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

const Stack = createNativeStackNavigator<RootStackParams>();

function MainShell() {
  const { activeTab, setActiveTab, themePreference } = useLearning();
  const theme = resolveTheme(themePreference);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }}>
      {activeTab === 'Explore' && <ExploreScreen theme={theme} />}
      {activeTab === 'Learn' && <LearnTabScreen theme={theme} />}
      {activeTab === 'Search' && <SearchTabScreen theme={theme} />}
      {activeTab === 'Settings' && <SettingsScreen theme={theme} />}
      <BottomTabBar activeTab={activeTab} onSelect={setActiveTab} theme={theme} />
    </SafeAreaView>
  );
}

export default function App() {
  const themePreference = useLearning((s) => s.themePreference);
  const theme = resolveTheme(themePreference);

  useEffect(() => {
    const timer = setInterval(() => {
      const { items, tick } = useDownloads.getState();
      if (Object.values(items).some((d) => !d.paused && d.progress < 100)) tick();
    }, 500);
    return () => clearInterval(timer);
  }, []);

  const navTheme = {
    ...(theme.mode === 'dark' ? NavDark : NavLight),
    colors: {
      ...(theme.mode === 'dark' ? NavDark.colors : NavLight.colors),
      background: theme.bg,
      card: theme.surface,
      text: theme.text,
      border: theme.border,
      primary: theme.primary,
    },
  };

  return (
    <SafeAreaProvider>
      <GestureHandlerRootView style={{ flex: 1, backgroundColor: theme.bg }}>
        <NavigationContainer theme={navTheme}>
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Main" component={MainShell} />
            <Stack.Screen name="Course" component={CourseScreen} options={{ headerShown: true, title: 'Course' }} />
            <Stack.Screen name="Lesson" component={LessonScreen} options={{ headerShown: true, title: 'Lesson' }} />
            <Stack.Screen name="Downloads" component={DownloadsScreen} options={{ headerShown: true, title: 'Downloads' }} />
            <Stack.Screen
              name="Notifications"
              component={NotificationsScreen}
              options={{ headerShown: true, title: 'Notifications' }}
            />
            <Stack.Screen name="Settings" options={{ headerShown: true, title: 'Settings' }}>
              {(props) => <SettingsScreen {...props} theme={theme} />}
            </Stack.Screen>
          </Stack.Navigator>
        </NavigationContainer>
        <StatusBar style={theme.mode === 'dark' ? 'light' : 'dark'} />
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
}