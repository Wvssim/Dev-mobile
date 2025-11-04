import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Alert,
} from "react-native";

export default function CardItem({ title, description, image, url }) {
  const handlePress = async () => {
    if (!url) return; // pas d'URL → rien faire
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        Linking.openURL(url);
      } else {
        Alert.alert("Erreur", "Impossible d’ouvrir ce lien : " + url);
      }
    } catch (err) {
      console.error("Erreur ouverture URL :", err);
    }
  };

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={handlePress}
    >
      <Image source={{ uri: image }} style={styles.cover} resizeMode="cover" />
      <View style={styles.body}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.desc}>{description}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 16,
    elevation: 3, // ombre Android
    shadowColor: "#000", // ombre iOS
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
  },
  cover: {
    width: "100%",
    height: 150,
  },
  body: {
    padding: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 6,
    color: "#333",
  },
  desc: {
    color: "#555",
    lineHeight: 20,
  },
});
