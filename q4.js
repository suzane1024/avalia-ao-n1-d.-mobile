import React from 'react';
import { View, StyleSheet } from 'react-native';

const Questao4 = () => {
  return (
    <View style={[styles.container, { flexDirection: 'row' }]}>
      <View style={{ flex: 1, backgroundColor: 'red' }} />
      <View style={{ flex: 2, backgroundColor: 'orange' }} />
      <View style={{ flex: 3, backgroundColor: 'green' }} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 50,
  },
});

export default Questao4;