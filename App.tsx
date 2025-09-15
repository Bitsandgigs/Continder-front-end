/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

//  9328303905
import { NewAppScreen } from '@react-native/new-app-screen';
import { LogBox, StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import RootNavigator from './src/navigation';
function App() {
  LogBox.ignoreAllLogs(true); 
  const isDarkMode = useColorScheme() === 'dark';

  return (
     <NavigationContainer
     >
      <RootNavigator />
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
