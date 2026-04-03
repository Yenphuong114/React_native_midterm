import React, { createContext, useState, useEffect } from "react";
import { useColorScheme } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const ThemeContext = createContext();

const lightTheme = {
  background: "#fff",
  text: "#000",
  primary: "#00BFFF", // Sky Blue
};

const darkTheme = {
  background: "#121212",
  text: "#fff",
  primary: "#00BFFF",
};

export const ThemeProvider = ({ children }) => {
  const systemTheme = useColorScheme();
  const [mode, setMode] = useState(systemTheme || "light");

  useEffect(() => {
    const loadTheme = async () => {
      const saved = await AsyncStorage.getItem("theme");
      if (saved) setMode(saved);
    };
    loadTheme();
  }, []);

  const toggleTheme = async () => {
    const newMode = mode === "dark" ? "light" : "dark";
    setMode(newMode);
    await AsyncStorage.setItem("theme", newMode);
  };

  const theme = mode === "dark" ? darkTheme : lightTheme;

  return (
    <ThemeContext.Provider value={{ theme, mode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};