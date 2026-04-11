import React from 'react';
import { View, StyleSheet } from 'react-native';

const Questao7 = () => {
  return (
    <View style={[styles.container, { flexDirection: 'row', flexWrap: 'wrap' }]}>
      <View style={styles.smallBox} />
      <View style={styles.smallBox} />
      <View style={styles.smallBox} />
      <View style={styles.smallBox} />
      <View style={styles.smallBox} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 50,
  },
  smallBox: {
    width: 80,
    height: 80,
    backgroundColor: 'blue',
    margin: 5,
  },
});

export default Questao7;