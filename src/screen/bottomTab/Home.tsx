
import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView, ImageBackground, Modal } from 'react-native';
import { ImageIndex } from '../../theme/ImageIndex';
import { Color } from '../../theme/Colors';
import AgeVerificationModal from '../../Modals/AgeVerificationModal';
import WelcomeModal from '../../Modals/WelcomeModal';
import CoinSelectionCom from '../../Components/CoinSelectionCom';
import { useNavigation } from '@react-navigation/native';

export default function Home() {
  const navigation = useNavigation();
  const [currentModal, setCurrentModal] = useState('ageVerification');
  const [modalVisible, setModalVisible] = useState(true);

  useEffect(() => {
    setModalVisible(true);
  }, []);

  const handleAgeVerification = () => {
    setCurrentModal('welcome');
  };

  const handleWelcomeContinue = () => {
    setModalVisible(false);
  };


  return (
    // <ScrollView style={{ flex: 1, backgroundColor: '#fff' }}>
            <ImageBackground style={styles.imageBackground} source={ImageIndex.homeBg   } >
      <View style={styles.container}>
        
        {/* Top Bar */}
        <View style={styles.topBar}>
          {/* Coins */}
          <View style={styles.coinContainer}>
            <TouchableOpacity style={styles.dollorContainer}
            onPress={()=>  navigation.navigate('PurchaseCoin')} >
                <Image source={ImageIndex.dollor} style={styles.coinIcon} />
            <Text style={styles.coinText}>120</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={()=>  navigation.navigate('Profilescreen')} >
            <Image source={ImageIndex.userImg} style={styles.userIcon} />

            </TouchableOpacity>
          </View>

          {/* Notification */}
          <TouchableOpacity style={styles.notificationContainer} >
            <Image source={ImageIndex.notification} style={styles.bellIcon} />
          </TouchableOpacity>
        </View>

        {/* Profile Circle */}
        <View style={styles.profileWrapper}>
          <View style={styles.outerCircle}>
            <Image source={ImageIndex.userPhoto} style={styles.profileImage} />
          </View>
        </View>

        {/* Go Live Button */}
        {/* <TouchableOpacity style={styles.liveButton}>
          <Image source={ImageIndex.liveImg} style={styles.liveIcon} />
          <Text style={styles.liveText}>Go Live</Text>
        </TouchableOpacity> */}

<View style={styles.CoinSelectionComContainer} >
<CoinSelectionCom  />

</View>



 {/* Modal */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.modalContainer}>
            {currentModal === 'ageVerification' ? (
              <AgeVerificationModal onVerify={handleAgeVerification} />
            ) : (
              <WelcomeModal onContinue={handleWelcomeContinue} />
            )}
          </View>
        </Modal>

      </View>
      <TouchableOpacity style={{alignSelf:'center'}}  onPress={()=> navigation.navigate('SearchFriend')} >
  <ImageBackground  source={ImageIndex.tabCall} style={{height:60,width:60 ,justifyContent:'center',alignItems:'center'}}  resizeMode='contain' >
<Image  source={ImageIndex.call} style={{height:24,width:24 ,}}  resizeMode='contain'  />
  </ImageBackground>
  
  </TouchableOpacity>
       </ImageBackground>

  );
}

const styles = StyleSheet.create({
        imageBackground: {
    flex: 1,
justifyContent:'space-between'
  },
  container: {
    flex: 1,
    // backgroundColor: 'linear-gradient(180deg, #FFD6E0, #FFFFFF)', // gradient look
    alignItems: 'center',
    paddingTop: 40,
  },
  topBar: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  coinContainer: {
    flexDirection: 'row',
    height:55,
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingRight: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  dollorContainer:{
    alignItems:'center',
    paddingHorizontal:10,
    borderTopRightRadius:20,
    borderBottomRightRadius:20,
    
    flexDirection:'row',
    backgroundColor:Color.primary,
    height:55,
  },
  coinIcon: {
    width: 30,
    height: 30,
    marginRight: 4,
  },
  coinText: {
    color: Color.textWhite,
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 8,
  },
  userIcon: {
    width: 30,
    height: 30,
    marginLeft:8,
  },
  notificationContainer:{
    height:50,
    width:50,
    marginRight:20,
    alignItems: 'center',
    justifyContent:'center',
    backgroundColor: Color.primaryMedium,
    // paddingHorizontal: 8,
    // paddingVertical: 4,
    borderRadius: 30,
  },
  bellIcon: {
    width: 25,
    height: 25,
  },
  profileWrapper: {
    marginTop: 50,
    alignItems: 'center',
  },
  outerCircle: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  profileImage: {
    width: 140,
    height: 140,
    borderRadius: 70,
  },
  liveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:'center',
    width:'80%',
    height:58,
    backgroundColor: Color.primary,
    paddingVertical:  10,
    marginHorizontal: 30,
    borderRadius: 15,
    marginTop: 50,
  },
  liveIcon: {
    width: 30,
    height: 30,
    marginRight: 8,
  },
  liveText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 20,
  },
    modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.7)',
  },
  CoinSelectionComContainer:{
    position:'absolute',
    bottom:30,
    right:0,
    left:0,
  },
});
