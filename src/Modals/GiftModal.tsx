// // components/GiftModal.js
// import React from "react";
// import {
//   Modal,
//   View,
//   Text,
//   TouchableOpacity,
//   FlatList,
//   Image,
//   StyleSheet,
//   Dimensions,
// } from "react-native";
// import { ImageIndex } from "../theme/ImageIndex"; // adjust path
// const { width } = Dimensions.get("window");

// const GiftModal = ({ visible, onClose, balance = 120, gifts = [] }) => {
//   const renderGift = ({ item }) => (
//     <TouchableOpacity style={styles.giftCard} onPress={() => console.log("Gift:", item)}>
//       <View style={styles.giftImageContainer}>
//         <Image source={item.image} style={styles.giftImage} resizeMode="contain" />
//       </View>
//       <View style={styles.priceRow}>
//         <Image source={ImageIndex.coin} style={styles.coinIcon} />
//         <Text style={styles.giftPrice}>{item.price}</Text>
//       </View>
//     </TouchableOpacity>
//   );

//   return (
//     <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
//       <View style={styles.overlay}>
//         <View style={styles.modalContainer}>
//           {/* Top Section */}
//           <View style={styles.topRow}>
//             <View style={styles.balanceBox}>
//               <Image source={ImageIndex.coin} style={styles.coinIcon} />
//               <Text style={styles.balanceText}>{balance}</Text>
//             </View>
//             <TouchableOpacity onPress={onClose} style={styles.closeButton}>
//               <Text style={styles.closeText}>✕</Text>
//             </TouchableOpacity>
//           </View>

//           {/* Grid */}
//           <FlatList
//             data={gifts}
//             keyExtractor={(item, index) => index.toString()}
//             renderItem={renderGift}
//             numColumns={3}
//             contentContainerStyle={styles.giftList}
//             showsVerticalScrollIndicator={false}
//           />
//         </View>
//       </View>
//     </Modal>
//   );
// };

// const styles = StyleSheet.create({
//   overlay: {
//     flex: 1,
//     backgroundColor: "rgba(0,0,0,0.5)",
//     justifyContent: "flex-end",
//   },
//   modalContainer: {
//     backgroundColor: "#fff",
//     borderTopLeftRadius: 16,
//     borderTopRightRadius: 16,
//     padding: 16,
//     maxHeight: "70%",
//     shadowColor: "#000",
//     shadowOpacity: 0.2,
//     shadowOffset: { width: 0, height: -2 },
//     shadowRadius: 6,
//     elevation: 5,
//   },
//   topRow: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginBottom: 12,
//   },
//   balanceBox: {
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "#ff4da6",
//     borderRadius: 20,
//     paddingVertical: 6,
//     paddingHorizontal: 12,
//   },
//   balanceText: {
//     color: "#fff",
//     fontWeight: "bold",
//     fontSize: 14,
//     marginLeft: 6,
//   },
//   closeButton: {
//     backgroundColor: "#eee",
//     borderRadius: 16,
//     padding: 6,
//   },
//   closeText: {
//     fontSize: 16,
//     fontWeight: "bold",
//     color: "#333",
//   },
//   giftList: {
//     paddingBottom: 20,
//   },
//   giftCard: {
//     flex: 1 / 3,
//     alignItems: "center",
//     margin: 8,
//     padding: 10,
//     borderRadius: 12,
//     backgroundColor: "#fff",
//     shadowColor: "#000",
//     shadowOpacity: 0.08,
//     shadowOffset: { width: 0, height: 2 },
//     shadowRadius: 4,
//     elevation: 2,
//   },
//   giftImageContainer: {
//     width: width / 6,
//     height: width / 6,
//     borderRadius: (width / 6) / 2,
//     backgroundColor: "#f9f9f9",
//     justifyContent: "center",
//     alignItems: "center",
//     marginBottom: 8,
//   },
//   giftImage: {
//     width: "60%",
//     height: "60%",
//   },
//   priceRow: {
//     flexDirection: "row",
//     alignItems: "center",
//   },
//   giftPrice: {
//     fontSize: 13,
//     fontWeight: "600",
//     marginLeft: 4,
//     color: "#333",
//   },
//   coinIcon: {
//     width: 16,
//     height: 16,
//   },
// });

// export default GiftModal;






import React from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Image,
  StyleSheet,
  Dimensions,
} from "react-native";
import { ImageIndex } from "../theme/ImageIndex"; // adjust path
import { Color } from "../theme/Colors";
const { width } = Dimensions.get("window");

// Dummy Gift Data
const giftData = [
  { id: "1", image: ImageIndex.giftImg1, price: 300 },
  { id: "2", image: ImageIndex.giftImg2, price: 600 },
  { id: "3", image: ImageIndex.giftImg3, price: 500 },
  { id: "4", image: ImageIndex.giftImg4, price: 500 },
  { id: "5", image: ImageIndex.giftImg1, price: 300 },
  { id: "6", image: ImageIndex.giftImg2, price: 600 },
  { id: "7", image: ImageIndex.giftImg3, price: 500 },
  { id: "8", image: ImageIndex.giftImg4, price: 600 },
];

const GiftModal = ({ visible, onClose, balance = 120 }) => {
    console.log('modal__work')
  const renderGift = ({ item }) => (
    <TouchableOpacity
      style={styles.giftCard}
      onPress={() => console.log("Gift Selected:", item)}
    >
      <View style={styles.giftImageContainer}>
        <Image source={item.image} style={styles.giftImage} resizeMode="contain" />
      </View>
      <View style={styles.priceRow}>
        <Image source={ImageIndex.coin} style={styles.coinIcon} />
        <Text style={styles.giftPrice}>{item.price}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay}>
       <View style={styles.modalHeaderContainer} >
         <View style={styles.balanceBox}>
              <Image source={ImageIndex.dollor} style={styles.coinIconBig} />
              <Text style={styles.balanceText}>{balance}</Text>
            </View>
                     <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              {/* <Text style={styles.closeText}>✕</Text> */}
              <Image source={ImageIndex.closeImg}   style={{height:16, width:22
              }}  resizeMode="contain"/>
            </TouchableOpacity>
       </View>
        <View style={styles.modalContainer}>
          {/* Top Section */}
          <View style={styles.topRow}>
            {/* Balance Box */}
            
            {/* Close Button */}
   
          </View>

          {/* Gift Grid */}
          <FlatList
            data={giftData}
            keyExtractor={(item) => item.id}
            renderItem={renderGift}
            numColumns={4}
            contentContainerStyle={styles.giftList}
            showsVerticalScrollIndicator={false}
          />
        </View>
      </View>
    </Modal>
  );
};

// const styles = StyleSheet.create({
//   overlay: {
//     flex: 1,
//     backgroundColor: "rgba(0,0,0,0.5)",
//     justifyContent: "flex-end",
//   },
//   modalContainer: {
//     backgroundColor: "#fff",
//     borderTopLeftRadius: 16,
//     borderTopRightRadius: 16,
//     padding: 16,
//     maxHeight: "70%",
//     shadowColor: "#000",
//     shadowOpacity: 0.2,
//     shadowOffset: { width: 0, height: -2 },
//     shadowRadius: 6,
//     elevation: 8,
//   },
//   topRow: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginBottom: 12,
//   },
//   balanceBox: {
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "#FF4DA6",
//     borderRadius: 20,
//     paddingVertical: 6,
//     paddingHorizontal: 14,
//   },
//   balanceText: {
//     color: "#fff",
//     fontWeight: "bold",
//     fontSize: 15,
//     marginLeft: 6,
//   },
//   closeButton: {
//     backgroundColor: "#ddd",
//     borderRadius: 20,
//     padding: 6,
//     width: 28,
//     height: 28,
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   closeText: {
//     fontSize: 16,
//     fontWeight: "bold",
//     color: "#333",
//   },
//   giftList: {
//     paddingBottom: 20,
//   },
//   giftCard: {
//     flex: 1 / 3,
//     alignItems: "center",
//     margin: 8,
//     paddingVertical: 12,
//     borderRadius: 12,
//     backgroundColor: "#fff",
//     shadowColor: "#000",
//     shadowOpacity: 0.08,
//     shadowOffset: { width: 0, height: 2 },
//     shadowRadius: 4,
//     elevation: 2,
//   },
//   giftImageContainer: {
//     width: width / 6,
//     height: width / 6,
//     borderRadius: (width / 6) / 2,
//     backgroundColor: "#f9f9f9",
//     justifyContent: "center",
//     alignItems: "center",
//     marginBottom: 8,
//   },
//   giftImage: {
//     width: "70%",
//     height: "70%",
//   },
//   priceRow: {
//     flexDirection: "row",
//     alignItems: "center",
//   },
//   giftPrice: {
//     fontSize: 13,
//     fontWeight: "600",
//     marginLeft: 4,
//     color: "#333",
//   },
//   coinIcon: {
//     width: 16,
//     height: 16,
//   },
//   coinIconBig: {
//     width: 20,
//     height: 20,
//   },
// });



const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalHeaderContainer:{
    flexDirection:'row',
    justifyContent:'space-between',
    marginBottom:14,
  },
  modalContainer: {
    backgroundColor: "#EDEEF1",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 16,
    maxHeight: "70%",
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  balanceBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor:Color.primary, // Pink
    // borderRadius: 25,
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderTopRightRadius:14,
    borderBottomRightRadius:14,
  },
  balanceText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 20,
    
    marginLeft: 6,
  },
  closeButton: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,

    width: 40,backgroundColor:'rgba(255, 255, 255, 0.2)',
    marginRight:20,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  closeText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  giftList: {
    paddingBottom: 20,
  },
  giftCard: {
    flex: 1 / 4,
    alignItems: "center",
    marginVertical: 10,
  },
  giftImageContainer: {
    width: 60,
    height: 60,
    borderRadius: 35,
    backgroundColor: "#f9f9f9",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 6,
  },
  giftImage: {
    width: "60%",
    height: "60%",
    resizeMode: "contain",
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  giftPrice: {
    fontSize: 13,
    fontWeight: "600",
    marginLeft: 4,
    color: "#333",
  },
  coinIcon: {
    width: 16,
    height: 16,
  },
  coinIconBig: {
    width: 30,
    height: 25,
  },
});


export default GiftModal;
