import React from 'react';
import { View, Image, Text, StyleSheet } from 'react-native';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from '../common/metriecs';

const FooterComponent = () => {
  return (
    <View style={styles.footer}>
      <Image
        source={require('../../assets/app-logo.png')} // Replace with actual local path
        style={styles.footerLogo}
        resizeMode="contain"
      />
      <View style={styles.textContainer}>
        <Text style={styles.title}>SCHOOL MANTRA</Text>
        <Text style={styles.subtitle}>powered by INFRANIX Technologies</Text>
      </View>
    </View>
  );
};

// const styles = StyleSheet.create({
//   footer: {
//     backgroundColor: '#F9F9F5',
//     paddingVertical: 10,
//     paddingHorizontal: 16,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderTopWidth: 0.5,
//     borderTopColor: 'grey',
//   },
//   footerLogo: {
//     width: 60,
//     height: 60,
//     marginRight: 20,
//   },
//   textContainer: {
//     flexDirection: 'column',
//   },
//   title: {
//     fontSize: 18,
//     fontWeight: '700',
//     color: '#000',
//   },
//   subtitle: {
//     fontSize: 10,
//     color: '#888',
//     marginTop: -6,
//   },
// });


const styles = StyleSheet.create({
  footer: {
    backgroundColor: '#F9F9F5',
    paddingVertical: responsiveHeight(8),
    paddingHorizontal: responsiveWidth(4),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderTopWidth: 0.5,
    borderTopColor: 'grey',
  },
  footerLogo: {
    width: responsiveWidth(30),
    height: responsiveWidth(35),
    marginRight: responsiveWidth(8),
  },
  textContainer: {
    flexDirection: 'column',
  },
  title: {
    fontSize: responsiveFontSize(18),
    fontWeight: '700',
    color: '#000',
  },
  subtitle: {
    fontSize: responsiveFontSize(10),
    color: '#888',
    marginTop: responsiveHeight(-3),
},
});

export default FooterComponent;
