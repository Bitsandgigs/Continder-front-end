// import React, { useState } from 'react';
// import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
// import { Color } from '../theme/Colors';

// const CoinSelectionCom = () => {
//   const [selectedOption, setSelectedOption] = useState(1); // Default to first option

//   const options = [
//     { id: 1, title: "Girls", subtitle: "9 Colms" },
//     { id: 2, title: "Boys", subtitle: "9 Colns" },
//     { id: 3, title: "Both", subtitle: "Free" }
//   ];

//   return (
//     <View style={styles.container}>
//       <View style={styles.selectionBox}>
//         {options.map((option) => (
//           <TouchableOpacity
//             key={option.id}
//             style={[
//               styles.option,
//               selectedOption === option.id && styles.selectedOption
//             ]}
//             onPress={() => setSelectedOption(option.id)}
//             activeOpacity={0.8}
//           >
//             <Text style={[
//               styles.title,
//               selectedOption === option.id && styles.selectedTitle
//             ]}>
//               {option.title}
//             </Text>
//             <Text style={[
//               styles.subtitle,
//               selectedOption === option.id && styles.selectedSubtitle
//             ]}>
//               {option.subtitle}
//             </Text>
//           </TouchableOpacity>
//         ))}
//       </View>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     // paddingHorizontal: 20,
//     marginVertical: 15,
//   },
//   selectionBox: {
//     flexDirection: 'row',
//     backgroundColor: '#F8F8F8',
//     borderRadius: 20,
//     marginHorizontal:20,
//     // padding: 5,
//     justifyContent: 'space-between',
//   },
  
//   option: {
//     overflow:'hidden',
//     // overlayColor:'hide'
//     width: '32%',
//     paddingVertical: 12,
//     // borderRadius: 8,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   selectedOption: {
//     backgroundColor: Color.primary,
//   },
//   title: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: Color.textColor,
//     marginBottom: 4,
//   },
//   selectedTitle: {
//     color: Color.textWhite,
//     fontWeight: '700',
//   },
//   subtitle: {
//     fontSize: 14,
//     color: Color.textLight,
//   },
//   selectedSubtitle: {
//     color: Color.textWhite,
//   },
// });

// export default CoinSelectionCom;




import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { Color } from '../theme/Colors';
import { ImageIndex } from '../theme/ImageIndex';

const CoinSelectionCom = () => {
  const [selectedOption, setSelectedOption] = useState(1);

  const options = [
    { id: 1, title: "Girls", subtitle: "9 Colms" },
    { id: 2, title: "Boys", subtitle: "9 Colns" },
    { id: 3, title: "Both", subtitle: "Free" }
  ];

  const getBorderRadiusStyle = (index) => {
    if (index === 0) { // First item (left)
      return {
        borderTopLeftRadius: 20,
        borderBottomLeftRadius: 20
      };
    } else if (index === options.length - 1) { // Last item (right)
      return {
        borderTopRightRadius: 20,
        borderBottomRightRadius: 20
      };
    }
    return {}; // Middle items - no border radius
  };

  return (
    <View style={styles.container}>
      <View style={styles.selectionBox}>
        {options.map((option, index) => (
          <TouchableOpacity
            key={option.id}
            style={[
              styles.option,
              getBorderRadiusStyle(index),
              selectedOption === option.id && styles.selectedOption
            ]}
            onPress={() => setSelectedOption(option.id)}
            activeOpacity={0.8}
          >
            
            <Text style={[
              styles.title,
              selectedOption === option.id && styles.selectedTitle
            ]}>
              {option.title}
            </Text>
                    <View style={{justifyContent:'center', alignItems:'center', flexDirection:'row'}} >
                                <Image source={ImageIndex.dollor} style={styles.coinIcon} />

            <Text style={[
              styles.subtitle,
              selectedOption === option.id && styles.selectedSubtitle
            ]}>
              {option.subtitle}
            </Text>
                    </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 15,
  },
  selectionBox: {
    flexDirection: 'row',
    backgroundColor: '#F8F8F8',
    borderRadius: 20,
    marginHorizontal: 20,
    overflow: 'hidden', // This ensures the borderRadius works properly
  },
  option: {
    width: '33.33%', // Equal width for all options
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedOption: {
    backgroundColor: Color.primary,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: Color.textColor,
    marginBottom: 4,
  },
  selectedTitle: {
    color: Color.textWhite,
    fontWeight: '700',
  },
    subtitle: {
    fontSize: 14,
    color: Color.textLight,
  },
  selectedSubtitle: {
    color: Color.textWhite,
  },
   coinIcon: {
    width: 16,
    height: 16,
    marginRight: 4,
  },
});

export default CoinSelectionCom;    