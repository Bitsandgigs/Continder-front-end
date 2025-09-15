import React from "react";
import { View, TouchableOpacity, Image, StyleSheet } from "react-native";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { ImageIndex } from "../theme/ImageIndex"; // adjust path

const CustomTabBar = ({ state, descriptors, navigation }: BottomTabBarProps) => {
  return (
    <View style={styles.container}>
      {/* Left two icons */}
      {state.routes.slice(0, 2).map((route, index) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;

        return (
          <TouchableOpacity
            key={route.key}
            onPress={() => navigation.navigate(route.name)}
            style={styles.iconButton}
          >
            <Image
              source={
                index === 0 ? ImageIndex.location : ImageIndex.heart
              }
              style={[styles.icon, { tintColor: isFocused ? "#FF4D6D" : "#aaa" }]}
            />
          </TouchableOpacity>
        );
      })}

      {/* Floating Center Button */}
      <View style={styles.centerButtonWrapper}>
        <TouchableOpacity
          onPress={() => console.log("Call Button Pressed")}
          style={styles.centerButton}
        >
          <Image source={ImageIndex.closeImg} style={styles.callIcon} />
        </TouchableOpacity>
      </View>

      {/* Right two icons */}
      {state.routes.slice(2, 4).map((route, index) => {
        const routeIndex = index + 2;
        const { options } = descriptors[route.key];
        const isFocused = state.index === routeIndex;

        return (
          <TouchableOpacity
            key={route.key}
            onPress={() => navigation.navigate(route.name)}
            style={styles.iconButton}
          >
            <Image
              source={
                routeIndex === 2 ? ImageIndex.chat : ImageIndex.history
              }
              style={[styles.icon, { tintColor: isFocused ? "#FF4D6D" : "#aaa" }]}
            />
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 30,
    marginHorizontal: 20,
    marginBottom: 15,
    height: 60,
    justifyContent: "space-around",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 5,
  },
  iconButton: {
    flex: 1,
    alignItems: "center",
  },
  icon: {
    width: 24,
    height: 24,
    resizeMode: "contain",
  },
  centerButtonWrapper: {
    position: "absolute",
    alignSelf: "center",
    top: -25,
  },
  centerButton: {
    backgroundColor: "#E91E63",
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 3 },
    elevation: 6,
  },
  callIcon: {
    width: 28,
    height: 28,
    tintColor: "#fff",
  },
});

export default CustomTabBar;
