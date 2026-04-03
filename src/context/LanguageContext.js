import React, { createContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { translations } from "../utils/i18n";

export const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState("vi");

  useEffect(() => {
    const loadLang = async () => {
      const saved = await AsyncStorage.getItem("lang");
      if (saved) setLang(saved);
    };
    loadLang();
  }, []);

  const toggleLang = async () => {
    const newLang = lang === "vi" ? "en" : "vi";
    setLang(newLang);
    await AsyncStorage.setItem("lang", newLang);
  };

  const t = (key) => translations[lang][key] || key;

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};