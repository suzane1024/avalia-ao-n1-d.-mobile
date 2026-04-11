import React from 'react';
import { View, StyleSheet } from 'react-native';

const Questao3 = () => {
  return (
    <View style={[styles.container, { flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'flex-end' }]}>
      <View style={styles.boxRed} />
      <View style={styles.boxOrange} />
      <View style={styles.boxGreen} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 50,
  },
  boxRed: {
    width: 100,
    height: 100,
    backgroundColor: 'red',
  },
  boxOrange: {
    width: 100,
    height: 100,
    backgroundColor: 'orange',
  },
  boxGreen: {
    width: 100,
    height: 100,
    backgroundColor: 'green',
  },
});

export default Questao3;