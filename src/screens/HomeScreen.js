import React, { useState, useEffect, useContext } from "react";
import {
  View,
  FlatList,
  RefreshControl,
  TouchableOpacity,
  Text,
  ActivityIndicator,
  Modal,
} from "react-native";
import { ThemeContext } from "../context/ThemeContext";
import { LanguageContext } from "../context/LanguageContext";
import { loadData, saveData } from "../utils/storage";
import ItemCard from "../components/ItemCard";
import AddItemModal from "../components/AddItemModal";
import ItemDetailModal from "./ItemDetailModal";

export default function HomeScreen() {
  const { theme } = useContext(ThemeContext);
  const { t } = useContext(LanguageContext);

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [tab, setTab] = useState("all"); // all / expiring

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    setLoading(true);
    const data = await loadData("items");
    setItems(data || []);
    setLoading(false);
  };

  const addItem = async (item) => {
    const newItems = [...items, item];
    setItems(newItems);
    await saveData("items", newItems);
  };

  const filteredItems =
    tab === "expiring"
      ? items.filter(
          (i) =>
            (new Date(i.date) - new Date()) / (1000 * 60 * 60 * 24) <= 3
        )
      : items;

  if (loading)
    return <ActivityIndicator size="large" color={theme.primary} style={{ flex: 1 }} />;

  return (
    <View style={{ flex: 1, backgroundColor: theme.background, padding: 10 }}>
      {/* Tab selector */}
      <View style={{ flexDirection: "row", marginBottom: 10 }}>
        {["all", "expiring"].map((key) => (
          <TouchableOpacity
            key={key}
            onPress={() => setTab(key)}
            style={{
              flex: 1,
              padding: 10,
              backgroundColor: tab === key ? theme.primary : "#ccc",
              marginHorizontal: 5,
              borderRadius: 8,
            }}
          >
            <Text style={{ textAlign: "center", color: "#fff" }}>{t(key)}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* FlatList Grid */}
      <FlatList
        data={filteredItems}
        keyExtractor={(item, index) => index.toString()}
        numColumns={2}
        renderItem={({ item }) => (
          <ItemCard
            item={item}
            theme={theme}
            onPress={() => setSelectedItem(item)}
          />
        )}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={fetchItems} />
        }
      />

      {/* Floating Action Button */}
      <TouchableOpacity
        onPress={() => setModalVisible(true)}
        style={{
          position: "absolute",
          bottom: 20,
          right: 20,
          backgroundColor: theme.primary,
          width: 60,
          height: 60,
          borderRadius: 30,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#fff", fontSize: 30 }}>+</Text>
      </TouchableOpacity>

      <AddItemModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSave={addItem}
      />

      {selectedItem && (
        <ItemDetailModal
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
        />
      )}
    </View>
  );
}