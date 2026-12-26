import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useDownloads } from '../store/downloads';
import * as Types from '../types';

const fallbackColors = {
  paper: '#FFFFFF',
  forest: '#0F2419',
  leaf: '#15803D',
  lime: '#DCFCE7',
  white: '#FFFFFF',
};

const colors = (Types as { colors?: typeof fallbackColors }).colors ?? fallbackColors;

export function Button({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && { opacity: 0.7 }]}
    >
      <Text style={styles.buttonText}>{label}</Text>
    </Pressable>
  );
}

export function DownloadRow({ id, title }: { id: string; title: string }) {
  const item = useDownloads((s) => s.items[id]);
  const { start, toggle, remove } = useDownloads.getState();
  const done = item?.progress === 100;
  return (
    <View style={styles.row}>
      <Text style={styles.title}>{title}</Text>
      {item && (
        <Text style={styles.meta}>
          {done ? 'Saved' : `${item.paused ? 'Paused' : 'Downloading'} ${item.progress}%`}
        </Text>
      )}
      {item && (
        <View style={styles.track}>
          <View style={[styles.fill, { width: `${item.progress}%` }]} />
        </View>
      )}
      <View style={styles.actions}>
        {!item && <Button label="Download" onPress={() => start(id, title)} />}
        {item && !done && <Button label={item.paused ? 'Resume' : 'Pause'} onPress={() => toggle(id)} />}
        {item && <Button label={done ? 'Delete' : 'Cancel'} onPress={() => remove(id)} />}
      </View>
    </View>
  );
}

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paper },
  list: { padding: 12 },
  picture: { width: '100%', height: 140 },
  tile: { padding: 6 },
  heading: { fontSize: 20, fontWeight: '800', color: colors.forest, marginHorizontal: 6, marginTop: 16 },
  chip: { borderWidth: 1, borderColor: colors.leaf, borderRadius: 22, paddingHorizontal: 16, minHeight: 44, justifyContent: 'center', margin: 4 },
  chipOn: { backgroundColor: colors.lime },
  badge: { alignSelf: 'flex-start', backgroundColor: colors.lime, color: colors.forest, paddingHorizontal: 8, borderRadius: 4, fontWeight: '700' },
  old: { textDecorationLine: 'line-through', fontWeight: '400', color: colors.leaf },
  video: { width: '100%', aspectRatio: 16 / 9, backgroundColor: colors.forest },
  cell: { flex: 1, padding: 6 },
  card: { backgroundColor: colors.white, borderRadius: 16, overflow: 'hidden', elevation: 3, shadowColor: colors.forest, shadowOpacity: 0.12, shadowRadius: 8, shadowOffset: { width: 0, height: 4 } },
  art: { height: 130, backgroundColor: colors.leaf, alignItems: 'center', justifyContent: 'center' },
  icon: { fontSize: 56 },
  body: { padding: 14, gap: 6 },
  title: { fontSize: 17, fontWeight: '700', color: colors.forest },
  meta: { color: colors.leaf },
  hero: { backgroundColor: colors.forest, padding: 24, margin: 6, borderRadius: 16, gap: 8 },
  heroText: { color: colors.paper, fontSize: 28, fontWeight: '800' },
  banner: { backgroundColor: colors.lime, padding: 10, textAlign: 'center', color: colors.forest },
  input: { backgroundColor: colors.white, borderRadius: 24, paddingHorizontal: 18, height: 48, margin: 6, color: colors.forest },
  button: { backgroundColor: colors.leaf, borderRadius: 24, paddingHorizontal: 18, minHeight: 44, justifyContent: 'center', alignItems: 'center' },
  buttonText: { color: colors.paper, fontWeight: '700' },
  row: { backgroundColor: colors.white, borderRadius: 12, padding: 14, marginBottom: 10, gap: 8 },
  actions: { flexDirection: 'row', gap: 8 },
  track: { height: 8, backgroundColor: colors.paper, borderRadius: 4, overflow: 'hidden' },
  fill: { height: 8, backgroundColor: colors.leaf },
});