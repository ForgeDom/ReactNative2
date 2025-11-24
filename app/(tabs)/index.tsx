import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from "react-native";
import { Colors } from "../../constants/theme";

export default function App() {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [items, setItems] = useState<Array<{ id: string; title: string; desc: string; emoji: string }>>([]);

  const addItem = () => {
    if (title.trim() === "" || desc.trim() === "") return;

    const newItem = {
      id: Date.now().toString(),
      title,
      desc,
      emoji: title.toLowerCase().includes("season") || title.toLowerCase().includes("series")
        ? "📺"
        : "🎬",
    };

    setItems((prev) => [newItem, ...prev]);
    setTitle("");
    setDesc("");
  };

  const renderItem = ({ item }: { item: { id: string; title: string; desc: string; emoji: string } }) => (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>
        {item.emoji} {item.title}
      </Text>
      <Text style={styles.cardDesc}>{item.desc}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Моя колекція 🎥</Text>

      <TextInput
        style={styles.input}
        placeholder="Назва серіалу/фільму"
        placeholderTextColor={Colors.cool.accentText}
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={styles.input}
        placeholder="Короткий опис"
        placeholderTextColor={Colors.cool.accentText}
        value={desc}
        onChangeText={setDesc}
      />

      <TouchableOpacity style={styles.button} onPress={addItem}>
        <Text style={styles.buttonText}>Додати</Text>
      </TouchableOpacity>

      <Text style={styles.count}>Додано: {items.length}</Text>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        style={{ width: "100%" }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 80,
    paddingHorizontal: 20,
    backgroundColor: Colors.cool.background,
    alignItems: "center",
  },
  header: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 20,
    color: Colors.cool.accentText,
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: Colors.cool.accent2,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 10,
    backgroundColor: Colors.cool.card,
    color: Colors.cool.text,
  },
  button: {
    backgroundColor: Colors.cool.accent,
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10,
    marginBottom: 20,
  },
  buttonText: {
    fontSize: 18,
    color: Colors.cool.background,
    fontWeight: "600",
  },
  count: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
    alignSelf: "flex-start",
    color: Colors.cool.accentText,
  },
  card: {
    backgroundColor: Colors.cool.card,
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 4,
    color: Colors.cool.accentText,
  },
  cardDesc: {
    fontSize: 15,
    color: Colors.cool.text,
  },
});
