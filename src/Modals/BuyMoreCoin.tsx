

      import React from 'react';
      import { View, Text, TouchableOpacity, StyleSheet, Image, Dimensions } from 'react-native';
      import { Color } from '../theme/Colors';
      import { ImageIndex } from '../theme/ImageIndex';
import { useNavigation } from '@react-navigation/native';
      const BuyMoreCoin = ({ onCancel, onContinue, navigationTrue }) => {
        const navigation = useNavigation();
        return (
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              
              {/* Coin Balance Section */}
              <View style={styles.coinContainer}>
                  <Text style={{fontSize:12,marginBottom:2}}>My coin</Text>
              <View style={{flexDirection:'row'}} >
                    <Image source={ImageIndex.dollor} style={styles.coinIcon} />
                <Text style={styles.coinText}>120</Text>
                  </View>
              </View>

            

              <View style={styles.centerBox}>
        <Image source={ImageIndex.byCoinprivateDiamond} style={styles.centerImage} />

        <View style={styles.overlayContent}>
          {/* <Image source={ImageIndex.userPhoto} style={styles.profileImage} /> */}
          <Text style={styles.title}>Buy more coins to send more message</Text>
        </View>
      </View>

              {/* Info Text */}
              <Text style={styles.description}>
                When you send message each New Person costs  <Text style={styles.bold}>
                  <Image source={ImageIndex.dollor }  style={{height:22, width:22,marginTop:30,}}  resizeMode='contain' />  </Text>
                        90 Coins
              </Text>

              {/* Buttons */}
              <View style={styles.buttonRow}>
                <TouchableOpacity style={[styles.cancelButton,{borderColor:Color.primaryMedium}]} onPress={onCancel}>
                  <Text style={[styles.cancelText,{color:Color.primaryMedium}]}>Cancel</Text>
                </TouchableOpacity>


      {/* <TouchableOpacity style={styles.cancelButton} onPress={ ()=> { navigationTrue ? navigation.navigate('DiscoverScreen') : onCancel}}> */}
    <TouchableOpacity
  style={styles.cancelButton}
  onPress={() => {
    if (navigationTrue) {{
      navigation.navigate('VideoMsgScreen');
    onCancel();
    }
    } else {
      onCancel();
    }
  }}
>
                  <Text style={styles.cancelText}>Continue</Text>
                </TouchableOpacity>
                {/* <TouchableOpacity style={styles.continueButton} onPress={onContinue}>
                  <Text style={styles.continueText}>Continue</Text>
                </TouchableOpacity> */}
              </View>

            </View>
          </View>
        );
      };

      const styles = StyleSheet.create({
        modalContainer: {
          flex: 1,
          width: '100%',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: 'rgba(0,0,0,0.4)',
        },
        modalContent: {
          width: '85%',
          backgroundColor: '#fff',
          borderRadius: 20,
          justifyContent:'space-between',

          height:Dimensions.get('window').height * 0.45,
          // padding: 20,
          // alignItems: 'center',
          elevation: 5,
        },
        coinContainer: {
          // position: 'absolute',
          // top: -25,
          // flexDirection: 'row',
          alignSelf:'flex-start',
          // alignItems: 'center',
          backgroundColor: Color.primary,
          paddingHorizontal: 15,
          paddingVertical: 6,
          borderTopRightRadius: 20,
          borderBottomRightRadius:20,
          marginTop:14,
        },
        coinIcon: {
          width: 30,
          height: 30,
          marginRight: 8,
        },
        coinText: {
          fontSize: 20,
          fontWeight: '700',
          color: Color.textWhite,
          marginRight: 8,

        },
        centerContent: {
          alignItems: 'center',
          marginTop: 30,
          paddingHorizontal:20,
        },
        profileImage: {
          width: 50,
          height: 50,
          borderRadius: 35,
          marginBottom: 15,
        },
        // title: {
        //   fontSize: 18,
        //   fontWeight: '800',
        //   color: Color.textColor,
        //   marginBottom: 20,
        //   textAlign:'center',
        //   alignSelf:'center',
        //   flex:1,
        // },
        description: {
          fontSize: 12  ,
          color: Color.primary,
          textAlign: 'center',
          alignItems:'center',
          justifyContent:'center',
          marginBottom: 30,
          lineHeight: 20,
          paddingHorizontal:54,

        },
        bold: {
          fontWeight: '700',
          color: Color.textBlack,
          alignItems:'center',
          justifyContent:'center',
        },
        buttonRow: {
          flexDirection: 'row',
          justifyContent: 'space-between',
          width: '100%',
              paddingHorizontal:24,

          marginBottom:20,

        },
        cancelButton: {
          // flex: 1,
          borderColor: Color.primary,
          borderWidth: 2,
          borderRadius: 25,
          height: 45,
          width:'40%',  
          justifyContent: 'center',
          alignItems: 'center',
          // marginRight: 10,
          paddingHorizontal:20,

        },
        cancelText: {
          color: Color.primary,
          fontSize: 15,
          fontWeight: '600',
        },
        continueButton: {
          flex: 1,
          // backgroundColor: Color.primary,
          borderRadius: 25,
          borderWidth:1,
          borderColor:Color.primary,
          height: 45,
          justifyContent: 'center',
          alignItems: 'center',
          marginLeft: 10,
        },
        continueText: {
          color: Color.primary,
          fontSize: 15,
          fontWeight: '600',
        },
        centerBox: {
        justifyContent: 'center',
  alignItems: 'center',
  marginVertical: 20,
  position: 'relative',
      },

      // centerImage: {
      //   width: 400,
      //   height: 420,
      //   resizeMode: 'contain',
      //   position: 'absolute',
      //   top: -140,
      //   left: -'12%',
      //   // right: -'13%',
      //   bottom: 0,
      //   zIndex: -22,
      // },


      centerImage: {
  width: 400,  // thoda responsive rakho
  height: 400,
  resizeMode: 'contain',
  // alignSelf: 'center',   // 👈 ye center m le aayega
  position: 'absolute',
  top: -120,             // zarurat ho to adjust karo
  zIndex: -1, 
             // peeche rakhne ke liye
             left:'1%'
},

      overlayContent: {
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 2, // 👈 यह image के ऊपर show होगा
      },

      profileImage: {
        width: 60,
        height: 60,
        borderRadius: 30,
        marginBottom: 10,
        zIndex: 2,
      },
      title: {
        fontSize: 18,
        fontWeight: '800',
        color: Color.textColor,
        zIndex: 2,
        textAlign:'center',
      },

      });

      export default BuyMoreCoin;


// import React from "react";
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   StyleSheet,
//   Image,
//   Modal,
// } from "react-native";
// import { Color } from "../theme/Colors";
// import { ImageIndex } from "../theme/ImageIndex";

// const BuyMoreCoin = ({ onCancel, onContinue, visible }) => {
//   return (
//     <Modal
//       animationType="fade"
//       transparent={true}
//       visible={visible}
//       onRequestClose={onCancel}
//     >
//       <View style={styles.modalContainer}>
//         <View style={styles.modalContent}>
//           {/* Top My Coins */}
//           <View style={styles.coinContainer}>
//             <Text style={styles.coinText}>My Coins</Text>
//             <View style={styles.coinRow}>
//               <Image source={ImageIndex.dollor} style={styles.coinIcon} />
//               <Text style={styles.coinValue}>120</Text>
//             </View>
//           </View>

//           {/* Diamond + Profile + Text inside */}
//           <View style={styles.diamondContainer}>
//             <Image source={ImageIndex.privateDiamond} style={styles.diamondImg} />
//             <Image source={ImageIndex.userImg} style={styles.profileImg} />

//             {/* Title on Diamond */}
//             <Text style={styles.title}>PRIVATE CALL</Text>

//             {/* Description on Diamond */}
//             <Text style={styles.description}>
//               It Costs{" "}
//               <Text style={{ fontWeight: "700", color: Color.primary }}>
//                 120 / Minute
//               </Text>{" "}
//               to make a private call. Calls shorter than one minute are rounded to one minute
//             </Text>
//           </View>

//           {/* Buttons */}
//           <View style={styles.btnRow}>
//             <TouchableOpacity
//               style={[styles.btn, styles.cancelBtn]}
//               onPress={onCancel}
//             >
//               <Text style={[styles.btnText, { color: Color.primary }]}>Cancel</Text>
//             </TouchableOpacity>

//             <TouchableOpacity
//               style={[styles.btn, styles.continueBtn]}
//               onPress={onContinue}
//             >
//               <Text style={[styles.btnText, { color: "#fff" }]}>Continue</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </View>
//     </Modal>
//   );
// };

// export default BuyMoreCoin;

// const styles = StyleSheet.create({
//   modalContainer: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     backgroundColor: "rgba(0,0,0,0.2)",
//     zIndex: 999,
//   },
//   modalContent: {
//     width: "92%",
//     backgroundColor: "#fff",
//     borderRadius: 16,
//     // padding: 20,
//     alignItems: "center",
//     elevation: 8,
//     paddingTop:16   ,
//   },
//   coinContainer: {
//     alignSelf: "flex-start",
//     backgroundColor: "#f52d57",
//     paddingHorizontal: 12,
//     paddingVertical: 6,
//     borderTopLeftRadius: 10,
//     borderBottomRightRadius: 16,
//     marginBottom: 15,
//   },
//   coinText: {
//     color: "#fff",
//     fontWeight: "600",
//     fontSize: 13,
//   },
//   coinRow: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginTop: 2,
//   },
//   coinIcon: {
//     width: 18,
//     height: 18,
//     marginRight: 5,
//   },
//   coinValue: {
//     color: "#fff",
//     fontWeight: "700",
//     fontSize: 14,
//   },
//   diamondContainer: {
//     justifyContent: "center",
//     alignItems: "center",
//     marginBottom: 20,
//     width: "100%",
//   },
//   diamondImg: {
//     width: 340,
//     height: 280,
//     resizeMode: "contain",
//   },
//   profileImg: {
//     position: "absolute",
//     top: 20, // diamond ke center me adjust karo
//     width: 65,
//     height: 65,
//     borderRadius: 32,
//   },
//   title: {
//     position: "absolute",
//     bottom: 200, // diamond ke upar text
//     fontSize: 18,
//     fontWeight: "800",
//     color: "#000",
//   },
//   description: {
//     position: "absolute",
//     bottom: 120, // diamond ke niche text
//     fontSize: 13,
//     textAlign: "center",
//     color: "#444",
//     paddingHorizontal: 20,
//     lineHeight: 18,
//   },
//   btnRow: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     width: "100%",
//   },
//   btn: {
//     flex: 1,
//     height: 44,
//     borderRadius: 22,
//     justifyContent: "center",
//     alignItems: "center",
//     marginHorizontal: 8,
//   },
//   cancelBtn: {
//     borderWidth: 1,
//     borderColor: Color.primary,
//     backgroundColor: "#fff",
//   },
//   continueBtn: {
//     backgroundColor: Color.primary,
//   },
//   btnText: {
//     fontSize: 15,
//     fontWeight: "600",
//   },
// });
