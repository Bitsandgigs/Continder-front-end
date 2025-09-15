import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import TabNavigator from './TabNavigator';
import Home from '../screen/bottomTab/Home';
import OtherProfileScreen from '../screen/bottomTab/OtherProfileScreen';
import WelcomeScreen from '../screen/authScreens/WelcomeScreen';
import LandingScreen from '../screen/authScreens/LandingScreen';
import SignIn from '../screen/authScreens/SignIn';
import SignInWithEmail from '../screen/authScreens/SignInWithEmail';
import MobileLogin from '../screen/authScreens/MobileLogin';
import OtpVerification from '../screen/authScreens/OtpVerification';
import GenderSelect from '../screen/authScreens/GenderSelect';
import Profilescreen from '../screen/bottomTab/Profilescreen';
import PurchaseCoin from '../screen/bottomTab/PurchaseCoin';
import SearchFriend from '../screen/bottomTab/SearchFriend';
import VideoCallScreen from '../screen/bottomTab/VideoCallScreen';
import SetName from '../screen/authScreens/SetName'
import LiveStream from '../screen/bottomTab/Discover/LiveStream';
import VideoMsgScreen from '../screen/bottomTab/Message/VideoMsgScreen';
import NotificationScreen from '../screen/bottomTab/History/Notification';
import SpashScreen from '../screen/SpashScreen';
const Stack = createNativeStackNavigator();

export default function StackNavigator() {
  return (
    
    <Stack.Navigator screenOptions={{ headerShown: false }}>

      {/* <Stack.Screen name="Home1" component={Home} /> */}
      <Stack.Screen name="SpashScreen" component={SpashScreen} />
        <Stack.Screen name="WelcomeScreen" component={WelcomeScreen} />
        <Stack.Screen name="LandingScreen" component={LandingScreen} />
        <Stack.Screen name="SignIn" component={SignIn} />
        <Stack.Screen name="SignInWithEmail" component={SignInWithEmail} />
    {/*     <Stack.Screen name="Home" component={Home} /> */}
        <Stack.Screen name="MobileLogin" component={MobileLogin} />
        <Stack.Screen name="OtpVerification" component={OtpVerification} />
        <Stack.Screen name="SetName" component={SetName} />
        <Stack.Screen name="GenderSelect" component={GenderSelect} />
        <Stack.Screen name="Profilescreen" component={Profilescreen} />
        <Stack.Screen name="PurchaseCoin" component={PurchaseCoin} />
        <Stack.Screen name="SearchFriend" component={SearchFriend} />
        <Stack.Screen name="VideoCallScreen" component={VideoCallScreen} />
        <Stack.Screen name="LiveStream" component={LiveStream} />
        <Stack.Screen name="VideoMsgScreen" component={VideoMsgScreen} />
        {/* <Stack.Screen name="OtherProfileScreen" component={OtherProfileScreen} /> */}
        <Stack.Screen name="NotificationScreen" component={NotificationScreen} />
      <Stack.Screen name="MainApp" component={TabNavigator} />
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="OtherProfileScreen" component={OtherProfileScreen} />


      {/* Bottom Tab */}
    </Stack.Navigator>
  );
}
