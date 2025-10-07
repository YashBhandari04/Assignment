import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import AntDesign from "@expo/vector-icons/AntDesign";
import Feather from "@expo/vector-icons/Feather";

const Header = () => {
  return (
    <View style={styles.container}>

      <TouchableOpacity>
        <AntDesign name="menu-fold" size={24} color="#333" />
      </TouchableOpacity>

      
      <View style={styles.centerContainer}>
    
        <Text style={styles.brandText}>Furni<span style={{color: "#FF7B00"}}>kraft</span></Text>
      </View>

     <View style={styles.icon} >
         <TouchableOpacity>
        <Feather name="search" size={24} color="black" />
      </TouchableOpacity>

      <TouchableOpacity>
        <Feather name="shopping-bag" size={22} color="#333" />
      </TouchableOpacity>
     </View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: "#fff",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  centerContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  logo: {
    width: 40,
    height: 40,
    borderRadius: 10,
    marginRight: 8,
  },

  brandText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#333",
  },
  icon:{
    flexDirection:'row',
    gap:20
  }
});
