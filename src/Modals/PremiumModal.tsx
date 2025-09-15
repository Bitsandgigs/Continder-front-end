import React from "react";
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from "react-native";
import { ImageIndex } from "../theme/ImageIndex";
import { Color } from "../theme/Colors";

// Replace with your actual image imports
// import PremiumModalImg from "../assets/premium.png";
// import GiftImg from "../assets/gift.png";

export default function PremiumModal({ visible, onClose, onConfirm }) {
  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalBox}>
          {/* Premium Badge */}
          <Image source={ImageIndex.PremiumModalImg} style={styles.premiumImg} />

          {/* Info Text */}
          <Text style={styles.infoText}>
            This Stream may be appropriate {"\n"} for some viewer
          </Text>

          {/* Gift & Coins */}
          <View style={styles.coinContainer}>
<TouchableOpacity style={styles.giftComntainer} >
            <Image source={ImageIndex.giftImg2} style={styles.giftImg} />

</TouchableOpacity>
            <View style={{flexDirection:'row', alignItems:'center', marginTop:10,}} >
                        <Image source={ImageIndex.dollor} style={styles.dolllarImg} />
            <Text style={styles.coinText}>90</Text>

            </View>
          </View>

          {/* Confirm Button */}
          <TouchableOpacity style={styles.button} onPress={onConfirm}>
            <Text style={styles.buttonText}>Send And Enter</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.2)", // dark background
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    width: "92%",
    paddingRight:20,
    backgroundColor: "#E91E63", // 🔴 pink/red background
    borderRadius: 15,
    paddingVertical: 25,
    paddingHorizontal: 15,
    alignItems: "center",
  },
  premiumImg: {
    width: 200,
    height: 200,
    resizeMode: "contain",
    marginBottom: 15,
  },
  infoText: {
    color: "#fff",
    fontSize: 14,
    textAlign: "center",
    marginBottom: 40,
    marginTop:20,
  },
  coinContainer: {
    // flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  giftComntainer:{
    padding:10,
    backgroundColor:Color.transWhite,
    borderRadius:90,
    alignItems:'center',
    justifyContent:'center',

  },
  giftImg: {
    width: 40,
    height: 40,
    resizeMode: "contain",
    // marginRight: 8,
  },
  coinText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },
  dolllarImg:{
    height:20,
    width:20,
    marginRight:10,
  },
  button: {
    // backgroundColor: "#fff",
    borderWidth:1,
    borderColor:Color.white,
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 30,
  },
  buttonText: {
    color: Color.textWhite,
    fontWeight: "bold",
    fontSize: 16,
  },
});
