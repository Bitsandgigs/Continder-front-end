import React, { useMemo } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, FlatList, Dimensions } from 'react-native';
import { ImageIndex } from '../theme/ImageIndex';

const screenWidth = Dimensions.get('window').width;
const CARD_SIZE = (screenWidth - 80) / 2;

const       PostCardCom = ({ images = [], onAddPress }) => {
  // Data process karo
  const data = useMemo(() => {
    // Pehle se existing isAdd wale ko filter out karo
    const filtered = images.filter(item => !item.isAdd);
    // Naya array banao jisme 0 index pe add card ho
    return [{ isAdd: true }, ...filtered];
  }, [images]);

  const renderItem = ({ item }) => {
    return (
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.7}
        onPress={() => {
          if (item.isAdd && onAddPress) {
            onAddPress();
          }
        }}
      >
        {item.isAdd ? (
          <View style={styles.addContainer}>
             <Image source={ImageIndex.plusImg} style={styles.plusImg} />
          </View>
        ) : (
          <Image
            source={item.local ? item.local : { uri: item.uri }}
            style={styles.image}
          />
        )}
      </TouchableOpacity>
    );
  };

  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      keyExtractor={(_, index) => index.toString()}
      numColumns={2}
      columnWrapperStyle={{ justifyContent: 'flex-start', gap: 20 }}
      contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 10 , }}
      showsVerticalScrollIndicator={false}
    />
  );
};

const styles = StyleSheet.create({
  card: {
    width: CARD_SIZE,
    height: CARD_SIZE + 10,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom:10,
  },
  addContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    // backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
  },
  plus: {
    fontSize: 40,
    fontWeight: '300',
    color: '#000',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
    plusImg: {
    height: 25,
    width: 25,
  },
});

export default PostCardCom;
