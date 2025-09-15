import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { Color } from '../theme/Colors';
import { ImageIndex } from '../theme/ImageIndex';

const StoryComponent = ({ isNew, label, imageSource, onPress }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      {isNew ? (
        <>
          {/* "New" story (plus icon) */}
          <View style={styles.storyCircle}>
            <View style={styles.plusIconContainer}>
              <Image source={ImageIndex.plusImg} style={styles.plusImg} resizeMode='contain' />
            </View>
          </View>
          {/* Label only for New story */}
          <Text style={styles.storyLabel}>{label}</Text>
        </>
      ) : (
        <>
          {/* Normal story */}
          <View style={styles.innerCircle}>
            <Image source={imageSource} style={styles.storyImage} />
          </View>
          <Text style={styles.storyLabel}>{label}</Text>
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginRight: 15,
    width: 60,
  },
  storyCircle: {
    width: 56,
    height: 56,
    borderRadius: 35,
    borderWidth: 1,
    borderColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
  },
  plusImg: {
    height: 18,
    width: 18,
  },
  plusIconContainer: {
    width: 20,
    height: 20,
    borderRadius: 12.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  innerCircle: {
    width: 56,
    height: 56,
    borderRadius: 34,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Color.textColor,
    marginBottom: 5,
  },
  storyImage: {
    width: '88%',
    height: '88%',
    resizeMode: 'cover',
    borderWidth: 0.5,
    borderColor: Color.borderColor,
  },
  storyLabel: {
    fontSize: 13,
    color: '#000',
    fontWeight: '500',
  },
});

export default StoryComponent;






// import React from 'react';
// import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
// import { Color } from '../theme/Colors';
// import { ImageIndex } from '../theme/ImageIndex';

// const StoryComponent = ({ isNew, label, imageSource }) => {
//   return (
//     <TouchableOpacity style={styles.container}>
//       {isNew ? (
//         <>
//           {/* "New" story (plus icon) */}
//           <View style={styles.storyCircle}>
//             <View style={styles.plusIconContainer}>
//               <Image source={ImageIndex.plusImg} style={styles.plusImg} resizeMode='contain' />
//             </View>
//           </View>
//           {/* Label only for New story */}
//           <Text style={styles.storyLabel}>{label}</Text>
//         </>
//       ) : (
//         <>
//           {/* Normal story */}
//           <View style={styles.innerCircle}>
//             <Image source={imageSource} style={styles.storyImage} />
//           </View>
//         </>
//       )}
//     </TouchableOpacity>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     alignItems: 'center',
//     marginRight: 15,
//     width: 60,
//   },
//   storyCircle: {
//     width: 56,
//     height: 56,
//     borderRadius: 35,
//     borderWidth: 1,
//     borderColor: '#ccc',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom: 5,
//   },
//   plusImg: {
//     height: 18  ,
//     width: 18   ,
//   },
//   plusIconContainer: {
//     width: 20,
//     height: 20,
//     borderRadius: 12.5, 
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   innerCircle: {
//     width: 56,
//     height: 56,
//     borderRadius: 34,
//     backgroundColor: '#fff',
//     justifyContent: 'center',
//     alignItems: 'center',
//     overflow: 'hidden',
//     borderWidth: 1,
//     borderColor: Color.textColor,
//   },
//   storyImage: {
//     width: '88%',
//     height: '88%',
//     resizeMode: 'cover',
//     borderWidth: 0.5,
//     borderColor: Color.borderColor,
//   },
//   storyLabel: {
//     fontSize: 13,
//     color: '#000',
//     fontWeight: '500',
//   },
// });

// export default StoryComponent;
