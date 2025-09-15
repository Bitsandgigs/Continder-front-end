import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  StyleSheet,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { ImageIndex } from "../../../theme/ImageIndex";
import { Color } from "../../../theme/Colors";
import { useNavigation } from "@react-navigation/native";

const NotificationScreen = () => {
    const navigation  = useNavigation();
  const notifications = [
    {
      id: "1",
      title: "lorem Ipsum is simply dummy text",
      desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since.",
    },
    {
      id: "2",
      title: "lorem Ipsum is simply dummy text",
      desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since.",
    },
    {
      id: "3",
      title: "lorem Ipsum is simply dummy text",
      desc: `lorem ipsum is simply dummy text the printing and cutting industry. lorem ipsum has been the text ever. lorem ipsum is simply dummy text the printing and cutting industry. lorem ipsum has been the text ever.lorem ipsum is simply dummy text the printing and cutting industry. lorem ipsum has been the text ever.`,
    

    },
  ];

  const renderItem = ({ item }: any) => (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{item.title}</Text>
      <Text style={styles.cardDesc}>{item.desc}</Text>
    </View>
  );

  return (
    <LinearGradient colors={["#ffe6ec", "#ffd6e8"]} style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
         <TouchableOpacity 
                            style={styles.backButton} 
                            onPress={() => navigation.goBack()}
                          >
                            <Image 
                              style={styles.backArrow} 
                              source={ImageIndex.backArrow} 
                              resizeMode="contain" 
                            />
                          </TouchableOpacity>
        <Text style={styles.headerTitle}>Notification</Text>
        <View style={{ width: 40 }} /> 
      </View>

      {/* Notification List */}
      <FlatList
        data={notifications}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 15 }}
      />
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    // justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingVertical: 20,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  backIcon: { width: 18, height: 18, tintColor: "#ff4d6d" },
    
  headerTitle: { fontSize: 18, fontWeight: "700", color: "#000", justifyContent:'flex-start' ,marginLeft:20,},

  card: {
    backgroundColor: Color.primaryMediuTrans,
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    // elevation: 2, // android shadow
    // shadowColor: "#000", // ios shadow
    // shadowOpacity: 0.1,
    // shadowRadius: 3,
    // shadowOffset: { width: 0, height: 2 },
  },
  cardTitle: { fontSize: 12, fontWeight: "700", color: Color.primary, marginBottom: 6 },
  cardDesc: { fontSize: 12, color: "#444", lineHeight: 18 },
    backArrow: {
      height: 24,
      width: 24,
      tintColor: Color.primaryMedium,
    },
    backButton: {
      width: 50,
      height: 50,
      backgroundColor: Color.white,
      borderRadius: 20,
      justifyContent: 'center',
      alignItems: 'center',
      elevation: 2,
    //   marginLeft:20,
    },
});

export default NotificationScreen;
