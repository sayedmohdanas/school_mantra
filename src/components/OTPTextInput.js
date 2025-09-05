import {StyleSheet} from 'react-native';
import React from 'react';
import OTPInput from 'react-native-otp';
const OTPTextInput = ({value, onChange}) => {
  return (
    <OTPInput
      value={value}
      onChange={onChange}
      tintColor="#FB6C6A"
      offTintColor="#BBBCBE"
      otpLength={5}
      cellStyle={styles.cell}
    />
  );
};
const styles = StyleSheet.create({
  cell: {
    width: 55,
    height: 55,
    fontSize: 22,
    borderRadius: 14,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: 'red',
    shadowColor: '#1050e6',
    shadowOpacity: 0.15,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowRadius: 8.3,
    elevation: 10,
  },
  myshadow: {
    shadowColor: '#1050e6',
    shadowOpacity: 0.15,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowRadius: 8.3,
    elevation: 10,
  },
});
export default OTPTextInput;
