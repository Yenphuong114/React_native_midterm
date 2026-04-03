import React from "react";
import { Modal, View, Text, Button, ScrollView, Share } from "react-native";

export default function ItemDetailModal({ item, onClose }) {
  const shareItem = async () => {
    try {
      await Share.share({
        message: `Mặt hàng: ${item.name}, Hạn: ${new Date(
          item.date
        ).toLocaleDateString()}`,
      });
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <Modal visible={true} animationType="slide">
      <ScrollView style={{ flex: 1, padding: 20 }}>
        <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 10 }}>
          {item.name}
        </Text>
        <Text style={{ marginBottom: 20 }}>
          Hạn: {new Date(item.date).toLocaleDateString()}
        </Text>
        <Button title="Chia sẻ danh sách" onPress={shareItem} />
        <Button title="Đóng" onPress={onClose} />
      </ScrollView>
    </Modal>
  );
}