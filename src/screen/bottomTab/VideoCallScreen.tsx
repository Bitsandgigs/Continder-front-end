import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, ImageBackground, TouchableOpacity, SafeAreaView } from 'react-native';
import { ImageIndex } from '../../theme/ImageIndex';
import { Color } from '../../theme/Colors';
import GiftModal from '../../Modals/GiftModal';
import { useNavigation } from '@react-navigation/native';
export default function VideoCallScreen() {

  const navigation = useNavigation()
  const [giftVisible, setGiftVisible] = useState(false);

  const giftModalOpen = () => {
    setGiftVisible(true)
  }


  const handlenavige = () => {
    // navigation.navigate('Profilescreen',{ type: 'frindProfile' })
      navigation.navigate('OtherProfileScreen');
    
  }
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Color.black }}>
      <ImageBackground source={ImageIndex.videoCallImg} style={styles.bgImage}>

        {/* Top left: avatar + name */}
        <View style={styles.topLeft}>
          <TouchableOpacity onPress={() => handlenavige()} >
            <Image source={ImageIndex.userPhoto} style={styles.avatar} />

          </TouchableOpacity>

          <TouchableOpacity onPress={() => handlenavige()} >
            <Text style={styles.userName}>Annabelle</Text>

          </TouchableOpacity>
        </View>

        {/* Top right: local preview */}
        <View style={styles.preview}>
          <Image source={ImageIndex.secondUser} style={{ width: '100%', height: '100%', borderRadius: 10 }} resizeMode="cover" />
        </View>

        {/* Right middle side buttons */}
        <View style={styles.sideButtons}>
          <TouchableOpacity onPress={() => {
            console.log('modal__open')
          }} >
            <RoundButton icon={ImageIndex.giftImg} bgColor={Color.transWhite} onpressFunc={() => giftModalOpen()} />

          </TouchableOpacity>
          <RoundButton icon={ImageIndex.backwardImg} bgColor={Color.transWhite} tintColor={Color.white} />
        </View>

        {/* Bottom bar controls */}
        <View style={styles.bottomBar}>
          <RoundButton icon={ImageIndex.videoCameraImg} bgColor={Color.transWhite} tintColor={Color.white} />
          <RoundButton icon={ImageIndex.photoCameraImg} bgColor={Color.transWhite} tintColor={Color.white} />
          <ImageBackground style={styles.endCallBtn} >
            <Image source={ImageIndex.callEndImg} style={{ width: 28, height: 28, tintColor: Color.white, marginTop: 10, }} />
          </ImageBackground>
          <RoundButton icon={ImageIndex.micImg} bgColor={Color.transWhite} tintColor={Color.white} />
          <RoundButton icon={ImageIndex.bluetoothImg} bgColor={Color.white} tintColor={Color.black} />
        </View>


      


        <GiftModal
          visible={giftVisible}
          onClose={() => setGiftVisible(false)}
          balance={120}

        />


      </ImageBackground>
    </SafeAreaView>
  )
}

function RoundButton({ icon, bgColor, tintColor, onpressFunc }) {
  return (
    <TouchableOpacity style={[styles.roundBtn, { backgroundColor: bgColor }]} onPress={onpressFunc}>
      <Image source={icon} style={{ width: 22, height: 22, tintColor: tintColor }} />
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  bgImage: { flex: 1, resizeMode: 'cover' },
  topLeft: {
    position: 'absolute',
    top: 20, left: 15,
    flexDirection: 'row', alignItems: 'center'
  },
  avatar: { width: 35, height: 35, borderRadius: 18 },
  userName: { color: Color.textBlack, fontWeight: '600', marginLeft: 8 },
  preview: {
    position: 'absolute',
    top: 20, right: 15,
    width: 100, height: 130,
    borderRadius: 10,
    overflow: 'hidden',
  },
  sideButtons: {
    position: 'absolute',
    right: 15,
    // top:'35%',
    bottom: '15%',
    justifyContent: 'space-between',
    height: 120,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 25, left: 0, right: 0,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
  roundBtn: {
    backgroundColor: Color.white,
    width: 50, height: 50, borderRadius: 25,
    justifyContent: 'center', alignItems: 'center',
    elevation: 4,
  },
  endCallBtn: {
    backgroundColor: Color.red,
    width: 60, height: 60, borderRadius: 35,
    justifyContent: 'center', alignItems: 'center',

    elevation: 6,
  }
});
