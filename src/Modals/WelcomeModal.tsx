import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';

import { Color } from '../theme/Colors';
import { ImageIndex } from '../theme/ImageIndex';
const WelcomeModal = ({ onContinue }) => {
    return (
        <View style={[styles.modalContent, styles.welcomeModal]}>
            <Text style={styles.welcomeTitle}>WELCOME!</Text>
            <View style={styles.coinContainer} >
                <Image source={ImageIndex.dollor} style={styles.dollorImg} resizeMode='contain' />

                <Text style={styles.welcomeSubtitle}>+81</Text>
            </View>
            <Text style={styles.welcomePrize}>YOU'VE WON FREE COIN
            </Text>

            <TouchableOpacity
                style={styles.modalButton}
                onPress={onContinue}
            >
                <Text style={styles.modalButtonText}>Continue</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    modalContent: {
        width: '90%',
        borderRadius: 20,
        padding: 25,
        alignItems: 'center',
    },
    welcomeModal: {
        backgroundColor: Color.primary,
    },
    welcomeTitle: {
        fontSize: 25,
        fontWeight: 'bold',
        color: Color.textWhite,
        marginBottom: 10,
    },
    coinContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    welcomeSubtitle: {
        fontSize: 59,
        fontWeight: 'bold',
        color: Color.textWhite,
        marginBottom: 5,
    },
    dollorImg: {
        height: 100,
        width: 100,
        marginRight: 12,
    },
    welcomePrize: {
        fontSize: 25,
        // alignSelf:'center',
        // flex: 1,
         marginVertical: 10,    
        textAlign: 'center',
        fontWeight: '900',
        color: Color.textWhite,
        // marginBottom: 30,
    },
    modalButton: {
        // backgroundColor: Color.primary,
        borderColor: Color.white,
        borderWidth: 1,
        paddingVertical: 12,
        paddingHorizontal: 30,
        borderRadius: 25,
        width: '90%',
        alignItems: 'center',
    },
    modalButtonText: {
        color: Color.textWhite,
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default WelcomeModal;