import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  FlatList,
  Image,
  Dimensions,
  TouchableOpacity,
} from "react-native";
import { Color } from "../../../theme/Colors";
import { ImageIndex } from "../../../theme/ImageIndex";
import LinearGradient from "react-native-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import PremiumModal from "../../../Modals/PremiumModal";
const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - 48) / 2;

const dummyData = Array(10).fill({
  id: Math.random().toString(),
  name: "Dubby",
  status: "Available",
  image: ImageIndex.post1,
});

const DiscoverScreen = () => {
    const navigation = useNavigation()
    
  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate("LiveStream")}
      activeOpacity={0.9}
    >
      {/* Background Image */}
      <Image source={item.image} style={styles.image} />

      {/* Top Right Live Badge */}
      <View style={styles.liveBadge}>
        <View style={styles.redDot} />
        <Text style={styles.liveText}>Live</Text>
      </View>

      {/* Gradient Overlay (Bottom Fade) */}
      <LinearGradient
        colors={["transparent", Color.primary]}
        style={styles.gradient}
      />

      {/* Bottom Text */}
      <View style={styles.textContainer}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.status}>{item.status}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>

    {/* <View style={styles.container}> */}
      {/* Search Bar */}
      <View style={styles.searchBar}>
        <Image style={styles.searchBarImg} source={ImageIndex.searchIcon}  />
        <TextInput
          placeholder="Search"
          placeholderTextColor="#535151ff"
          style={styles.input}
        />
      </View>

      {/* Grid List */}
      <FlatList
        data={dummyData}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
   

    {/* </View> */}
    </SafeAreaView>

  );
};

export default DiscoverScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:Color.primaryLight,
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  searchBar: {
    height: 50,
    width:'100%',
    flexDirection:'row',
    alignItems:'center',
    borderRadius: 25,
       backgroundColor:Color.searchBg,

    // justifyContent: "center",
    paddingHorizontal: 16,
    marginBottom: 20,
    shadowColor: "#725b5bff",
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 3,
    // zIndex:44,
  },
 searchBarImg:{
    height:24,
    width:24,
    marginRight:16,
    marginLeft:10,
 },
    input: {
    fontSize: 16,
    lineHeight:20,

    color: Color.black,
    width:'90%',

  },
  card: {
    width: CARD_WIDTH,
    height: 230,
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 16,
    backgroundColor: "#fff",
    elevation: 4, // shadow for android
    shadowColor: "#000", // shadow for iOS
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    borderWidth:2,
    borderColor:Color.textWhite,
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  liveBadge: {
    position: "absolute",
    top: 10,
    right: 10,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "transparent",
  },
  redDot: {
    height: 10,
    width: 10,
    borderRadius: 5,
    backgroundColor: Color.red,
    marginRight: 4,
  },
  liveText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#fff",
  },
  gradient: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: "40%",
  },
  textContainer: {
    position: "absolute",
    bottom: 22,
    left: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
  },
  status: {
    fontSize: 13,
    fontWeight: "400",
    color: "#fff",
    marginTop: 2,
  },




});
