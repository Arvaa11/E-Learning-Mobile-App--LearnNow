import { create } from 'zustand';

export interface DownloadItem {
  id: string;
  title: string;
  progress: number;
  paused: boolean;
}

interface DownloadsState {
  items: Record<string, DownloadItem>;
  start: (id: string, title: string) => void;
  toggle: (id: string) => void;
  remove: (id: string) => void;
  tick: () => void;
}

export const useDownloads = create<DownloadsState>((set) => ({
  items: {},
  start: (id, title) =>
    set((s) => ({
      items: { ...s.items, [id]: { id, title, progress: 5, paused: false } },
    })),
  toggle: (id) =>
    set((s) => {
      const cur = s.items[id];
      if (!cur) return s;
      return { items: { ...s.items, [id]: { ...cur, paused: !cur.paused } } };
    }),
  remove: (id) =>
    set((s) => {
      const next = { ...s.items };
      delete next[id];
      return { items: next };
    }),
  tick: () =>
    set((s) => {
      const next: Record<string, DownloadItem> = {};
      for (const [k, v] of Object.entries(s.items)) {
        next[k] = v.paused || v.progress >= 100 ? v : { ...v, progress: Math.min(100, v.progress + 15) };
      }
      return { items: next };
    }),
}));
