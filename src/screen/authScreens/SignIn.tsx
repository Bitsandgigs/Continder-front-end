import { Image, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import CarouselCom from '../../Components/CarouselCom'
import { ImageIndex } from '../../theme/ImageIndex'
import { Color } from '../../theme/Colors'
import { useNavigation } from '@react-navigation/native'

const SignIn = () => {
      const navigation = useNavigation();

  return (
    <ImageBackground style={styles.imageBackground} source={ImageIndex.landingBg} >
      {/* <View style={styles.CarouselComContainer} >
        <CarouselCom />
      </View> */}
 <View  style={styles.logoContainer} >
        <Image  style={styles.appLogo} source={ImageIndex.appLogo}
        resizeMode='contain' />
      <Text style={styles.logoText} >App Logo</Text>
    </View>

    <Text style={styles.SignInText} >Sign in</Text>
      <View style={styles.footerContainer} >


        <View style={styles.mediaContainer} >


          <TouchableOpacity style={[styles.btnContainier, { flexDirection: 'row', width: 140 , backgroundColor:Color.primaryMedium}]} >
            <Image source={ImageIndex.googleImg} style={styles.btnImg} resizeMode='contain' />
            <Text style={[styles.btnText, { marginLeft: 6 , fontWeight:'500'}]} >With Google</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.mediaImageContainer} 
                        onPress={()=> navigation.navigate('MobileLogin')}
          
          >
            <Image source={ImageIndex.mobileImg} style={styles.mediaImg} resizeMode='contain' />

          </TouchableOpacity>


          <TouchableOpacity style={styles.mediaImageContainer} 
           onPress={()=> navigation.navigate('SignInWithEmail')}
          >
            <Image source={ImageIndex.emailmg} style={styles.mediaImg} resizeMode='contain' />

          </TouchableOpacity>
        </View>
          <TouchableOpacity style={styles.loginContainer} >
            {/* <Image source={ImageIndex.emailmg} style={styles.mediaImg} resizeMode='contain' /> */}
            <Text style={styles.loginText} >Or Fast Login</Text>

          </TouchableOpacity>


              <TouchableOpacity style={[styles.btnContainier, {marginTop:20 }]} 
                        onPress={()=> navigation.navigate('MobileLogin')}

              >
            {/* <Image sourc  e={ImageIndex.googleImg} style={styles.btnImg} resizeMode='contain' /> */}
            <Text style={[styles.btnText, { marginLeft: 6 }]} >Fast Login</Text>
          </TouchableOpacity>


       <View style={styles.privacyContainer} >
           <TouchableOpacity>
            <Text style={styles.privacyText} >
              Terms of use
            </Text>
          </TouchableOpacity>

          <TouchableOpacity>
            <Text style={styles.privacyText} >
              Privacy Policy
            </Text>
          </TouchableOpacity>
       </View>
      </View>
    </ImageBackground>

  )
}

export default SignIn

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
    SignInText:{
      fontSize:30,
      fontWeight:'700',
      color:Color.textColor,
      alignSelf:'center',
      marginTop:140,
    },
  footerContainer: {
    marginTop: 30,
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
  },
  loginText:{
    fontSize:12 ,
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
