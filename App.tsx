import { StatusBar } from "expo-status-bar";
import React from "react";
import { View, StyleSheet } from "react-native";
import ShoppingListScreen from "./screens/ShoppingListScreen";

export default function App(): React.ReactElement {
  return (
    <View style={styles.container}>
      <ShoppingListScreen />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
