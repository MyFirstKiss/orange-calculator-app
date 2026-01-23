import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import HomeScreen from './src/screens/HomeScreen';
import DataScreen from './src/screens/DataScreen';
import CalculatorScreen from './src/screens/CalculatorScreen';
import LivePricesScreen from './src/screens/LivePricesScreen';

type Screen = 'home' | 'data' | 'calculator' | 'liveprices';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <HomeScreen onNavigate={setCurrentScreen} />;
      case 'data':
        return <DataScreen onNavigate={setCurrentScreen} />;
      case 'calculator':
        return <CalculatorScreen onNavigate={setCurrentScreen} />;
      case 'liveprices':
        return <LivePricesScreen onNavigate={setCurrentScreen} />;
      default:
        return <HomeScreen onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <View style={styles.container}>
      {renderScreen()}
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
