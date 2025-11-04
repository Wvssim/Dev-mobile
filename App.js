import React from "react";
import { SafeAreaView, StyleSheet } from "react-native";
import { CardList } from "./components/CardList";

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <CardList />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
});
