import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Color } from '../theme/Colors';
import { ImageIndex } from '../theme/ImageIndex';

const ProfileHeader = ({
  edit,
}) => { 
  return (
    <View style={styles.container}>
      {/* Profile Image with Edit Button */}
     
<View style={styles.imageContainer}>
        <Image 
          source={ImageIndex.userPhoto} // Replace with your image path
          style={styles.profileImage}
        />
        {edit &  <TouchableOpacity style={styles.editButton}>
          <Image 
            source={ImageIndex.editImg} // Replace with your edit icon
            style={styles.editIcon}
          />
        </TouchableOpacity>}
       
      </View>

      <View style={styles.rightContainer} >
         {/* Profile Name */}
      <Text style={styles.profileName}>Pandu_J</Text>
      
      {/* Stats Row */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>1</Text>
          <Text style={styles.statLabel}>Posts</Text>
        </View>
        
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>834</Text>
          <Text style={styles.statLabel}>Followers</Text>
        </View>
        
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>162</Text>
          <Text style={styles.statLabel}>Following</Text>
        </View>
      </View>
      </View>
      </View>
      

     

  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection:'row',
    alignItems: 'center',
    paddingVertical: 20,
  },
  imageContainer: {
    position: 'relative',
    marginBottom: 15,
    marginRight:20,
    // left:50,

  },
  profileImage: {
    width: 90,
    height: 90,
    borderRadius: 60,
  },
  editButton: {
    position: 'absolute',
    bottom: 1,
    left:64,
    // right: 130,
    backgroundColor: Color.editBg,
    width: 30,
    height: 30,
    borderRadius: 30    ,
    justifyContent: 'center',
    alignItems: 'center',
  },
  editIcon: {
    width: 10,
    height: 10,
    tintColor: Color.primary,
  },
  rightContainer:{
    // alignItems:'center',
    alignSelf:'flex-start',
    justifyContent:'center',
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Color.textColor,
    marginBottom: 15,
  },
  statsContainer: {
    flexDirection: 'row',
    //  alignSelf:'flex-start',
    justifyContent:'space-between',

    // justifyContent: 'space-between',
    // width: '50%',
  },
  statItem: {
    alignItems: 'center',
    // justifyContent:'space-between',
    marginRight:10,

    // width:'100%',
    // minWidth: 55,
  },
  statNumber: {
    fontSize: 16,
    fontWeight: '900',
    color: Color.textColor,
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 12,
    color: Color.textColor,
    textTransform: 'uppercase',
  },
});

export default ProfileHeader;