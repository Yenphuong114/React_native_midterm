import React from "react";
import { View, Text, TouchableOpacity } from "react-native";

export default function ItemCard({ item, theme, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        flex: 1,
        margin: 5,
        padding: 15,
        backgroundColor: theme.primary,
        borderRadius: 8,
      }}
    >
      <Text style={{ color: "#fff", fontWeight: "bold" }}>{item.name}</Text>
      <Text style={{ color: "#fff" }}>
        {new Date(item.date).toLocaleDateString()}
      </Text>
    </TouchableOpacity>
  );
}