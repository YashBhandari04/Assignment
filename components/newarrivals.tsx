import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { AntDesign } from "@expo/vector-icons";

const products = [
  {
    id: "1",
    name: "Two seater sofa bed",
    price: "$180",
    rating: 3.8,
    image: "https://imgs.search.brave.com/2I5nOVQ1XfBV9pnKZyR5Y21hkTyM6jUIarcNOyCnQV4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/Z3VsbW9oYXJsYW5l/LmNvbS91cGxvYWRz/L2d1bG1vaGFybGFu/ZS9wcm9kdWN0cy9m/cm9udC12aWV3LTI2/NzgxODMzMzU0MzY4/MThfbS5qcGc_dj01/OTE",
  },
  {
    id: "2",
    name: "Plastic coffee chair",
    price: "$123",
    rating: 4.2,
    image: "https://imgs.search.brave.com/2I5nOVQ1XfBV9pnKZyR5Y21hkTyM6jUIarcNOyCnQV4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/Z3VsbW9oYXJsYW5l/LmNvbS91cGxvYWRz/L2d1bG1vaGFybGFu/ZS9wcm9kdWN0cy9m/cm9udC12aWV3LTI2/NzgxODMzMzU0MzY4/MThfbS5qcGc_dj01/OTE",
  },
  {
    id: "3",
    name: "Wooden dining table",
    price: "$250",
    rating: 4.5,
    image: "https://imgs.search.brave.com/2I5nOVQ1XfBV9pnKZyR5Y21hkTyM6jUIarcNOyCnQV4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/Z3VsbW9oYXJsYW5l/LmNvbS91cGxvYWRz/L2d1bG1vaGFybGFu/ZS9wcm9kdWN0cy9m/cm9udC12aWV3LTI2/NzgxODMzMzU0MzY4/MThfbS5qcGc_dj01/OTE",
  },
  {
    id: "4",
    name: "Leather armchair",
    price: "$199",
    rating: 4.0,
    image: "https://imgs.search.brave.com/2I5nOVQ1XfBV9pnKZyR5Y21hkTyM6jUIarcNOyCnQV4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/Z3VsbW9oYXJsYW5l/LmNvbS91cGxvYWRz/L2d1bG1vaGFybGFu/ZS9wcm9kdWN0cy9m/cm9udC12aWV3LTI2/NzgxODMzMzU0MzY4/MThfbS5qcGc_dj01/OTE",
  },
];

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>New Arrivals</Text>
        <Text style={styles.viewAll}>View All ➜</Text>
      </View>
      <FlatList
        data={products}
        numColumns={2}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={styles.cardInfo}>
              <Text style={styles.productName}>{item.name}</Text>

              <View style={styles.ratingRow}>
                <AntDesign name="star" size={14} color="#F4A300" />
                <Text style={styles.ratingText}>{item.rating}</Text>
              </View>

              <View style={styles.bottomRow}>
                <Text style={styles.price}>{item.price}</Text>
                <TouchableOpacity style={styles.addButton}>
                  <AntDesign name="plus" size={18} color="#fff" />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 50,
    paddingHorizontal: 20,
    backgroundColor: "#fff",
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
  },
  viewAll: {
    fontSize: 14,
    color: "#007BFF",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    flex: 1,
    marginBottom: 15,
    marginHorizontal: 5,
    padding: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 4,
  },
  image: {
    width: "100%",
    height: 100,
    borderRadius: 10,
    resizeMode: "cover",
  },
  cardInfo: {
    marginTop: 8,
  },
  productName: {
    fontSize: 15,
    fontWeight: "600",
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 5,
  },
  ratingText: {
    marginLeft: 5,
    fontSize: 14,
    color: "#666",
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  price: {
    fontSize: 16,
    fontWeight: "700",
  },
  addButton: {
    backgroundColor: "#2E86DE",
    borderRadius: 20,
    padding: 6,
  },
});

