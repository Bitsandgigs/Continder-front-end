import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  TextInput,
  FlatList,
  StyleSheet,
  Dimensions,
  Modal,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { ImageIndex } from "../../../theme/ImageIndex";
import { Color } from "../../../theme/Colors";
import { useNavigation } from "@react-navigation/native";
import PrivateCallModal from "../../../Modals/PrivateCallModal";

const { width } = Dimensions.get("window");

const VideoMsgScreen = () => {
    const navigation = useNavigation();
      const [premiumModalVisible, setPremiumModalVisible] = useState(false);
    
  const [messages, setMessages] = useState([
    {
      id: "1",
      text: "Hi, thanks for accompanying me today, really enjoyed today I like it",
      type: "sent",
    },
    { id: "2", text: "Oh it's okay I like it too babe", type: "received" },
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (input.trim().length > 0) {
      setMessages([
        ...messages,
        { id: Date.now().toString(), text: input, type: "sent" },
      ]);
      setInput("");
    }
  };

  const renderItem = ({ item }: any) => (
    <View
      style={[
        styles.messageBubble,
        item.type === "sent" ? styles.sent : styles.received,
      ]}
    >
      <Text
        style={[
          styles.messageText,
          item.type === "received" && { color:Color.textWhite },
        ]}
      >
        {item.text}
      </Text>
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

        <View style={styles.profile}>
          <Image
            source={ImageIndex.post1}
            style={styles.avatar}
          />
          <Text style={styles.name}>Sarah G.</Text>
           <TouchableOpacity style={styles.iconBtn}  onPress={()=> setPremiumModalVisible(true)} >
          <Image
            source={ImageIndex.videoCameraImg}
            style={styles.videoIcon}
          />
        </TouchableOpacity>
        </View>

       
      </View>

      {/* Chat List */}
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 15 }}
      />

      {/* Input */}
      <View style={styles.inputContainer}>
        <TextInput
          value={input}
          onChangeText={setInput}
          placeholder="Your message"
          placeholderTextColor="#999"
          style={styles.input}
        />
        <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
          <Image
            source={ImageIndex.send}
            style={styles.sendIcon}
          />
        </TouchableOpacity>


         <Modal
          animationType="fade"
          transparent={true}
          visible={premiumModalVisible}
          onRequestClose={() => {
            setPremiumModalVisible(false)
            // sertBuyMoreCoinModalVisible(true)
          }}
        >
          <PrivateCallModal
            onCancel={() => setPremiumModalVisible(false)}
            onContinue={() => {
              setPremiumModalVisible(false);
            //   setCallModalVisible(true); // 👈 open private call modal after premium confirm
            }}
          />
        </Modal>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 , paddingTop:20,},
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    // paddingHorizontal: 15,
    paddingVertical: 12,
  },
  iconBtn: {
    padding: 8,
    backgroundColor: Color.primary,
    borderRadius: 50,
  },
  backIcon: { width: 18, height: 18, tintColor: Color.white },
  videoIcon: { width: 22, height: 22, tintColor: Color.white  },
  profile: {
    flexDirection: "row",
    width:'75%',
    height:60,
    alignItems: "center",
    justifyContent:'space-between',
    backgroundColor: Color.primaryLight,
    borderTopLeftRadius: 20,
    borderBottomLeftRadius:20,
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  avatar: { width: 40, height: 40, borderRadius: 50, marginRight: 6 },
  name: { fontWeight: "600", fontSize: 14, color: "#000", textAlign:'center', marginRight:'45%', },

  messageBubble: {
    maxWidth: width * 0.7,
    padding: 12,
    borderRadius: 12,
    marginVertical: 10,
  },
  sent: {
    alignSelf: "flex-end",
    backgroundColor: "#d81b60",
    borderTopRightRadius: 0,
  },
  received: {
    alignSelf: "flex-start",
    backgroundColor: "#f8a5c2",
    borderTopLeftRadius: 0,
  },
  messageText: { color: "#fff", fontSize: 14 },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    height:50,
    margin: 12,
    // borderRadius: 25,
    // borderWidth: 1,
    // borderColor: "#f8a5c2",
    paddingHorizontal: 15,
  },
  input: { flex: 1, paddingVertical: 10, color: "#000"  , borderWidth:1,    backgroundColor: Color.primaryMediuTrans,
 borderRadius:10, width:'30%',
    paddingHorizontal:20,  borderColor:Color.primaryMedium,
    height:50,

  },
  
  sendBtn: {
    height:50,
    width:50,
    padding: 10,
    borderRadius: 10,
    backgroundColor: Color.primaryMediuTrans,
    marginLeft: 6,
    borderWidth:1,
    justifyContent:'center',
    alignItems:'center',
    borderColor:Color.primaryMedium,
    
  },
  sendIcon: { width: 20, height: 20, tintColor:Color.black },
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
      marginLeft:20,
    },
});

export default VideoMsgScreen;
