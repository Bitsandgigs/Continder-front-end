
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { Color } from '../theme/Colors';
import { ImageIndex } from '../theme/ImageIndex';

const AgeVerificationModal = ({ onVerify }) => {
  return (
    <View style={styles.modalContainer}>
      <View style={styles.modalContent}>
        <View style={styles.policySlideContainer} >
        <Text style={styles.modalTitle}>ZERO TOLERANCE POLICY</Text>

        </View>
        <Image source={ImageIndex.eighteenPlus} style={styles.eighteenPlusImg} />
        <Text style={styles.modalSubtitle}>Age Verification</Text>
        <Text style={styles.modalText}>
            You must be 18 years old or over to enter
            </Text>
        
        <TouchableOpacity 

          style={styles.modalButton} 
          onPress={onVerify}
          activeOpacity={0.8}
        >
          <Text style={styles.modalButtonText}>I am 18 or Older - Enter</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    width: '100%',

    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  modalContent: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
    elevation: 5,
  },
   policySlideContainer: {
    alignSelf: 'flex-start', // This makes it align left
    backgroundColor: Color.primary,
    // paddingVertical: 8,
    height:38,
    justifyContent:'center',
    alignItems:'center',
    paddingHorizontal: 14,
    borderTopRightRadius: 20,
    borderBottomRightRadius: 20,
    marginBottom: 40,
    // left:0,
    marginLeft: -20, // Counteracts the parent's padding
  },
  modalTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Color.textWhite,
    // marginBottom: 15,
    // textAlign: 'center',
    // textTransform: 'uppercase',
  },
  eighteenPlusImg:{
    height:50,
    marginBottom:24,
    width:50,
  },
  modalSubtitle: {
    fontSize: 15,
    fontWeight: '900',
    color: Color.textColor,
    marginBottom: 20,
    textAlign: 'center',
  },
  modalText: {
    fontSize: 14,
    color: Color.primary,
    marginBottom: 45,
    textAlign: 'center',
    lineHeight: 22,
  },
  modalButton: {
    height:44,
    // backgroundColor: Color.primary,
    // paddingVertical: 12,
    paddingHorizontal: 20,
    justifyContent:'center',
    borderColor:Color.primary,
    borderWidth:1,
    borderRadius: 20,
    // width: '80%',
    alignItems: 'center',
    // marginTop: 10,
  },
  modalButtonText: {
    color: Color.primary,
    fontSize: 16,
    fontWeight: '600',
  },
});

export default AgeVerificationModal;