import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Inside LearnTabScreen:
const insets = useSafeAreaInsets();

return (
  <ScrollView
    style={{ flex: 1, backgroundColor: theme.bg }}
    contentContainerStyle={[
      styles.container,
      { paddingTop: Math.max(insets.top, 12) + 18 },
    ]}
  >