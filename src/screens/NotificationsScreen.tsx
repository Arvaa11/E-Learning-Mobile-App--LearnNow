import * as Notifications from 'expo-notifications';
import { useCallback, useEffect, useState } from 'react';
import { Platform, ScrollView, Switch, Text, View } from 'react-native';
import { Button, styles } from '../components/ui';

export function NotificationsScreen() {
  const [granted, setGranted] = useState(false);
  const [list, setList] = useState<Notifications.NotificationRequest[]>([]);
  const daily = list.some((n) => n.identifier === 'daily');

  const refresh = useCallback(async () => {
    setGranted((await Notifications.getPermissionsAsync()).granted);
    setList(await Notifications.getAllScheduledNotificationsAsync());
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const allow = async () => {
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('reminders', {
        name: 'Reminders',
        importance: Notifications.AndroidImportance.DEFAULT,
      });
    }
    await Notifications.requestPermissionsAsync();
    await refresh();
  };

  const setDaily = async (on: boolean) => {
    if (on) {
      await Notifications.scheduleNotificationAsync({
        identifier: 'daily',
        content: { title: 'Time to learn', body: 'One lesson today.' },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DAILY,
          hour: 19,
          minute: 0,
          channelId: 'reminders',
        },
      });
    } else {
      await Notifications.cancelScheduledNotificationAsync('daily');
    }
    await refresh();
  };

  const test = () =>
    Notifications.scheduleNotificationAsync({
      content: { title: 'LearnNow', body: 'Your test reminder works.' },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: 5,
        channelId: 'reminders',
      },
    });

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.list}>
      {!granted ? (
        <View style={styles.row}>
          <Text style={styles.title}>Allow reminders to build a daily habit.</Text>
          <Button label="Allow notifications" onPress={allow} />
        </View>
      ) : (
        <>
          <View style={styles.row}>
            <Text style={styles.title}>Daily reminder at 7 pm</Text>
            <Switch accessibilityLabel="Daily reminder" value={daily} onValueChange={setDaily} />
          </View>
          <Button label="Send test in 5 seconds" onPress={test} />
          <Text style={styles.title}>Scheduled</Text>
          {list.map((n) => (
            <View key={n.identifier} style={styles.row}>
              <Text style={styles.title}>{n.content.title}</Text>
              <Text style={styles.meta}>{n.content.body}</Text>
            </View>
          ))}
        </>
      )}
    </ScrollView>
  );
}
