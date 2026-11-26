import { useState } from "react";

// como useState pero se guarda en localStorage
export const useLocalStorage = (key: string, defaultValue: string): [string, (v: string) => void] => {
  const [value, setValue] = useState(() => localStorage.getItem(key) ?? defaultValue);

  const save = (newValue: string) => {
    //si es vacio lo borro
    if (newValue) localStorage.setItem(key, newValue);
    else localStorage.removeItem(key);
    setValue(newValue);
  };

  return [value, save];
};
