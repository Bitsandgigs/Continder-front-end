import React, { useState } from "react";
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

const HistoryCall = () => {
  const [activeTab, setActiveTab] = useState("All");
const navigation = useNavigation();
  const data = [
    { id: "1", name: "Sarah G.", status: "Missed Call" },
    { id: "2", name: "Sarah G.", status: "Random Match" },
    { id: "3", name: "Sarah G.", status: "Missed Call" },
    { id: "4", name: "Sarah G.", status: "Random Match" },
    { id: "5", name: "Sarah G.", status: "Missed Call" },
    { id: "6", name: "Sarah G.", status: "Random Match" },
  ];

  const filteredData =
    activeTab === "All"
      ? data
      : data.filter((item) => item.status === "Missed Call");

  const renderItem = ({ item }: any) => (
    <TouchableOpacity style={styles.card} onPress={()=> navigation.navigate('NotificationScreen')} >
      <View style={styles.profileRow}>
        <Image
          source={ImageIndex.messageUser}
          style={styles.avatar}
        />
        <View>
          <Text style={styles.name}>{item.name}</Text>
          <Text
            style={[
              styles.status,
              item.status === "Missed Call" && { color: "red" },
            ]}
          >
            {item.status}
          </Text>
        </View>
      </View>
      <TouchableOpacity style={styles.videoBtn}>
        <Image source={ImageIndex.videoCameraImg} style={styles.videoIcon} />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <LinearGradient colors={["#ffe6ec", "#ffd6e8"]} style={styles.container}>
      {/* Tabs */}
      <View style={styles.tabRow}>
        <TouchableOpacity
          style={[
            styles.tab,
            activeTab === "All" ? styles.activeTab : styles.inactiveTab,
          ]}
          onPress={() => setActiveTab("All")}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "All" ? styles.activeTabText : styles.inactiveTabText,
            ]}
          >
            All
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.tab,
            activeTab === "Missed" ? styles.activeTab : styles.inactiveTab,
          ]}
          onPress={() => setActiveTab("Missed")}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "Missed"
                ? styles.activeTabText
                : styles.inactiveTabText,
            ]}
          >
            Missed
          </Text>
        </TouchableOpacity>
      </View>

      {/* Call List */}
      <FlatList
        data={filteredData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 15 }}
      />
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 , paddingTop:30,},
  tabRow: {
    flexDirection: "row",
    margin: 15,
    borderRadius: 10,
    height:60,
    justifyContent:'center',
    backgroundColor: "#fff",
    overflow: "hidden",
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: "center",
    justifyContent:'center',
  },
  activeTab: {
    backgroundColor: "#ff4d6d",
  },
  inactiveTab: {
    backgroundColor: "#fff",
  },
  tabText: {
    fontSize: 18,
    fontWeight: "800",
  },
  activeTabText: { color: "#fff" },
  inactiveTabText: { color: "#333" },

  card: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: Color.primaryMediuTrans,
    borderRadius: 15,
    padding: 12,
    height:55,
    marginBottom: 12,
  },
  profileRow: { flexDirection: "row", alignItems: "center" },
  avatar: { width: 40, height: 40, borderRadius: 50, marginRight: 10 },
  name: { fontSize: 15, fontWeight: "600", color: "#000" },
  status: { fontSize: 12, color: "#666" },
  videoBtn: {
    height:40,
    width:40,
    backgroundColor: "#ff4d6d",
    borderRadius: 50,
    justifyContent:'center',
    alignItems:'center',
    padding: 8,
  },
  videoIcon: { width: 20, height: 20, tintColor: "#fff" },
});

export default HistoryCall;
