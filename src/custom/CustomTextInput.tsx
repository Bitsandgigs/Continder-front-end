// // import React from 'react';
// // import { View, TextInput, StyleSheet, Text } from 'react-native';

// // const CustomTextInput = ({
// //   value,
// //   onChangeText,
// //   placeholder,
// //   secureTextEntry = false,
// //   keyboardType = 'default',
// //   style,
// //   error,
// // }) => {
// //   return (
// //     <View style={{ marginBottom: 15 }}>
// //       <TextInput
// //         value={value}
// //         onChangeText={onChangeText}
// //         placeholder={placeholder}
// //         secureTextEntry={secureTextEntry}
// //         keyboardType={keyboardType}
// //         style={[styles.input, style]}
// //         placeholderTextColor="#999"
// //       />
// //       {error ? <Text style={styles.error}>{error}</Text> : null}
// //     </View>
// //   );
// // };

// // const styles = StyleSheet.create({
// //   input: {
// //     borderWidth: 1,
// //     borderColor: '#f06277',
// //     borderRadius: 10,
// //     paddingHorizontal: 15,
// //     paddingVertical: 12,
// //     fontSize: 16,
// //     color: '#000',
// //     backgroundColor: '#fff',
// //   },
// //   error: {
// //     fontSize: 12,
// //     color: 'red',
// //     marginTop: 5,
// //   },
// // });

// // export default CustomTextInput;



// import React, { useState } from 'react';
// import { View, TextInput, StyleSheet, Text } from 'react-native';

// const CustomTextInput = ({
//   value,
//   onChangeText,
//   placeholder,
//   secureTextEntry = false,
//   keyboardType = 'default',
//   style,
//   error,
// }) => {
//   const [isFocused, setIsFocused] = useState(false);

//   return (
//     <View style={{ marginBottom: 15 }}>
//       <TextInput
//         value={value}
//         onChangeText={onChangeText}
//         placeholder={placeholder}
//         secureTextEntry={secureTextEntry}
//         keyboardType={keyboardType}
//         style={[
//           styles.input,
//           style,
//           isFocused && styles.inputFocused, // active hone par style add karega
//         ]}
//         placeholderTextColor="#999"
//         onFocus={() => setIsFocused(true)}
//         onBlur={() => setIsFocused(false)}
//       />
//       {error ? <Text style={styles.error}>{error}</Text> : null}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   input: {
//     borderWidth: 1,
//     borderColor: 'transparent', // default me border color chhupa diya
//     borderRadius: 10,
//     paddingHorizontal: 15,
//     paddingVertical: 12,
//     fontSize: 16,
//     color: '#000',
//     backgroundColor: '#fff',
//   },
//   inputFocused: {
//     borderColor: '#f06277', // focus hone par border color
//   },
//   error: {
//     fontSize: 12,
//     color: 'red',
//     marginTop: 5,
//   },
// });

// export default CustomTextInput;


import React, { useState } from 'react';
import { View, TextInput, StyleSheet, Text, Image } from 'react-native';
import { Color } from '../theme/Colors';

const CustomTextInput = ({
  value,
  onChangeText,
  placeholder,
  secureTextEntry = false,
  keyboardType = 'default',
  password = false,
  style,
  error,
  icon, // icon prop (optional)
  iconStyle, // icon ke liye style optional
}) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={{ marginBottom: 15 }}>
      <View style={[styles.inputContainer, isFocused && styles.inputFocused, style]}>
        {icon ? (
          <Image source={icon} style={[styles.icon, iconStyle]} resizeMode="contain" />
        ) : null}

        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          placeholderTextColor={Color.textColor}
          style={styles.input}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          passwordRules={password}
        />
      </View>

      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    // borderWidth: 1,
    // borderColor: 'transparent',
    borderRadius: 10,
    paddingHorizontal: 10,
    height:60,
        backgroundColor:Color.primaryMediuTrans,
borderColor:Color.primary,
    borderWidth:1,
  },
  inputFocused: {
    borderColor: '#f06277',
  },
  icon: {
    width: 20,
    height: 20,
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#000',
    paddingVertical: 12,
    // backgroundColor:Color.primaryMediuTrans,
    
  },
  error: {
    fontSize: 12,
    color: 'red',
    marginTop: 5,
  },
});

export default CustomTextInput;
