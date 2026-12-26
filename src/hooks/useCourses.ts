import NetInfo from '@react-native-community/netinfo';
import { useEffect, useState } from 'react';
import { LEARN_NOW_COURSES } from '../data/courses';
import type { Course } from '../types';

export function useCourses() {
  const [courses, setCourses] = useState<Course[]>(LEARN_NOW_COURSES);
  const [offline, setOffline] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    NetInfo.fetch()
      .then((state) => {
        if (!active) return;
        setOffline(!state.isConnected);
        setCourses(LEARN_NOW_COURSES);
        setError(false);
      })
      .catch(() => {
        if (!active) return;
        setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return { courses, offline, loading, error };
}
