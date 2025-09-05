import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

const NoDataComponent = ({ message = "No Data Found", image = require('../../assets/problem.png') }) => {
  return (
    <View style={styles.container}>
      <Image
        source={image}
        style={styles.image}
        resizeMode="contain"
      />
      <Text style={styles.text}>{message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  image: {
    width: 60,
    height: 60,
    marginBottom: 10,
    tintColor: 'grey',
  },
  text: {
    fontSize: 16,
    color: '#777',
  },
});

export default NoDataComponent;
