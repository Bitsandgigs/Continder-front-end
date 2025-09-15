import { Image, ImageBackground, StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import { ImageIndex } from '../theme/ImageIndex'
import { Color } from '../theme/Colors'
import { useNavigation } from '@react-navigation/native'
const SpashScreen = () => {
  const navigation = useNavigation();
  useEffect(()=>{
    setTimeout(() => {
      navigation.navigate('WelcomeScreen')
    }, 3000);
  })
  return (
    <ImageBackground   style={styles.imageBackground} source={ImageIndex.spalshBackground} >

    <View  style={styles.logoContainer} >
        <Image  style={styles.appLogo} source={ImageIndex.appLogo}
        resizeMode='contain' />
      <Text style={styles.logoText} >App Logo</Text>
    </View>
    </ImageBackground>

  )
}

export default SpashScreen

const styles = StyleSheet.create({
    imageBackground:{
        flex:1,
        justifyContent:'center',

    },
    logoContainer:{
        flexDirection:'row',
        justifyContent:'center',
        alignItems:'center',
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
})