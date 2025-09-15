import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  ImageBackground,
  ScrollView,
  Image,
  Platform
} from 'react-native';
import { Color } from '../../theme/Colors';
import { useNavigation } from '@react-navigation/native';
import { ImageIndex } from '../../theme/ImageIndex';

const GenderSelect = () => {
  const navigation = useNavigation();
  const [selectedGender, setSelectedGender] = useState(null);

  const handleContinue = () => {
    if (selectedGender) {
      navigation.navigate('MainApp'); // Replace with your actual screen name
    }
  };

  return (
    <ImageBackground 
      style={styles.container}
      source={ImageIndex.homesingleBg} // Replace with your actual background image
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
         {/* Header */}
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
                  </View>
        <View style={styles.content}>
          <Text style={styles.title}>I am a</Text>
          
          <View style={styles.genderOptions}>
            <TouchableOpacity 
              style={[
                styles.genderButton, 
                selectedGender === 'female' && styles.selectedGender
              ]}
              onPress={() => setSelectedGender('female')}
              activeOpacity={0.7}
            >
               
              <Text style={[
                styles.genderText,
                selectedGender === 'female' && styles.selectedGenderText
              ]}>
                Female
              </Text>
                           <Image source={ImageIndex.checkImg}  style={[styles.checkImg, {tintColor: selectedGender === 'female'? Color.white:Color.primaryLight }]} 

                resizeMode='contain'
                />
            </TouchableOpacity>

            <TouchableOpacity 
              style={[
                styles.genderButton, 
                selectedGender === 'male' && styles.selectedGender
              ]}
              onPress={() => setSelectedGender('male')}
              activeOpacity={0.7}
            >
              <Text style={[
                styles.genderText,
                selectedGender === 'male' && styles.selectedGenderText
              ]}>
                Male
              </Text>
               <Image source={ImageIndex.checkImg}  style={[styles.checkImg, {tintColor: selectedGender === 'male'? Color.white:Color.primaryLight }]} 
                resizeMode='contain'
                />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      <TouchableOpacity 
        style={[
          styles.continueButton,
          !selectedGender && styles.disabledButton
        ]}
        onPress={handleContinue}
        disabled={!selectedGender}
        activeOpacity={0.8}
      >
        <Text style={styles.continueButtonText}>Continue</Text>
      </TouchableOpacity>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 20,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,

marginTop:20,
    // justifyContent: 'center',
    // alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Color.textColor,
    marginBottom: 40,
  },
  genderOptions: {
    width: '100%',
    alignItems: 'center',
    gap: 20,
  },
  genderButton: {
    paddingHorizontal:20,
    width: '100%',
    flexDirection:'row',
    // paddingVertical: 18,
    height:58,
    // backgroundColor: Color.white,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: Color.primaryLight,
  },
  selectedGender: {
    backgroundColor: Color.primaryMedium,
    borderColor: Color.primary,
    borderWidth:0,
  },
  checkImg:{
    height:20,
    width:20,
  },
  genderText: {
    fontSize: 16,
    fontWeight: '400',
    color: Color.textColor,
  },
  selectedGenderText: {
     fontSize: 16,
    fontWeight: '700',
    color: Color.textWhite,
  },
  continueButton: {
    backgroundColor: Color.primary,
    paddingVertical: 16,
    marginHorizontal: 20,
    marginBottom: 30,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },
  disabledButton: {
    backgroundColor: Color.primary,
  },
  continueButtonText: {
    color: Color.textWhite,
    fontSize: 16,
    fontWeight: '600',
  },
    header: {
      paddingHorizontal: 20,
      paddingTop: Platform.OS === 'ios' ? 60 : 40,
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
});

export default GenderSelect;