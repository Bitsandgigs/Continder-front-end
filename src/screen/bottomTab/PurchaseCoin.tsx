import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, FlatList, ImageBackground } from 'react-native';
import { ImageIndex } from '../../theme/ImageIndex';
import { Color } from '../../theme/Colors';
import { useNavigation } from '@react-navigation/native';

const PurchaseCoin = () => {
  const navigation  = useNavigation();
  const [selected, setSelected] = useState(0);

  const coinPacks = [
    { coins: 150, price: 95 },
    { coins: 650, price: 590 },
    { coins: 1050, price: 820 },
    { coins: 2550, price: 1850 },
    { coins: 7050, price: 4800 },
  ];

  const renderItem = ({ item, index }) => {
    const isActive = selected === index;
    return (
      <TouchableOpacity
        style={[styles.card, isActive && styles.activeCard]}
        onPress={() => setSelected(index)}
      >
        <View style={styles.leftRow}>
          <Image
            source={ImageIndex.dollor} // apna coin icon yaha lagana
            style={styles.coinIcon}
          />
          {/* <Text style={[styles.coinText, isActive && styles.activeCoinText]}>{item.coins}</Text> */}
          <Text style={[styles.coinText]}>{item.coins}</Text>
        </View>
        {/* <Text style={[styles.priceText, isActive && styles.activePriceText]}> */}
        <Text style={[styles.priceText, isActive && styles.activePriceText]}>
          ₹ {item.price}.00
        </Text>
      </TouchableOpacity>
    );
  };

  return (
                <ImageBackground style={styles.imageBackground} source={ImageIndex.homeBg   } >
    {/* <View style={styles.container}> */}

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={()=> navigation.goBack()}  style={styles.backButton}>
          <Image
               source={ImageIndex.backArrow}   // apna back icon yaha lagana
            style={styles.backIcon}
          />
        </TouchableOpacity>
        <View style={styles.coinsBox}>
          <Text style={styles.myCoinsText}>My Coins :</Text>
          <Image
           source={ImageIndex.dollor}
            style={styles.smallCoinIcon}
            resizeMode='contain'
          />
          <Text style={styles.coinsValue}>120</Text>
        </View>
      </View>

      {/* Coin List */}
      <FlatList
        data={coinPacks}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ paddingVertical: 20 }}
      />

      {/* Continue Button */}
      <TouchableOpacity style={styles.continueBtn}>
        <Text style={styles.continueText}>Continue</Text>
      </TouchableOpacity>
    {/* </View> */}
    </ImageBackground>

  );
};

export default PurchaseCoin;

const styles = StyleSheet.create({
  imageBackground: {
    flex: 1,
    // backgroundColor: '#ffe6ec',
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:'space-between',
    marginTop: 40,
  },
  backButton: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 12,
  },
  backIcon: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  coinsBox: {
    flexDirection: 'row',
    alignItems: 'center',
alignSelf:'flex-end',
marginRight:-20,
    backgroundColor:Color.primary,
    paddingHorizontal: 14,
    paddingVertical: 8,
    // borderRadius: 12,
    borderTopLeftRadius:15,
    borderBottomLeftRadius:15,
    marginLeft: 12,
  },
  myCoinsText: {
    color: Color.textBlack,
    fontWeight: '700',
    fontSize: 18,
  },
  smallCoinIcon: {
    width: 36,
    height: 36,
    marginHorizontal: 6,
  },
  coinsValue: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 20,
  },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  activeCard: {
    borderWidth: 1.5,
    borderColor: '#e63946',
    backgroundColor: '#ffe6ec',
  },
  leftRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  coinIcon: {
    width: 22,
    height: 22,
    marginRight: 10,
  },
  coinText: {
    fontSize: 20,
    color: '#000',
    fontWeight: '700',
  },
  activeCoinText: {
    color: '#e63946',
  },
  priceText: {
    fontSize: 12    ,
    color: Color.primary,
    fontWeight: '400',
  },
  activePriceText: {
    fontWeight: '500',
  },
  continueBtn: {
    backgroundColor: '#e63946',
    paddingVertical: 14,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 'auto',
    marginBottom: 45,
  },
  continueText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});
