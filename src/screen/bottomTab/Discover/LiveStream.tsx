import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  TextInput,
  Image,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Keyboard,
  TouchableWithoutFeedback,
} from "react-native";
import { ImageIndex } from "../../../theme/ImageIndex";
import { Color } from "../../../theme/Colors";
import PremiumModal from "../../../Modals/PremiumModal";
import GiftModal from "../../../Modals/GiftModal";

export default function LiveStream() {
  const [message, setMessage] = useState("");
        const [isPremiumVisible, setPremiumVisible] = useState(false);

  const [messages, setMessages] = useState([
    { id: "1", user: "karenne", text: "Hey!! nice fun, you’re cool.." },
    { id: "2", user: "karenne", text: "wowww!!! are you... lets connect together" },
  ]);
    const [giftVisible, setGiftVisible] = useState(false);
  
 const giftModalOpen = () => {
    setGiftVisible(true)
  }


    useEffect(()=> {
      setPremiumVisible(true)
    }, [])

  const sendMessage = () => {
    if (message.trim() === "") return;
    const newMsg = { id: Date.now().toString(), user: "You", text: message };
    setMessages((prev) => [...prev, newMsg]);
    setMessage(""); // clear input
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"} // ✅ keyboard adjust
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={{ flex: 1 }}>
          <ImageBackground
            source={ImageIndex.post1} // ✅ background image
            style={styles.background}
          >
            {/* Top Bar */}
            <View style={styles.topBar}>
              <View style={styles.profileContainer}>
                <Text style={styles.username}>Pandu_j</Text>
                <Image source={ImageIndex.userImg} style={styles.profilePic} />
              </View>

              <View style={styles.liveContainer}>
                <View style={styles.livePoint} />
                <Text style={styles.liveText}>Live</Text>

                <TouchableOpacity style={styles.viewMemberContainer}>
                  <Image source={ImageIndex.eyesImg} style={styles.eyesImg} />
                  <Text style={styles.liveText}>2</Text>
                </TouchableOpacity>

                <Image source={ImageIndex.close} style={styles.closeImg} />
              </View>
            </View>

            {/* Chat Messages (Scrollable) */}
            <ScrollView
              style={styles.chatContainer}
              contentContainerStyle={{ paddingBottom: 20 }}
              showsVerticalScrollIndicator={false}
            >
              {messages.map((item) => (
                <View key={item.id} style={styles.chatBubble}>
                  <TouchableOpacity style={styles.usernameContainer}>
                    <Text style={styles.chatUser}>{item.user}</Text>
                  </TouchableOpacity>
                  <Text style={styles.chatMsg}>{item.text}</Text>
                </View>
              ))}
            </ScrollView>

<TouchableOpacity style={styles.gigtContainer} onPress={() => giftModalOpen()} >
    <Image source={ImageIndex.giftImg} style={styles.giftImg} resizeMode="contain" />
</TouchableOpacity>

            {/* Bottom Input & Send */}
            <View style={styles.bottomBar}>
              <TextInput
                value={message}
                onChangeText={setMessage}
                placeholder="Your message"
                placeholderTextColor="#ccc"
                style={styles.input}
                onSubmitEditing={sendMessage}
              />

              <TouchableOpacity onPress={sendMessage} style={styles.sendContainer}>
                <Image source={ImageIndex.send} style={styles.giftIcon} />
              </TouchableOpacity>
            </View>
          </ImageBackground>
               <PremiumModal
            visible={isPremiumVisible}
            onClose={() => setPremiumVisible(false)}
            onConfirm={() => {
              setPremiumVisible(false);
              console.log("Confirmed Premium!");
            }}
          />

               <GiftModal
          visible={giftVisible}
          onClose={() => setGiftVisible(false)}
          balance={120}

        />

        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: "cover",
  },
  topBar: {
    marginTop: 40,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  profileContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,1)",
    borderTopRightRadius: 20,
    borderBottomRightRadius: 20,
    paddingLeft: 12,
    paddingVertical: 5,
    left: 0,
    position: "relative",
  },
  profilePic: {
    width: 25,
    height: 25,
    borderRadius: 20,
    marginHorizontal: 14,
  },
  username: {
    color: "#000",
    fontSize: 12,
    fontWeight: "bold",
  },
  liveContainer: {
    flexDirection: "row",
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginRight: 20,
    justifyContent: "space-between",
    alignItems: "center",
  },
  closeImg: {
    height: 17,
    width: 17,
    resizeMode: "contain",
    tintColor: Color.white,
  },
  viewMemberContainer: {
    flexDirection: "row",
    height: 28,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Color.transLightblack,
    borderRadius: 6,
    marginHorizontal: 10,
    paddingHorizontal: 10,
  },
  eyesImg: {
    height: 12,
    width: 12,
    resizeMode: "contain",
    tintColor: Color.white,
    marginRight: 2,
  },
  livePoint: {
    height: 10,
    width: 10,
    borderRadius: 8,
    backgroundColor: Color.red,
  },
  liveText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
    marginLeft: 8,
  },
  chatContainer: {
    position: "absolute",
    bottom: 120,
    left: 20,
    right: 20,
    maxHeight: "50%",
  },
  chatBubble: {
    borderRadius: 15,
    padding: 10,
    marginVertical: 5,
    maxWidth: "75%",
  },
  usernameContainer: {
    width: 115,
    height: 35,
    borderRadius: 20,
    backgroundColor: Color.yellowLight,
    alignItems: "center",
    justifyContent: "center",
  },
  chatUser: {
    color: Color.white,
    fontWeight: "bold",
  },
  chatMsg: {
    color: "#fff",
    fontSize: 13,
    marginLeft: 12,
  },
  gigtContainer:{
    backgroundColor:Color.transWhite,
    justifyContent:'center',
    alignItems:'center',
    height:50,
    width:50,
    borderRadius:25,
    bottom:130,
    right:40,
  position:'absolute',
  },
  giftImg:{
    height:40,
    width:40,
  },
  bottomBar: {
    position: "absolute",
    bottom: 20,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    width: "90%",
    alignSelf: "center",
  },
  input: {
    flex: 1,
    backgroundColor: Color.chatTrasparent,
    borderRadius: 15,
    paddingHorizontal: 15,
    color: "#fff",
    borderWidth: 1,
    borderColor: Color.white,
    marginRight: 10,
    height: 50,
  },
  giftIcon: {
    width: 20,
    height: 20,
    tintColor: Color.white,
  },
  sendContainer: {
    height: 50,
    width: 50,
    borderWidth: 1,
    borderRadius: 15,
    borderColor: Color.white,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Color.chatTrasparent,
  },
});


