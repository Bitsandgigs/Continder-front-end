import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Modal
} from 'react-native';
import CustomTextInput from '../../custom/CustomTextInput';
import { ImageIndex } from '../../theme/ImageIndex';
import { Color } from '../../theme/Colors';
import { useNavigation, useRoute } from '@react-navigation/native';
import ProfileStats from '../../Components/ProfileStatsCom';
import StoryComponent from '../../Components/StoryComponent';
import PostCardCom from '../../Components/PostCardCom';
import StoryModal from '../../Modals/StoryModal';
import PrivateCallModal from '../../Modals/PrivateCallModal';
import BuyMoreCoin from '../../Modals/BuyMoreCoin';

export default function OtherProfileScreen() {
  const navigation = useNavigation();
  const route = useRoute()
  const [storyVisible, setStoryVisible] = useState(false);
  const [callModalVisible, setCallModalVisible] = useState(false);
  const [premiumModalVisible, setPremiumModalVisible] = useState(false);
  const [buyMoreCoinModalVisible, sertBuyMoreCoinModalVisible] = useState(false);
  const [storyImg, setStoryImg] = useState('');
  const [openBuyAfterPremium, setOpenBuyAfterPremium] = useState(false);

  const handleCancel = () => {
    setCallModalVisible(false);
  };

  const handleContinue = () => {
    setCallModalVisible(false);
    console.log("Private call started...");
  };

  useEffect(() => {
    if(!premiumModalVisible && !buyMoreCoinModalVisible )
    sertBuyMoreCoinModalVisible(true)
  }, [premiumModalVisible])
  return (
    <ImageBackground
      style={styles.imageBackground}
      source={ImageIndex.homesingleBg}
    >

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
        {/* <Text style={styles.idText} >
                ID: <Text style={{color:Color.textColor}} > 7245351050</Text>
            </Text> */}
      </View>


      <View style={{ paddingHorizontal: 20, }} >

        <ProfileStats
          name="Different Name"
          posts={5}
          followers={1000}
          following={500}
          edit={false}
        />
      </View>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20, }} >
        <TouchableOpacity style={styles.balanceBox} onPress={() => setPremiumModalVisible(true)} >
          <Image source={ImageIndex.videoCameraImg} style={styles.coinIconBig} />
          <Text style={styles.balanceText}>Video Chat </Text>
        </TouchableOpacity>

        <View style={{ flexDirection: 'row' }} >
          <Image style={styles.heartIcon} source={ImageIndex.lightMsg} />
          <Image style={styles.heartIcon}  source={ImageIndex.primaryHeartLight} />
        </View>
      </View>

      <View style={{ flexDirection: 'row', paddingHorizontal: 20, }} >

        <StoryComponent
          imageSource={ImageIndex.story2}
          label="John"
          onPress={() => {
            setStoryVisible(true)
            setStoryImg(ImageIndex.story2)
          }} // 👈 press par modal open
        />


        <StoryComponent
          imageSource={ImageIndex.story3}
          label="John"
          onPress={() => {
            setStoryVisible(true)
            setStoryImg(ImageIndex.story3)
          }} // 👈 press par modal open
        />










        <StoryComponent
          imageSource={ImageIndex.story1}
          label="John"
          onPress={() => {
            setStoryVisible(true)
            setStoryImg(ImageIndex.story1)
          }} // 👈 press par modal open
        />

        {/* <StoryComponent imageSource={{ uri: 'https://example.com/story2.jpg' }} label="Emma" /> */}

      </View>

      <Text style={styles.headingText} >Photos</Text>

      <View style={{ paddingHorizontal: 20, }} >
        <PostCardCom
          images={[
            { isAdd: true },
            { local: ImageIndex.post1 },
            { local: ImageIndex.post1 },
            { local: ImageIndex.post1 },
            // { local: ImageIndex.post1 },
            // { local: ImageIndex.post1 },
            // { local: ImageIndex.post1 },
          ]}
        />
        {/* Story Modal */}
        <StoryModal
          visible={storyVisible}
          story={storyImg}
          onClose={() => setStoryVisible(false)} // 👈 close button se band hoga
        />



        <Modal
          animationType="fade"
          transparent={true}
          visible={premiumModalVisible}
          onRequestClose={() => {
            setPremiumModalVisible(false)
            sertBuyMoreCoinModalVisible(true)
          }}
        >
          <PrivateCallModal
            onCancel={() => setPremiumModalVisible(false)}
            onContinue={() => {
              setPremiumModalVisible(false);
              setCallModalVisible(true); // 👈 open private call modal after premium confirm
            }}
          />
        </Modal>


        <Modal
          animationType="fade"
          transparent={true}
          visible={buyMoreCoinModalVisible}
          onRequestClose={() => sertBuyMoreCoinModalVisible(false)}
        >
          <BuyMoreCoin
            onCancel={() => sertBuyMoreCoinModalVisible(false)}
            onContinue={() => {
              sertBuyMoreCoinModalVisible(false);
              setCallModalVisible(true); // 👈 open private call modal after premium confirm
            }}
          />
        </Modal>


      </View>






    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  imageBackground: {
    flex: 1,

  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingBottom: 90, // Space for fixed button
  },
  header: {
    flexDirection: 'row',
    marginTop: 40,
    paddingHorizontal: 20,


  },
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
  },
  idText: {
    alignSelf: 'center',
    textAlign: 'center',
    flex: 1,
    marginRight: 36,
    fontSize: 14,
    color: Color.primary,
    lineHeight: 16,
  },
  headingText: {
    fontSize: 15,
    fontWeight: '500',
    marginVertical: 14,
    paddingHorizontal: 20,
  },
  balanceBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Color.primary, // Pink
    // borderRadius: 25,
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderTopRightRadius: 20,
    borderBottomRightRadius: 20,
  },
  balanceText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 20,

    marginLeft: 6,
  },
  coinIconBig: {
    width: 30,
    height: 25,
    marginRight: 10,
  },
    heartIcon: {
    resizeMode: 'contain',
    marginHorizontal: 12,
    height: 50, width: 50,

  }
});