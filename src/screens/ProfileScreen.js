import React, { useState, useEffect, useContext } from "react";
import { View, Text, TextInput, Button, Image } from "react-native";
import { ThemeContext } from "../context/ThemeContext";
import { loadData, saveData } from "../utils/storage";

export default function ProfileScreen() {
  const { theme } = useContext(ThemeContext);
  const [profile, setProfile] = useState({
    name: "Yến Phương",
    age: "20",
    studentId: "123456",
    hobby: "Shopping",
    goal: "Pass exam",
    avatar: "https://via.placeholder.com/100",
  });

  useEffect(() => {
    const loadProfile = async () => {
      const data = await loadData("profile");
      if (data) setProfile(data);
    };
    loadProfile();
  }, []);

  const saveProfile = async () => {
    await saveData("profile", profile);
    alert("Đã lưu thông tin!");
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: theme.background,
        padding: 20,
        alignItems: "center",
      }}
    >
      <Image
        source={{ uri: profile.avatar }}
        style={{ width: 100, height: 100, borderRadius: 50, marginBottom: 20 }}
      />
      {["name", "age", "studentId", "hobby", "goal"].map((key) => (
        <View key={key} style={{ width: "100%", marginBottom: 10 }}>
          <Text style={{ color: theme.text, marginBottom: 3 }}>{key}</Text>
          <TextInput
            value={profile[key]}
            onChangeText={(text) => setProfile({ ...profile, [key]: text })}
            style={{
              borderWidth: 1,
              borderColor: theme.primary,
              borderRadius: 8,
              padding: 10,
              color: theme.text,
            }}
          />
        </View>
      ))}
      <Button title="Lưu thông tin" onPress={saveProfile} color={theme.primary} />
    </View>
  );
}