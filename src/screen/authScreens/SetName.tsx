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

export default function SetName() {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    navigation.navigate('GenderSelect');
  };

  return (
    <ImageBackground 
      style={styles.imageBackground} 
      source={ImageIndex.homesingleBg}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoidingView}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 40 : 0}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
        >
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

          {/* Content */}
          <View style={styles.content}>
            <Text style={styles.title}>Name</Text>
          

            <View style={styles.form}>
              <CustomTextInput
                value={email}
                onChangeText={setEmail}
                placeholder="Your Email"
                keyboardType="email-address"
              />

            </View>
          </View>
        </ScrollView>

        {/* Fixed Bottom Button */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={styles.loginBtn} 
            onPress={handleLogin}
            activeOpacity={0.8}
          >
            <Text style={styles.loginBtnText}>Continue</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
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
  content: {
    paddingHorizontal: 20,
    marginTop: 20,
  },
  title: {
    fontSize: 34,
    fontWeight: '700',
    color: Color.textColor,
    marginBottom: 10,
    // textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: Color.textLight,
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 20,
  },
  form: {
    gap: 15,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    right: 20,
  },
  loginBtn: {
    backgroundColor: Color.primary,
    height: 50,
    justifyContent: 'center',
    borderRadius: 25,
    alignItems: 'center',
    elevation: 3,
  },
  loginBtnText: {
    color: Color.textWhite,
    fontSize: 16,
    fontWeight: '600',
  },
});