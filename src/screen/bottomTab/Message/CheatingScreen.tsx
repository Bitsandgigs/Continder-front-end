import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  FlatList,
} from "react-native";
import { ImageIndex } from "../../../theme/ImageIndex"; // apne icons/images ke liye
import { Color } from "../../../theme/Colors"; // color constants
import PremiumModal from "../../../Modals/PremiumModal";

export default function ChatingScreen() {
  const [message, setMessage] = useState("");
      const [isPremiumVisible, setPremiumVisible] = useState(false);

  const [messages, setMessages] = useState([
    { id: "1", text: "Hi, thanks for supporting me today, really enjoyed video!", sender: "other" },
    { id: "2", text: "ok it’s okay, stay in top time ", sender: "me" },
  ]);


  useEffect(()=> {
      setPremiumVisible(true)
    }, [])

  const sendMessage = () => {
    if (message.trim() === "") return;
    const newMsg = {
      id: Date.now().toString(),
      text: message,
      sender: "me",
    };
    setMessages((prev) => [...prev, newMsg]);
    setMessage("");
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn}>
          <Text style={{ fontSize: 18 }}>←</Text>
        </TouchableOpacity>

        <View style={styles.userInfo}>
          <Image source={ImageIndex.userImg} style={styles.avatar} />
          <Text style={styles.userName}>Sarah ♡</Text>
        </View>

        <TouchableOpacity style={styles.videoBtn}>
          <Image source={ImageIndex.videoIcon} style={styles.videoIcon} />
        </TouchableOpacity>
      </View>

      {/* CHAT MESSAGES */}
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View
            style={[
              styles.messageBubble,
              item.sender === "me" ? styles.myMessage : styles.otherMessage,
            ]}
          >
            <Text
              style={[
                styles.messageText,
                item.sender === "me" ? { color: "#fff" } : { color: "#000" },
              ]}
            >
              {item.text}
            </Text>
          </View>
        )}
        contentContainerStyle={{ padding: 15 }}
      />

      {/* INPUT BOX */}
      <View style={styles.inputBar}>
        <TextInput
          value={message}
          onChangeText={setMessage}
          placeholder="Your message"
          placeholderTextColor="#999"
          style={styles.input}
        />
        <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
          <Text style={{ color: "#fff", fontSize: 18 }}>➤</Text>
        </TouchableOpacity>
      </View>
         <PremiumModal
  visible={isPremiumVisible}
  onClose={() => setPremiumVisible(false)}
  onConfirm={() => {
    setPremiumVisible(false);
    console.log("Confirmed Premium!");
  }}
/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffe6ef", // light pink bg
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    backgroundColor: "#fff",
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    elevation: 2,
  },
  backBtn: {
    padding: 8,
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginLeft: 10,
  },
  avatar: {
    width: 35,
    height: 35,
    borderRadius: 20,
    marginRight: 8,
  },
  userName: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#000",
  },
  videoBtn: {
    padding: 8,
  },
  videoIcon: {
    width: 24,
    height: 24,
    tintColor: "#ff0066",
  },

  // Chat bubbles
  messageBubble: {
    maxWidth: "70%",
    padding: 10,
    borderRadius: 12,
    marginVertical: 5,
  },
  myMessage: {
    backgroundColor: "#ff0066",
    alignSelf: "flex-end",
    borderTopRightRadius: 0,
  },
  otherMessage: {
    backgroundColor: "#ff99bb",
    alignSelf: "flex-start",
    borderTopLeftRadius: 0,
  },
  messageText: {
    fontSize: 14,
  },

  // Input Bar
  inputBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffd6e8",
    borderRadius: 25,
    paddingHorizontal: 15,
    margin: 12,
  },
  input: {
    flex: 1,
    height: 45,
    color: "#000",
  },
  sendBtn: {
    backgroundColor: "#ff0066",
    borderRadius: 20,
    padding: 8,
    marginLeft: 8,
    justifyContent: "center",
    alignItems: "center",
  },
});
