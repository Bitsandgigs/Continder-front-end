import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Image, StyleSheet, ImageBackground, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Color } from '../theme/Colors';
import { ImageIndex } from '../theme/ImageIndex';
import Home from '../screen/bottomTab/Home';
import LiveScreen from '../screen/bottomTab/Live/LiveScreen';
import DiscoverScreen from '../screen/bottomTab/Discover/DiscoverScreen';
import MessageScreen from '../screen/bottomTab/Message/MessageScreen';
import HistoryCall from '../screen/bottomTab/History/HistoryCall';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  const navigation = useNavigation();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          height: 80,
          backgroundColor: Color.white,
          borderTopLeftRadius: 30,
          borderTopRightRadius: 30,
          position: 'absolute',
          alignItems:'center',
          paddingTop:10,
          elevation: 10,
        },
        tabBarActiveTintColor: Color.primary,
        tabBarInactiveTintColor: Color.primaryMedium,
      }}
    >
      {/* Discover */}
      <Tab.Screen
        name="discover"
        component={DiscoverScreen}
        options={{
          tabBarLabel: ({ focused }) =>
            focused ? <Text style={[styles.label, {marginTop:5,}]}>Discover</Text> : null,
          tabBarIcon: ({ color }) => (
            <Image source={ImageIndex.locationTab} style={[styles.icon, { tintColor: color , height:34, width:40}]} />
          ),
        }}
      />

      {/* Live */}
      <Tab.Screen
        name="LiveScreen"
        component={LiveScreen}
        options={{
          tabBarLabel: ({ focused }) =>
            focused ? <Text style={styles.label}>Followed</Text> : null,
          tabBarIcon: ({ color }) => (
            <Image source={ImageIndex.FollowTab} style={[styles.icon, { tintColor: color }]} />
          ),
        }}
      />

      {/* Home (Special Button) */}
      <Tab.Screen
        name="Home7"
        component={Home}
        options={{
          tabBarLabel: '',
          tabBarIcon: ({ focused }) => (
            <ImageBackground
              source={focused ? ImageIndex.tabCall : ImageIndex.inActivetabCall}
              style={styles.plusButton}
            >
              <Image style={styles.call} source={ImageIndex.callIcon} />
            </ImageBackground>
          ),
        }}
      />

      {/* Message */}
      <Tab.Screen
        name="MessageScreen"
        component={MessageScreen}
        options={{
          tabBarLabel: ({ focused }) =>
            focused ? <Text style={styles.label}>Messages</Text> : null,
          tabBarIcon: ({ color }) => (
            <Image source={ImageIndex.messageTab} style={[styles.icon, { tintColor: color }]} />
          ),
        }}
      />

      {/* History */}
      <Tab.Screen
        name="History"
        component={HistoryCall}
        options={{
          tabBarLabel: ({ focused }) =>
            focused ? <Text style={styles.label}>History</Text> : null,
          tabBarIcon: ({ color }) => (
            <Image source={ImageIndex.historyTab} style={[styles.icon, { tintColor: color }]} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  icon: {
    width: 26,
    height: 26,
    resizeMode: 'contain',
  },
  plusButton: {
    top: -20,
    width: 70,
    height: 70,
    justifyContent: 'center',
    alignItems: 'center',
  },
  call: {
    height: 26,
    width: 26,
    resizeMode: 'contain',
    tintColor: Color.white,
  },
  label: {
    fontSize: 11,
    fontFamily: 'OpenSans-SemiBold',
    color: Color.primary,
    marginTop: 3,
  },
});
