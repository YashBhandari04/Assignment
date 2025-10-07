import React from "react";
import { StyleSheet, FlatList, View, Text, TouchableOpacity } from "react-native";

const Categories = () => {
  const categories = [
    { id: "1", name: "Sofas", icon: "🛋️" },
    { id: "2", name: "TV Unit", icon: "📺" },
    { id: "3", name: "Chair", icon: "🪑" },
    { id: "4", name: "Beds", icon: "🛏️" },
    { id: "5", name: "Tables", icon: "🪵" },
    { id: "6", name: "Lamps", icon: "💡" },
  ];

  return (
    <View style={styles.container}>
      <FlatList
        data={categories}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card}>
            <Text style={styles.icon}>{item.icon}</Text>
            <Text style={styles.name}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

export default Categories;

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    paddingHorizontal: 10,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  icon: {
    fontSize: 28,
  },
  name: {
    fontSize: 14,
    fontWeight: "600",
    marginTop: 6,
    color: "#333",
  },
});
