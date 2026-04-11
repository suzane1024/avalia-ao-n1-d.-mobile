import React from 'react';
import { View, StyleSheet, Text, Image } from 'react-native';

const Questao8 = () => {
  return (
    <View style={styles.card}>
      <Image 
        source={{ uri: 'https://github.com/suzane1024/avalia-ao-n1-d.-mobile/blob/main/passaro%20no%20muro.jpeg?raw=true' }} 
        style={styles.image} 
      />
      
      <View style={styles.content}>
        <Text style={styles.title}>Pássaro no Muro</Text>
      </View>

      <View style={styles.buttonContainer}>
        <View style={styles.button} />
        <View style={styles.button} />
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  card: {
    margin: 20,
    borderWidth: 1,
    borderRadius: 10,
    backgroundColor: '#e4f7ff',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 150,
    backgroundColor: '#dceef3',
  },
  content: {
    padding: 15,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  description: {
    fontSize: 14,
    color: '#c9d7db',
    marginTop: 5,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    paddingTop: 0,
  },
  button: {
    width: '45%',
    height: 40,
    backgroundColor: 'greyish blue',
    borderRadius: 5,
  },
});

export default Questao8;