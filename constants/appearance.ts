import AsyncStorage from "@react-native-async-storage/async-storage";
import { useSyncExternalStore } from "react";

export type AppearancePreference = "system" | "light" | "dark";
type AppearanceState = {
  preference: AppearancePreference;
  setPreference: (value: AppearancePreference) => void;
};
const listeners = new Set<() => void>();
let revision = 0;
let writes = Promise.resolve();
let state: AppearanceState = { preference: "system", setPreference };
const notify = () => listeners.forEach((listener) => listener());
function setPreference(preference: AppearancePreference) {
  revision += 1;
  state = { ...state, preference };
  notify();
  writes = writes
    .then(() => AsyncStorage.setItem("muzalo-appearance", preference))
    .catch((error) => {
      console.warn("Could not save appearance preference", error);
    });
}
// Do not let a slow storage read replace a choice already made this session.
void AsyncStorage.getItem("muzalo-appearance")
  .then((saved) => {
    if (revision === 0 && (saved === "light" || saved === "dark")) {
      state = { ...state, preference: saved };
      notify();
    }
  })
  .catch((error) =>
    console.warn("Could not restore appearance preference", error),
  );
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};
export function useAppearance<T>(selector: (value: AppearanceState) => T): T {
  return selector(
    useSyncExternalStore(
      subscribe,
      () => state,
      () => state,
    ),
  );
}
