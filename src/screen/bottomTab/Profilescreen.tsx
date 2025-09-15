import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  Image, 
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  ScrollView
} from 'react-native';
import CustomTextInput from '../../custom/CustomTextInput';
import { ImageIndex } from '../../theme/ImageIndex';
import { Color } from '../../theme/Colors';
import { useNavigation } from '@react-navigation/native';
import ProfileStats from '../../Components/ProfileStatsCom';
import StoryComponent from '../../Components/StoryComponent';
import PostCardCom from '../../Components/PostCardCom';

export default function Profilescreen(

) {
  const navigation = useNavigation();
 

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
            <Text style={styles.idText} >
                ID: <Text style={{color:Color.textColor}} > 7245351050</Text>
            </Text>
          </View>

         
 <View style={{paddingHorizontal:20,}} >   
             <ProfileStats
  name="Different Name"
  posts={5}
  followers={1000}
  following={500}
  edit={true}

/>
 <View style={{paddingHorizontal:1,flexDirection:'row'}} >
<StoryComponent isNew={true} label="New" />
<StoryComponent imageSource={ImageIndex.story1} label="John" />
<StoryComponent imageSource={ImageIndex.story2} label="John" />
<StoryComponent imageSource={ImageIndex.story3} label="John" />
{/* <StoryComponent imageSource={{ uri: 'https://example.com/story2.jpg' }} label="Emma" /> */}

 </View>

<Text style={styles.headingText} >Photos</Text>
<View style={{}} >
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
</View>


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
 flexDirection:'row',
 marginTop:40,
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
  idText:{
    alignSelf:'center',
    textAlign:'center',
    flex:1,
    marginRight:36,
    fontSize:14,
    color:Color.primary,
    lineHeight:16,
  },
  headingText:{
    fontSize:15,
    fontWeight:'500',
    marginVertical:14,
  },
});