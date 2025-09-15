import { Image, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { ImageIndex } from '../../theme/ImageIndex'
import { Color } from '../../theme/Colors'
import CustomCircle from '../../custom/CustomCircle'
import LinearGradient from 'react-native-linear-gradient'
import { useNavigation } from '@react-navigation/native'

const WelcomeScreen = () => {
  const navigation = useNavigation()
  return (
    <ImageBackground style={styles.imageBackground} source={ImageIndex.OnbordingBg} >
      <View style={styles.headerContainer} >
        <Text style={styles.welcomeHeading} >Let’s do
        </Text>
        <Text style={styles.welcomeHeading} >something together</Text>
        <Text style={styles.welcomeTitle} >Star conversation Now with each other</Text>
      </View>
      {/* <CustomCircle /> */}
      <TouchableOpacity style={styles.btnContainier} activeOpacity={0.8} 
       onPress={() => navigation.navigate('LandingScreen')}
       >
            <LinearGradient
              colors={[Color.primary, Color.primaryMedium]}
              start={{ x: 0, y: 0 }}  
              end={{ x: 1, y: 0 }}
              style={styles.button}
            >
              <Image style={styles.rightArrow} source={ImageIndex.rightArrow} resizeMode='contain'  />
              {/* <Text style={styles.text}>dddd</Text> */}
            </LinearGradient>
          </TouchableOpacity>
    </ImageBackground>

  )
}

export default WelcomeScreen

const styles = StyleSheet.create({
  imageBackground: {
    flex: 1,

  },
  headerContainer: {
    alignItems: 'center',
    marginTop: 80,

  },
  welcomeHeading: {
    fontSize: 30,
    fontWeight: '600',
    lineHeight: 40,
    color: Color.textColor,
  },
  welcomeTitle: {
    fontSize: 13,
    fontWeight: '400',
    lineHeight: 40,
    color: Color.textColor,
    // marginTop:12
  },
btnContainier:{
  position:'absolute',
  right:0,
  left:0,


bottom:40,
justifyContent:'center',
alignItems:'center',
},
button: {
   height:65,
  width:65,
  borderRadius:35,
    // paddingVertical: 14,
    // paddingHorizontal: 25,
    // borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4, // Android shadow
    shadowColor: '#000', // iOS shadow
    shadowOpacity: 0.2,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  rightArrow:{
    height:18,
    width:20,

  },
})