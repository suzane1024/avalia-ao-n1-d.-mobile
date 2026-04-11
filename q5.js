import React from 'react';
import { View, StyleSheet } from 'react-native';

const Questao5 = () => {
  return (
    <View style={[styles.container, { flexDirection: 'row' }]}>
      <View style={styles.boxRed} />
      <View style={{ flex: 1, backgroundColor: 'orange' }} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, marginTop: 50 },
  boxRed: { width: 100, height: 100, backgroundColor: 'red' },
});

export default Questao5;