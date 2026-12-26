import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLearning } from '../store/learning';
import type { AppTheme } from '../theme';
import type { RootStackParams } from '../types';

export function ProfileTabScreen({ theme }: { theme: AppTheme }) {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParams>>();
  const { profile, certificates, setActiveTab } = useLearning();

  return (
    <View style={[styles.screen, { backgroundColor: theme.bg }]}>
      <View style={styles.topBar}>
        <Pressable accessibilityLabel="Open Settings" onPress={() => navigation.navigate('Settings')}>
          <Ionicons name="settings-outline" size={26} color={theme.text} />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <Text style={[styles.title, { color: theme.text }]}>Profile</Text>

        {profile.signedIn && (
          <View style={[styles.identityCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <Text style={[styles.name, { color: theme.text }]}>{profile.name}</Text>
            <Text style={[styles.legal, { color: theme.textMuted }]}>Legal name: {profile.legalName}</Text>
            <Text style={[styles.headline, { color: theme.text }]}>{profile.headline}</Text>
            <Text style={[styles.legal, { color: theme.textMuted }]}>{profile.location}</Text>
            <Pressable onPress={() => void Linking.openURL(profile.linkedin)}>
              <Text style={[styles.link, { color: theme.primary }]}>LinkedIn Profile</Text>
            </Pressable>
          </View>
        )}

        {certificates.length === 0 ? (
          <View style={styles.emptyWrap}>
            <View style={[styles.emptyArtwork, { backgroundColor: theme.pillActive }]}>
              <Ionicons name="ribbon-outline" size={56} color={theme.text} />
            </View>
            <Text style={[styles.emptyTitle, { color: theme.text }]}>
              That feeling of completion is just around the corner
            </Text>
            <Text style={[styles.emptySub, { color: theme.textMuted }]}>
              Your completed courses and certificates will be here.
            </Text>
            <Pressable
              onPress={() => setActiveTab('Explore')}
              style={[styles.cta, { backgroundColor: theme.primary }]}
            >
              <Text style={styles.ctaText}>Start learning now</Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.list}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Certificates, Research & Projects
            </Text>
            {certificates.map((item) => (
              <View key={item.id} style={[styles.certCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
                <View style={styles.rowBetween}>
                  <Text style={[styles.badge, { color: theme.primary, backgroundColor: theme.pillActive }]}>
                    {item.category}
                  </Text>
                  <Text style={[styles.legal, { color: theme.textMuted }]}>{item.date}</Text>
                </View>
                <Text style={[styles.certTitle, { color: theme.text }]}>{item.title}</Text>
                <Text style={[styles.legal, { color: theme.textMuted }]}>{item.issuer}</Text>
                <Text style={[styles.summary, { color: theme.text }]}>{item.summary}</Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  topBar: { flexDirection: 'row', justifyContent: 'flex-end', paddingHorizontal: 18, paddingTop: 14 },
  container: { padding: 18, paddingBottom: 36, gap: 16 },
  title: { fontSize: 30, fontWeight: '700' },
  identityCard: { borderWidth: 1, borderRadius: 16, padding: 16, gap: 6 },
  name: { fontSize: 20, fontWeight: '700' },
  legal: { fontSize: 13 },
  headline: { fontSize: 14, lineHeight: 20, marginTop: 2 },
  link: { fontSize: 14, fontWeight: '600', marginTop: 4 },
  emptyWrap: { alignItems: 'center', paddingVertical: 36, paddingHorizontal: 16, gap: 12 },
  emptyArtwork: { width: 112, height: 84, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  emptyTitle: { fontSize: 22, fontWeight: '700', textAlign: 'center' },
  emptySub: { fontSize: 15, textAlign: 'center' },
  cta: { marginTop: 8, height: 48, paddingHorizontal: 32, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  ctaText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  list: { gap: 12 },
  sectionTitle: { fontSize: 19, fontWeight: '700' },
  certCard: { borderWidth: 1, borderRadius: 14, padding: 14, gap: 6 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  badge: { fontSize: 12, fontWeight: '700', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6, overflow: 'hidden' },
  certTitle: { fontSize: 16, fontWeight: '700' },
  summary: { fontSize: 14, lineHeight: 20 },
});
