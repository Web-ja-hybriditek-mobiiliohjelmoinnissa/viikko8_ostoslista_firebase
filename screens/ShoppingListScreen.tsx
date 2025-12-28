import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  FlatList,
  Pressable,
} from "react-native";
import useShoppingList from "../hooks/useShoppingList";
import type { ShoppingItem } from "../types/ShoppingItem";

export default function ShoppingListScreen(): React.ReactElement {
  const { items, loading, add, remove, toggle } = useShoppingList();
  const [text, setText] = useState<string>("");

  async function handleAdd(): Promise<void> {
    if (!text.trim()) return;
    await add(text);
    setText("");
  }

  function renderItem({ item }: { item: ShoppingItem }) {
    return (
      <View style={styles.row}>
        <Pressable
          style={styles.itemArea}
          onPress={() => toggle(item.id, item.purchased)}
        >
          <Text style={item.purchased ? styles.purchasedText : styles.text}>
            {item.text}
          </Text>
        </Pressable>
        <Button title="Delete" onPress={() => remove(item.id)} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.form}>
        <TextInput
          placeholder="Add item..."
          value={text}
          onChangeText={setText}
          style={styles.input}
        />
        <Button title="Add" onPress={handleAdd} />
      </View>

      {loading ? <Text>Loading...</Text> : null}

      <FlatList
        data={items}
        keyExtractor={(i) => i.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 16,
    marginTop: 40,
  },
  form: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 12,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 6,
  },
  list: {
    paddingBottom: 16,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 6,
  },
  itemArea: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 6,
  },
  text: {
    fontSize: 16,
  },
  purchasedText: {
    fontSize: 16,
    opacity: 0.5,
    textDecorationLine: "line-through",
  },
});
