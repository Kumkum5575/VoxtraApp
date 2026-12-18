
import 'react-native-gesture-handler';

import React from 'react';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import HomeScreen from './src/screens/HomeScreen';

const App = () => {
  return (
    <SafeAreaProvider>
      <SafeAreaView
        style={{ flex: 1, backgroundColor: '#F7F8FA' }}
        edges={['top', 'bottom']}
      >
        <HomeScreen />
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default App;
