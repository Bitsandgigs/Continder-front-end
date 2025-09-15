import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,Modal
} from 'react-native';
import { ImageIndex } from '../../../theme/ImageIndex';
import { Color } from '../../../theme/Colors';
import BuyMoreCoin from '../../../Modals/BuyMoreCoin';
const MessageScreen = () => {
  const [search, setSearch] = useState('');

  const data = [
    { id: '1', name: 'Sarah G.', image: ImageIndex.messageUser },
    { id: '2', name: 'Sarah G.', image: ImageIndex.messageUser },
    { id: '3', name: 'Sarah G.', image: ImageIndex.messageUser },
    { id: '4', name: 'Sarah G.', image: ImageIndex.messageUser },
  ];
  const [buyMoreCoinModalVisible, sertBuyMoreCoinModalVisible] = useState(false);

  const renderItem = ({ item }) => (

    <TouchableOpacity style={styles.card} onPress={() => sertBuyMoreCoinModalVisible(true)} >
      <Image source={item.image} style={styles.avatar} />
      <Text style={styles.name}>{item.name}</Text>
      <TouchableOpacity style={styles.addBtn} onPress={() => sertBuyMoreCoinModalVisible(true)} >
        <Image source={ImageIndex.lightMsg} style={styles.addIcon} />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Search Bar */}
     <View style={styles.searchBar}>
            <Image style={styles.searchBarImg} source={ImageIndex.searchIcon}  />
            <TextInput
              placeholder="Search"
              placeholderTextColor="#535151ff"
              style={styles.input}
            />
          </View>

      {/* User List */}
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
      />


         <Modal
          animationType="fade"
          transparent={true}
          visible={buyMoreCoinModalVisible}
          onRequestClose={() => sertBuyMoreCoinModalVisible(false)}
        >
          <BuyMoreCoin
            onCancel={() => sertBuyMoreCoinModalVisible(false)}
            onContinue={() => {
              sertBuyMoreCoinModalVisible(false);
              // setCallModalVisible(true); // 👈 open private call modal after premium confirm
            }}
            navigationTrue={true}
          />
        </Modal>
    </View>
  );
};

export default MessageScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFD6E0', // light pink background
    padding: 15,
    paddingTop:40,
  },
  searchContainer: {
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 5,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFB6C1',
    borderRadius: 15,
    padding: 10,
    marginBottom: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    borderBottomWidth:2,
    borderBottomColor:'red'
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 12,
  },
  name: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    fontWeight: '500',
    color: '#000',
  },
  addBtn: {
    // backgroundColor: '#FF4D6D',
    padding: 8,
    borderRadius: 20,
  },
  addIcon: {
    width: 30,
    height: 30,
    tintColor:Color.primary,
    resizeMode: 'contain',
  },
   searchBar: {
      height: 50,
      width:'100%',
      flexDirection:'row',
      alignItems:'center',
      borderRadius: 15,
         backgroundColor:'rgba(252, 252, 252, 0.5)',
         borderColor:'rgb(152, 152, 152)',
  borderWidth:1,
      // justifyContent: "center",
      paddingHorizontal: 20,
      marginBottom: 20,
      // shadowColor: "#725b5bff",
      // shadowOpacity: 0.05,
      // shadowRadius: 5,
      // elevation: 3,
      // zIndex:44,
    },
   searchBarImg:{
      height:24,
      width:24,
      marginRight:16,
      marginLeft:10,
   },
      input: {
      fontSize: 16,
      lineHeight:20,
  
      color: Color.black,
      width:'90%',
  
    },
});
