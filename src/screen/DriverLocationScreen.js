import React, {useState, useEffect} from 'react';
import {View, Text, StyleSheet, Image, TouchableHighlight} from 'react-native';
import MapView, {Marker} from 'react-native-maps';
import {getDatabase, ref, get} from 'firebase/database';
import firebaseApp from './firebaseConfig';
import BottomNavigation from '../components/BottomNavigation';
import {useNavigation} from '@react-navigation/native';
import axios from 'axios';
import {API_BASE_URL} from '../common/Constants';
import Header from '../components/Header';
import {useSelector} from 'react-redux';
const DEFAULT_LOCATION = {
  latitude: 28.7041,
  longitude: 77.1025,
  latitudeDelta: 0.01,
  longitudeDelta: 0.01,
};
const DriverLocationScreen = () => {
  const [driverLocation, setDriverLocation] = useState(DEFAULT_LOCATION);
  const [region, setRegion] = useState(DEFAULT_LOCATION);
  const [driverDetail, setDriverDetail] = useState();
  const [driverName, setDriverName] = useState();

  const [driverDetailOpen, setDriverDetailOpen] = useState(false);
  const students_details = useSelector(
    state => state.indexReducer.students_details,
  );
  // console.log('studentDetail=>', students_details?.db_name)
  console.log('students_details', students_details);
  console.log(
    "students_details?.db_name.split('.')[0]",
    students_details?.db_name.split('.')[1],
  );
  const studentId = '832';
  const handleFetchDriverDetail = async () => {
    try {
      const params = {
        p_id: students_details?.student_details[0]?.id,
        session_data: {
          db_name: students_details?.db_name.split('.')[0],
        },
      };
      console.log("params",params);
      const response = await axios.post(
        `${API_BASE_URL}/get-student-transportDetails`,
        params,
      );
      console.warn('response', response?.data?.transport?.staff_driver?.name);
      setDriverDetail(response?.data?.transport?.driver);
      setDriverName(response?.data?.transport?.staff_driver?.name);
    } catch (err) {
      console.error(err);
    }
  };
  useEffect(() => {
    handleFetchDriverDetail();
  }, []);

  const driverId = 'driverId123';
  console.log('region==>', region);
  console.log('driverDetail==>', driverDetail?.driver);
  const navigation = useNavigation();
  console.log('Driver Location:', driverLocation);

  useEffect(() => {
    const db = getDatabase(firebaseApp);
    const fetchLocation = async () => {
      try {
        console.log('path===>', `/drivers/${driverDetail}`);
        // console.log('Fetching driver location...');
        const driverLocationRef = ref(db, `/drivers/${driverDetail}`);
        const snapshot = await get(driverLocationRef);
        console.warn('snapshot=====>', snapshot);
        if (snapshot.exists()) {
          const location = snapshot.val();
          if (location?.latitude && location?.longitude) {
            const newLocation = {
              latitude: location.latitude,
              longitude: location.longitude,
            };
            // console.log('New Location:', newLocation);
            setDriverLocation(newLocation);
            setRegion({
              ...newLocation,
              latitudeDelta: 0.01,
              longitudeDelta: 0.01,
            });
          } else {
            console.log('Location data is incomplete, using default location.');
          }
        } else {
          console.log('Driver location not found, using default.');
        }
      } catch (error) {
        console.log('Firebase error:', error);
      }
    };
    fetchLocation();
    const intervalId = setInterval(fetchLocation, 5000);
    return () => {
      console.log('Clearing location interval...');
      clearInterval(intervalId);
    };
  }, []);

  return (
    <View style={styles.container}>
      <View
        style={{
          position: 'absolute',
          backgroundColor: 'white',
          height: 50,
          width: '100%',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 10,
          justifyContent: 'center',
        }}>
        <Text
          style={{
            color: 'black',
            marginLeft: 10,
            fontSize: 18,
            fontWeight: '600',
          }}>
          {'Driver Location'}
        </Text>
      </View>
      <MapView style={styles.map} region={region}>
        <Marker coordinate={driverLocation} title="Driver Location">
          <Image
            source={require('../../assets/bus.png')}
            style={{width: 40, height: 40}}
            resizeMode="contain"
          />
        </Marker>
      </MapView>
      {driverDetailOpen === true ? (
        <View
          style={{
            position: 'absolute',
            // marginHorizontal: 20,
            backgroundColor: 'white',
            height: 70,
            bottom: 80,
            right: '50%',
            left: 0,
            elevation: 5,
            borderRadius: 10,
            flexDirection: 'row',
            flex: 1,
          }}>
          <View
            style={{
              flex: 1,
              alignItems: 'center',
            }}>
            <Text
              style={{
                color: 'black',
                fontSize: 16,
                fontWeight: '600',
                marginTop: 10,
                marginLeft: 10,
              }}>
              Driver Name:
            </Text>
            <Text
              style={{
                color: 'black',
                fontSize: 16,
                fontWeight: '600',
                marginTop: 4,
                marginLeft: 10,
              }}>
             {driverName}
            </Text>
          </View>
          <TouchableHighlight
            onPress={() => setDriverDetailOpen(false)}
            underlayColor={'none'}
            style={{
              width: 30,
              justifyContent: 'center',
              alignItems: 'center',
              borderLeftWidth: 0.7,
              borderColor: 'lightgrey',
            }}>
            <Text style={{fontSize: 20, fontWeight: '800', color: 'black'}}>
              {'<'}
            </Text>
          </TouchableHighlight>
        </View>
      ) : (
        <View
          style={{
            position: 'absolute',
            // marginHorizontal: 20,
            backgroundColor: 'white',
            height: 70,
            bottom: 80,
            right: '92%',
            left: 0,
            elevation: 8,
            flexDirection: 'row',
            flex: 1,
          }}>
          <TouchableHighlight
            underlayColor={'none'}
            onPress={() => setDriverDetailOpen(true)}
            style={{
              width: 30,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Text style={{fontSize: 20, color: 'black', fontWeight: '800'}}>
              {'>'}
            </Text>
          </TouchableHighlight>
        </View>
      )}
      <View style={{position: 'absolute', left: 0, right: 0, bottom: 0}}>
        <BottomNavigation navigation={navigation} isMap={true} />
      </View>
    </View>
  );
};
export default DriverLocationScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  map: {
    width: '100%',
    height: '100%',
  },
  errorText: {
    color: 'red',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 10,
  },
});
