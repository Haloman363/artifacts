import { useState } from "react";

// useState that survives reloads. Storage can throw or be empty (private mode).
export function useStored(key, initial) {
  const read = () => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? initial;
    } catch {
      return initial;
    }
  };
  const [state, setState] = useState(() => ({ key, value: read() }));
  const value = state.key === key ? state.value : read();
  const set = (v) => {
    setState({ key, value: v });
    try {
      localStorage.setItem(key, JSON.stringify(v));
    } catch { /* keep in memory */ }
  };
  return [value, set];
}
