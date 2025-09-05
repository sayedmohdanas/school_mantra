import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  View,
  ScrollView,
  Image,
  Text,
  BackHandler,
} from 'react-native';
import Constants from '../common/Constants';

import { CustomeButtton } from '../components/CustomeButtton';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { hitGetSchooldetails } from '../config/api/api';
import MyInput from '../components/MyInput';
import axios from 'axios';
import LoginInputField from '../components/LoginInputField';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from '../common/metriecs';
const SchoolCodeScreen = () => {
  const [schoolCode, setSchoolCode] = useState('');
  const navigation = useNavigation();
  useEffect(() => {
    const backAction = () => {
      BackHandler.exitApp(); // Exit app on back
      return true; // prevent default behavior
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => backHandler.remove();
  }, []);
  const onContinue = async () => {
    if (!schoolCode.trim()) {
      console.warn('Please enter a school code');
      return;
    }

    try {
      const bodyContent = {
        school_code: schoolCode,
      };

      const reqOptions = {
        url: Constants.API_NODE_URL + 'get-schooldetails-app',
        method: 'POST',
        data: bodyContent,
      };
      console.log(reqOptions);

      const response = await axios(reqOptions);

      if (response?.data?.status == 1) {
        await AsyncStorage.setItem('school_code', schoolCode);
        await AsyncStorage.setItem('school_data', JSON.stringify(response?.data?.schoolData));
        navigation.navigate('LoginScreen', { schoolCode });
      } else {
        console.warn('Failed to fetch school details:', response?.data?.message || 'Unknown error');
      }
    } catch (error) {
      console.error('Error fetching school details:', error.message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#FFFFFF" barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* ✅ App logo directly imported */}
        <Image
          source={require('../../assets/app-logo.png')}
          style={styles.logo}
        />

        <View style={styles.textContainer}>
          <Text style={styles.heading}>Welcome</Text>
          <Text style={styles.subText}>Please enter your school code to continue.</Text>
        </View>


        <LoginInputField
          placeholder="Enter School Code"
          value={schoolCode}
          onChangeText={setSchoolCode}
          keyboardType="default"
          containerStyle={{ marginTop: 14 }}
          leftIcon={require('../../assets/pin.png')} // or any icon you want
        />


        <View style={{ marginTop: 30 }}>
          <CustomeButtton title="CONTINUE" onPress={onContinue} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SchoolCodeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: responsiveWidth(20),
marginBottom:responsiveHeight(40)
  },
  logo: {
    width: responsiveWidth(170),
    height:responsiveWidth(150),
    resizeMode: 'contain',
    alignSelf: 'center',
    marginBottom: responsiveHeight(20),
  },
  textContainer: {
    alignItems: 'flex-start',
    marginBottom: responsiveHeight(6),
    marginLeft: responsiveHeight(10),
  },
  heading: {
    fontSize: responsiveFontSize(26),
    fontWeight: 'bold',
    color: '#000',
  },
  subText: {
    fontSize: responsiveFontSize(14),
    color: '#555',
    fontWeight: '500',
  },
});
