import { useSyncExternalStore } from "react";

// The little state this site shares: the notices along the top. Kept as a
// tiny store with the same `useApp(selector)` shape the catalogue was written
// against, so its components did not have to change to move here.

export interface Toast {
  id: number;
  text: string;
}

interface State {
  toasts: Toast[];
  toast: (text: string) => void;
  dismissToast: (id: number) => void;
}

let seq = 0;
const listeners = new Set<() => void>();
let state: State = {
  toasts: [],
  toast: (text) => {
    const id = ++seq;
    set({ toasts: [...state.toasts.slice(-2), { id, text }] });
  },
  dismissToast: (id) => set({ toasts: state.toasts.filter((t) => t.id !== id) }),
};

function set(patch: Partial<State>) {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useApp<T>(select: (s: State) => T): T {
  return useSyncExternalStore(
    subscribe,
    () => select(state),
    () => select(state),
  );
}
