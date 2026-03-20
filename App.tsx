import React, {useEffect} from 'react';
import {View, Text, StyleSheet} from 'react-native';

const App = () => {
  useEffect(() => {
    console.log('TRACE app started');
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>TRACE</Text>
      <Text style={styles.sub}>Eat Smart.</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0c0c0e',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: '#F5A623',
    fontSize: 48,
    fontWeight: 'bold',
    letterSpacing: 8,
  },
  sub: {
    color: '#888888',
    fontSize: 16,
    marginTop: 8,
  },
});

export default App;