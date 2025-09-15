


    import { 
    Image, 
    ImageBackground, 
    Keyboard, 
    KeyboardAvoidingView, 
    Platform, 
    ScrollView, 
    StyleSheet, 
    Text, 
    TouchableOpacity, 
    View,
    TextInput
    } from 'react-native'
    import React, { useCallback, useEffect, useState } from 'react'
    import { ImageIndex } from '../../theme/ImageIndex'
    import { Color } from '../../theme/Colors'
    import { useFocusEffect, useNavigation } from '@react-navigation/native'

        const OtpVerification = ({ 
        title = "OTP Verification",
        subtitle = "Type the verification code we've sent you",
        resendText = "I didn't get the Code",
        buttonText = "Verify",
        onVerify,
        onResend
        }) => {
        const navigation = useNavigation();
        const [otp, setOtp] = useState(['', '', '', '']);
        const [keyboardVisible, setKeyboardVisible] = useState(false);
        const [logoMargin, setLogoMargin] = useState(180);
        const inputs = Array(4).fill(0).map((_, i) => React.createRef());
const [timer, setTimer] = useState(30);
        useEffect(() => {
            const keyboardDidShowListener = Keyboard.addListener(
            'keyboardDidShow',
            () => {
                setKeyboardVisible(true);
                setLogoMargin(80);
            }
            );
            const keyboardDidHideListener = Keyboard.addListener(
            'keyboardDidHide',
            () => {
                setKeyboardVisible(false);
                setLogoMargin(180);
            }
            );

            return () => {
            keyboardDidShowListener.remove();
            keyboardDidHideListener.remove();
            };
        }, []);



        const handleChangeText = (text, index) => {
            const newOtp = [...otp];
            newOtp[index] = text;
            setOtp(newOtp);

            // Auto focus next input
            if (text && index < 3) {
            inputs[index + 1].current.focus();
            }
            
            // Submit if last digit entered
            if (index === 3 && text) {
            handleVerify();
            }
        };

        const handleKeyPress = (e, index) => {
            if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
            inputs[index - 1].current.focus();
            }
        };

        const handleVerify = () => {
            const code = otp.join('');
            if (code.length === 4) {
            onVerify ? onVerify(code) : navigation.navigate('SetName');
            }
        };

        // const handleResend = () => {
        //     onResend ? onResend() : console.log('Resend code requested');
        // };


        const handleResend = () => {
  if (timer === 0) {
    onResend ? onResend() : console.log('Resend code requested');
    setTimer(30); // reset timer
  }
};

useEffect(() => {
  let interval;
  if (timer > 0) {
    interval = setInterval(() => {
      setTimer(prev => prev - 1);
    }, 1000);
  }
  return () => clearInterval(interval);
}, [timer]);




// Inside component
useFocusEffect(
  useCallback(() => {
    // Reset OTP when screen comes into focus
    setOtp(['', '', '', '']);
    // Optional: reset focus to first input
    inputs[0]?.current?.focus();
  }, [])
);


        return (
            <ImageBackground style={styles.imageBackground} source={ImageIndex.homesingleBg}>
            <KeyboardAvoidingView 
                style={{flex: 1}}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 40 : 0}
            >
                <ScrollView
                contentContainerStyle={{ flexGrow: 1, paddingBottom: 40 }}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
                >
                <View style={[styles.logoContainer, { marginTop: logoMargin }]}>
                    <Image style={styles.appLogo} source={ImageIndex.appLogo} resizeMode='contain' />
                    <Text style={styles.logoText}>App Logo</Text>
                </View>

                <Text style={styles.mobileText}>{title}</Text>
                
                <View style={styles.footerContainer}>
                    <TouchableOpacity style={styles.loginContainer}>
                    <Text style={styles.loginText}>{subtitle}</Text>
                    </TouchableOpacity>

                    {/* <View style={styles.otpContainer}>
                    {otp.map((digit, index) => (
                        <TextInput
                        key={index}
                        ref={inputs[index]}
                        style={styles.otpInput}
                        value={digit}
                        onChangeText={(text) => handleChangeText(text, index)}
                        onKeyPress={(e) => handleKeyPress(e, index)}
                        keyboardType="number-pad"
                        maxLength={1}
                        textContentType="oneTimeCode"
                        autoFocus={index === 0}
                        />
                    ))}
                    </View> */}

<View style={styles.otpContainer}>
  {otp.map((digit, index) => (
    <TextInput
      key={index}
      ref={inputs[index]}
      style={[
        styles.otpInput,
        { borderColor: digit ? Color.primary : Color.primaryLight } // condition
      ]}
      value={digit}
      onChangeText={(text) => handleChangeText(text, index)}
      onKeyPress={(e) => handleKeyPress(e, index)}
      keyboardType="number-pad"
      maxLength={1}
      textContentType="oneTimeCode"
      autoFocus={index === 0}
    />
  ))}
</View>


                    <TouchableOpacity 
                    style={[styles.btnContainier, {marginTop: 20}]}
                    onPress={handleVerify}
                    >
                    <Text style={[styles.btnText, { marginLeft: 6 }]}>{buttonText}</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.privacyContainer} onPress={handleResend}>
                    <Text style={styles.privacyText}>
                        {resendText.split('Code')[0]}
                        <Text style={{color: Color.primaryMedium, marginRight: 4}}>
                        Code
                        </Text>
                        {resendText.split('Code')[1]}
                    </Text>
                    </TouchableOpacity>
                    
                </View>
                </ScrollView>
            </KeyboardAvoidingView>
            </ImageBackground>
        )
        }

        const styles = StyleSheet.create({
        imageBackground: {
            flex: 1,
        },
        logoContainer: {
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: 180,
        },
        appLogo: {
            height: 38,
            width: 45,
        },
        logoText: {
            fontSize: 30,
            marginLeft: 8,
            fontWeight: '700',
            lineHeight: 40,
            color: Color.textLogo,
        },
        mobileText: {
            fontSize: 34,
            fontWeight: '700',
            color: Color.textColor,
            alignSelf: 'center',
            marginTop: 120,
        },
        footerContainer: {
            paddingHorizontal: 30,
        },
    loginContainer: {
        marginTop: 25,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },
    loginText: {
        fontSize: 12,
        color: Color.textLight,
        textAlign: 'center'
    },
    otpContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginHorizontal: 20,
        marginBottom: 20
    },
    otpInput: {
        width: 50,
        height: 50,
        borderWidth: 1,
        borderColor: Color.primaryLight,
        borderRadius: 10,
        textAlign: 'center',
        fontSize: 20,
        backgroundColor: Color.textWhite,
        color: Color.textColor
    },
    btnContainier: {
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Color.primary,
        height: 50,
        borderRadius: 20,
    },
    btnText: {
        color: Color.textWhite,
        fontSize: 14,
        lineHeight: 18,
        fontWeight: '700',
    },
    privacyContainer: {
        flexDirection: 'row', 
        marginTop: 24, 
        alignItems: 'center',
        justifyContent: 'center',
    },
    privacyText: {
        fontSize: 14,
        color: Color.textColor,
        alignItems: 'center',
        justifyContent: 'center',
    },
    })

    export default OtpVerification