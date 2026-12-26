import { DarkTheme, DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { Component, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, useColorScheme, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { MainShell } from './src/navigation/MainShell.tsx';
import { CourseDetailScreen } from './src/screens/CourseDetailScreen';
import { DownloadsScreen } from './src/screens/DownloadsScreen';
import { LessonScreen } from './src/screens/LessonScreen';
import { NotificationsScreen } from './src/screens/NotificationsScreen';
import { useLearning } from './src/store/learning';
import { resolveTheme, type AppTheme } from './src/theme';
import type { RootStackParams } from './src/types';
import { useColorScheme } from 'react-native';

const Stack = createNativeStackNavigator<RootStackParams>();

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class RootErrorBoundary extends Component<{ children: ReactNode; theme: AppTheme }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error?.message || 'Unexpected rendering error' };
  }

  render() {
    const { theme } = this.props;
    if (this.state.hasError) {
      return (
        <View style={[styles.errorContainer, { backgroundColor: theme.bg }]}>
          <Text style={[styles.errorTitle, { color: theme.text }]}>Something went wrong</Text>
          <Text style={[styles.errorBody, { color: theme.textMuted }]}>{this.state.message}</Text>
          <Pressable
            onPress={() => this.setState({ hasError: false, message: '' })}
            style={[styles.errorBtn, { backgroundColor: theme.primary }]}
          >
            <Text style={[styles.errorBtnText, { color: theme.primaryText }]}>Reload App</Text>
          </Pressable>
        </View>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const themePreference = useLearning((s) => s.themePreference);
  const systemScheme = useColorScheme() ?? 'light';
  const theme = resolveTheme(themePreference, systemScheme);
  const navTheme = resolveTheme(themePreference, systemScheme);

  const navigationTheme = navTheme.isDark
    ? {
        ...DarkTheme,
        colors: {
          ...DarkTheme.colors,
          background: navTheme.bg,
          card: navTheme.surface,
          text: navTheme.text,
          border: navTheme.border,
          primary: navTheme.primary,
        },
      }
    : {
        ...DefaultTheme,
        colors: {
          ...DefaultTheme.colors,
          background: navTheme.bg,
          card: navTheme.surface,
          text: navTheme.text,
          border: navTheme.border,
          primary: navTheme.primary,
        },
      };

  return (
    <SafeAreaProvider>
      <RootErrorBoundary theme={theme}>
        <StatusBar style={theme.isDark ? 'light' : 'dark'} />
        <NavigationContainer theme={navigationTheme}>
          <Stack.Navigator
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: theme.bg },
            }}
          >
            <Stack.Screen name="Main">
              {() => <MainShell theme={theme} />}
            </Stack.Screen>
            <Stack.Screen name="Course">
              {() => <CourseDetailScreen theme={theme} />}
            </Stack.Screen>
            <Stack.Screen name="Lesson">
              {() => <LessonScreen theme={theme} />}
            </Stack.Screen>
            <Stack.Screen name="Downloads">
              {() => <DownloadsScreen theme={theme} />}
            </Stack.Screen>
            <Stack.Screen name="Notifications">
              {() => <NotificationsScreen theme={theme} />}
            </Stack.Screen>
          </Stack.Navigator>
        </NavigationContainer>
      </RootErrorBoundary>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 12,
  },
  errorTitle: { fontSize: 20, fontWeight: '800' },
  errorBody: { fontSize: 14, textAlign: 'center' },
  errorBtn: { paddingHorizontal: 18, paddingVertical: 12, borderRadius: 10, marginTop: 4 },
  errorBtnText: { fontSize: 14, fontWeight: '700' },
});