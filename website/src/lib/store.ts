/** One shared state for every interactive part of the page. */
import { useSyncExternalStore } from "react";
import { initialState, type DemoState } from "./demo";

const initial = initialState();
let state = initial;
const listeners = new Set<() => void>();

export function update(change: (state: DemoState) => DemoState) {
  state = change(state);
  listeners.forEach((notify) => notify());
}

export const getState = () => state;

const subscribe = (notify: () => void) => {
  listeners.add(notify);
  return () => listeners.delete(notify);
};

export const useDemo = () => useSyncExternalStore(subscribe, getState, () => initial);
