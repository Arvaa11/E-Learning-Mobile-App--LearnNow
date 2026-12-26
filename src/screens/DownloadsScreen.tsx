import { FlatList, Text } from 'react-native';
import { DownloadRow, styles } from '../components/ui';
import { useDownloads } from '../store/downloads';

export function DownloadsScreen() {
  const items = useDownloads((s) => s.items);
  return (
    <FlatList
      style={styles.screen}
      contentContainerStyle={styles.list}
      data={Object.values(items)}
      keyExtractor={(d) => d.id}
      ListEmptyComponent={<Text style={styles.meta}>No downloads yet. Open a course and download a lesson.</Text>}
      renderItem={({ item }) => <DownloadRow id={item.id} title={item.title} />}
    />
  );
}
