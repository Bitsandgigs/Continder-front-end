import React, { useRef } from "react";
import {
  View,
  Image,
  Dimensions,
  Animated,
  StyleSheet,
} from "react-native";

import { ImageIndex } from "../theme/ImageIndex";
import { Color } from "../theme/Colors";


const { width } = Dimensions.get("window");

const ITEM_WIDTH = width * 0.7;
const ITEM_SPACING = (width - ITEM_WIDTH) / 2;

const data = [
  { id: 1, image: ImageIndex.girl2 },
  { id: 2, image: ImageIndex.girl2 },
  { id: 3, image: ImageIndex.girl2 },
];

export default function CarouselCom() {
  const scrollX = useRef(new Animated.Value(0)).current;
        const [currentIndex, setCurrentIndex] = React.useState(0);

  return (
    <View style={styles.container}>
      {/* Carousel */}
      <Animated.FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={ITEM_WIDTH}
        decelerationRate="fast"
        bounces={false}
        contentContainerStyle={{
          paddingHorizontal: ITEM_SPACING,
        }}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: true }
        )}
        renderItem={({ item, index }) => {
          const inputRange = [
            (index - 1) * ITEM_WIDTH,
            index * ITEM_WIDTH,
            (index + 1) * ITEM_WIDTH,
          ];

          const scale = scrollX.interpolate({
            inputRange,
            outputRange: [0.85, 1, 0.85],
            extrapolate: "clamp",
          });

          const opacity = scrollX.interpolate({
            inputRange,
            outputRange: [0.7, 1, 0.7],
            extrapolate: "clamp",
          });

          return (
            <View style={{ width: ITEM_WIDTH }}>
              <Animated.View
                style={[
                  styles.imageContainer,
                  { transform: [{ scale }], opacity },
                ]}
              >
                <Image source={item.image} style={styles.image} />
              </Animated.View>
            </View>
          );
        }}

         onMomentumScrollEnd={(e) => {
          const offsetX = e.nativeEvent.contentOffset.x;
          const newIndex = Math.round(offsetX / ITEM_WIDTH);
          setCurrentIndex(newIndex);
        }}
      />

      {/* Pagination Dots */}


{/* <View style={styles.pagination}>
  {data.map((_, i) => {
    const active = Animated.divide(scrollX, ITEM_WIDTH);
    
    const opacity = active.interpolate({
      inputRange: [i - 1, i, i + 1],
      outputRange: [0.3, 1, 0.3],
      extrapolate: 'clamp'
    });

    const scale = active.interpolate({
      inputRange: [i - 1, i, i + 1],
      outputRange: [1, 1, 1],
      extrapolate: 'clamp'
    });

    return (
      <Animated.View
        key={i}
        style={[
          styles.dot,
          { 
            opacity,
            transform: [{ scale }],
            backgroundColor: i === Math.round(active._value) 
              // ? Color.primaryLight 
              ?Color.transparentBg
              // : Color.transparentBg
              : Color.primary 
          }
        ]}
      />
    );
  })}
</View> */}

<View style={styles.pagination}>
        {data.map((_, i) => {
          const inputRange = [
            (i - 1) * ITEM_WIDTH,
            i * ITEM_WIDTH,
            (i + 1) * ITEM_WIDTH,
          ];

          const opacity = scrollX.interpolate({
            inputRange,
            outputRange: [0.3, 1, 0.3],
            extrapolate: 'clamp'
          });

          const scale = scrollX.interpolate({
            inputRange,
            outputRange: [1, 1, 1],
            extrapolate: 'clamp'
          });

          return (
            <Animated.View
              key={i}
              style={[
                styles.dot,
                { 
                  opacity,
                  transform: [{ scale }],
                  backgroundColor: i === currentIndex 
                    ? Color.primaryMedium 
                    : Color.transparentBg
                }
              ]}
            />
          );
        })}
      </View> 


    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    // backgroundColor: "#fff",
    justifyContent: "center",
  },
  imageContainer: {
    borderRadius: 20,
    overflow: "hidden",
    // backgroundColor: "red",
    elevation: 5,
  },
  image: {
    width: "100%",
    height: 300,
    resizeMode: "cover",
  },
  pagination: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 30,
  },
dot: {
  width: 8,
  height: 8,
  borderRadius: 5,
  marginHorizontal: 4,
},


});
