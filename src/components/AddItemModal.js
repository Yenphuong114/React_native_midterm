import React, { useState, useEffect } from "react";
import {
  Modal,
  View,
  TextInput,
  Button,
  KeyboardAvoidingView,
  Platform,
  Text,
  TouchableOpacity,
  FlatList,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { loadData, saveData } from "../utils/storage";

export default function AddItemModal({ visible, onClose, onSave }) {
  const [name, setName] = useState("");
  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const loadHistory = async () => {
      const h = await loadData("history");
      setHistory(h || []);
    };
    loadHistory();
  }, []);

  const saveItem = async () => {
    onSave({ name, date });
    // cập nhật history cho AutoComplete
    const newHistory = history.includes(name) ? history : [...history, name];
    setHistory(newHistory);
    await saveData("history", newHistory);
    setName("");
    setDate(new Date());
    onClose();
  };

  const filteredHistory = history.filter((h) =>
    h.toLowerCase().includes(name.toLowerCase())
  );

  return (
    <Modal visible={visible} animationType="slide" transparent={false}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1, padding: 20, justifyContent: "center" }}
      >
        <TextInput
          placeholder="Tên mặt hàng"
          value={name}
          onChangeText={setName}
          style={{
            borderWidth: 1,
            borderColor: "#00BFFF",
            borderRadius: 8,
            padding: 10,
            marginBottom: 10,
          }}
        />

        {/* AutoComplete */}
        {filteredHistory.length > 0 && (
          <FlatList
            data={filteredHistory}
            keyExtractor={(item, idx) => idx.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity onPress={() => setName(item)}>
                <Text
                  style={{
                    padding: 5,
                    color: "#555",
                    backgroundColor: "#eee",
                    marginBottom: 2,
                  }}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            )}
          />
        )}

        <TouchableOpacity
          onPress={() => setShowPicker(true)}
          style={{
            padding: 10,
            borderWidth: 1,
            borderColor: "#00BFFF",
            borderRadius: 8,
            marginBottom: 20,
          }}
        >
          <Text>Chọn ngày: {date.toLocaleDateString()}</Text>
        </TouchableOpacity>

        {showPicker && (
          <DateTimePicker
            value={date}
            mode="date"
            display="default"
            onChange={(e, d) => {
              setShowPicker(false);
              if (d) setDate(d);
            }}
          />
        )}

        <Button title="Lưu" onPress={saveItem} />
        <Button title="Đóng" onPress={onClose} />
      </KeyboardAvoidingView>
    </Modal>
  );
}