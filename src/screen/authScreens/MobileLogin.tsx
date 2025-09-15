import { Image, ImageBackground, Keyboard, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
// import CarouselCom from '../../Components/CarouselCom'
import { ImageIndex } from '../../theme/ImageIndex'
import { Color } from '../../theme/Colors'
import { useNavigation } from '@react-navigation/native'
import CustomTextInput from '../../custom/CustomTextInput'

const MobileLogin = () => {
      const navigation = useNavigation();
const [phone, setPhone] = useState('');

const [keyboardVisible, setKeyboardVisible] = useState(false);
  const [logoMargin, setLogoMargin] = useState(180);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setKeyboardVisible(true);
        setLogoMargin(80); // Reduce margin when keyboard is visible
      }
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setKeyboardVisible(false);
        setLogoMargin(180); // Restore original margin when keyboard hides
      }
    );

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

  return (
    <ImageBackground style={styles.imageBackground} source={ImageIndex.homesingleBg} >
    <KeyboardAvoidingView 
    
    style={{flex:1,}}
     behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
     keyboardVerticalOffset={Platform.OS === 'ios' ? 40 : 0} // iOS offset so button not hidden
      
    >
  <ScrollView
          contentContainerStyle={{ flexGrow: 1 , paddingBottom: 40}}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >

      
  <View style={[styles.logoContainer, { marginTop: logoMargin }]}>
        <Image  style={styles.appLogo} source={ImageIndex.appLogo}
        resizeMode='contain' />
      <Text style={styles.logoText} >App Logo</Text>
    </View>

    <Text style={styles.mobileText} >My mobile</Text>
      <View style={styles.footerContainer} >




          {/* <TouchableOpacity style={[styles.btnContainier, {   backgroundColor:Color.primaryMedium}]} >
            <Text style={[styles.btnText, { marginLeft: 6 , fontWeight:'500'}]} >With Google</Text>
          </TouchableOpacity> */}

          <TouchableOpacity style={styles.loginContainer} >
            {/* <Image source={ImageIndex.emailmg} style={styles.mediaImg} resizeMode='contain' /> */}
            <Text style={styles.loginText} >Please enter your valid phone number. We will send you a 4-digit code to verify your account. </Text>

          </TouchableOpacity>


<CustomTextInput
  value={phone}
  onChangeText={setPhone}
  placeholder="Enter phone"
  keyboardType="phone-pad"
  icon={ImageIndex.mobileWithWhite}
/>


              <TouchableOpacity style={[styles.btnContainier, {marginTop:20 }]} 
                        onPress={()=> navigation.navigate('OtpVerification')}

              >
            {/* <Image sourc  e={ImageIndex.googleImg} style={styles.btnImg} resizeMode='contain' /> */}
            <Text style={[styles.btnText, { marginLeft: 6 }]} >Continue</Text>
          </TouchableOpacity>


       
      </View>
      </ScrollView>
     </KeyboardAvoidingView>
    </ImageBackground>

  )
}

export default MobileLogin

const styles = StyleSheet.create({
  imageBackground: {
    flex: 1,

  },
    logoContainer:{
        flexDirection:'row',
        justifyContent:'center',
        alignItems:'center',
        marginTop:180,
    },
    appLogo:{
        height:38,
        width:45,
        
    },
    logoText:{
        fontSize:30,
        marginLeft:8,
        fontWeight:'700',
        lineHeight:40,
        color:Color.textLogo,
    },
    mobileText:{
      fontSize:34,
      fontWeight:'700',
      color:Color.textColor,
      alignSelf:'center',
      marginTop:120,
    },
  footerContainer: {
    // marginTop: 20,
    paddingHorizontal: 30,
  },
  CarouselComContainer: {
    marginTop: 60,
  },
  mediaContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',

  },
  btnContainier: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Color.primary,
    height: 50,
    borderRadius: 20,
  },
  btnImg: {
    height: 18,
    width: 24,
    tintColor: 'white'

  },
  btnText: {
    color: Color.textWhite,
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '700',
  },
  mediaImageContainer: {
    borderRadius: 20,
    height: 50,
    width: 50,
    borderColor: Color.borderColor,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
   mediaImg: {
    height: 24,
    width: 24,
    // tintColor: 'white'

  },
  loginContainer:{
    marginTop:25,
    justifyContent:'center',
    alignItems:'center',
    marginBottom:20,
  },
  loginText:{
    fontSize:12,
    color: Color.textLight
  },
  privacyContainer:{
    flexDirection:'row', 
    marginTop:24, 
    justifyContent:'space-around',
  },
  privacyText:{
    fontSize:14,
    color:Color.primaryMedium,
  },
})
