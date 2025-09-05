import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from '../common/metriecs';

const SchoolHeader = () => {
  const [schoolData, setSchoolData] = useState(null);

  useEffect(() => {
    const fetchSchoolData = async () => {
      try {
        const storedData = await AsyncStorage.getItem('school_data');
        if (storedData) {
          const parsedData = JSON.parse(storedData);
          setSchoolData(parsedData);
        } else {
          console.warn('No school data found');
        }
      } catch (error) {
        console.error('Error reading school data:', error);
      }
    };

    fetchSchoolData();
  }, []);

  const schoolImageUri =
    schoolData?.db_name && schoolData?.logo_name
      ? `http://schoolmantra.in:5500/v1/files/Schools/sps5/${schoolData?.logo_name}`
      : null;
console.log('school_logo=====>>>>',schoolImageUri);

  return (
    <View style={styles.container}>
      {schoolImageUri ? (
        <Image 
        // source={{ uri: schoolImageUri }} 
        source={{ uri: `${schoolImageUri}?t=${Date.now()}` }}

        style={styles.logo} />
      ) : (
        <View style={styles.placeholderLogo} />
      )}
      <View style={styles.textContainer}>
        <Text style={styles.schoolName}>
          {schoolData?.name || 'School Name'}
        </Text>
        <View style={styles.locationRow}>
          <Text style={styles.locationText}>{schoolData?.city || ''},</Text>
          <Text style={styles.locationText}>{schoolData?.state || ''}</Text>
        </View>
      </View>
    </View>
  );
};

export default SchoolHeader;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: responsiveHeight(20),
  },

  placeholderLogo: {
    width: responsiveWidth(120),
    height: responsiveWidth(120),
    backgroundColor: '#ccc',
    borderRadius: responsiveHeight(10),
  },
  textContainer: {
    marginTop: responsiveHeight(16),
    alignItems: 'center',
  },
  schoolName: {
    fontSize: responsiveFontSize(20),
    fontWeight: '600',
    color: '#000',
  },
  locationRow: {
    flexDirection: 'row',
    marginTop: 4,
  },
  locationText: {
    fontSize: responsiveFontSize(14),
    fontWeight: '500',
    color: '#444',
  },
});
