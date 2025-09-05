import React, { Component, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Dimensions,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ProgressBarAndroid,
  ProgressBarAndroidComponent,
  Image,
  SafeAreaView,
  TouchableHighlight,
} from 'react-native';
import MapView, {
  PROVIDER_GOOGLE,
  Marker,
  Polyline,
  Callout,
  Circle,
} from 'react-native-maps';
import MapViewDirections from 'react-native-maps-directions';
import Colors from '../common/Colors';
import { debugLog, GOOGLE_MAPS_APIKEY } from '../common/Constants';
import { CustomeMarker } from '../components/CustomeMarker';
import Geolocation from '@react-native-community/geolocation';
import { myStyle } from '../common/myStyle';
import BottomNavigation from '../components/BottomNavigation';

import Header from '../components/Header';
import { UpperCase } from '../common/CommonFunction';

import database from '@react-native-firebase/database';

const { width, height } = Dimensions.get('window');
const ASPECT_RATIO = width / height;
const LATITUDE = 0;
const LONGITUDE = 0;
const LATITUDE_DELTA = 0.0922;
const LONGITUDE_DELTA = LATITUDE_DELTA * ASPECT_RATIO;

class MapTestingNew extends Component {
  constructor(props) {
    super(props);

    this.state = {
      coordinates: null,
      currentPosition: 0,
      isPopup: false,
    };

    this.state = {
      driverLocation: null,
  };
  this.driverRef = null;

    this.mapView = null;

   this.driverId = "driverId123";

  }


  componentDidMount() {
    const { driverId } = this.props; // Pass driverId as a prop
    this.driverRef = database().ref(`/drivers/driverId123`);

    console.log('fething driver locatrion....')

    this.driverRef.on('value', (snapshot) => {
        const data = snapshot.val();
        if (data) {
            console.log("Driver Location Updated:", data);
            this.setState({ driverLocation: data });
        }
    });
}

componentWillUnmount() {
  // Cleanup: Remove Firebase listener when component unmounts
  if (this.driverRef) {
      this.driverRef.off('value');
  }
}

  componentDidMount() {
    // to get current position  in map

    Geolocation.getCurrentPosition(
      position => {
        this.setState({
          coordinates: [position.coords],
        });
      },
      error => console.log(error.message),
      { enableHighAccuracy: true, timeout: 2000, maximumAge: 300 },
    );
    this.watchID = Geolocation.watchPosition(position => {
      this.setState({
        coordinates: [position.coords],
      });
      debugLog('watchId:::::::::');
      debugLog(position);
    });
    debugLog(this.state.coordinates);
  }

  componentWillUnmount() {
    Geolocation.clearWatch(this.watchID);
  }
  calculateDistance(lattitude1, longittude1, lattitude2, longittude2) {
    const toRadian = n => (n * Math.PI) / 180;

    let lat2 = lattitude2;
    let lon2 = longittude2;
    let lat1 = lattitude1;
    let lon1 = longittude1;

    console.log(lat1, lon1 + '===' + lat2, lon2);
    let R = 6371; // km
    let x1 = lat2 - lat1;
    let dLat = toRadian(x1);
    let x2 = lon2 - lon1;
    let dLon = toRadian(x2);
    let a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRadian(lat1)) *
      Math.cos(toRadian(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
    let c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    let d = R * c;
    console.log('distance==?', d);
    return d;
  }
  onMapPress = e => {
    this.setState({
      coordinates: [...this.state.coordinates, e.nativeEvent.coordinate],
    });
    debugLog(e.nativeEvent.coordinate);
  };

  onPressBack = () => {
    this.props.navigation.goBack();
  };

  // to get bus detail popup on downarrow btn
  setPopup = () => {
    this.setState({ isPopup: !this.state.isPopup });
  };

  render() {
    const UserIcon = () => (
      <Image
        source={require('../../assets/pager1.png')}
        style={{ width: 30, height: 30 }}
      />
    );
    const CustomMarker = () => (
      <Image
        source={require('../../assets/police-car.png')}
        style={{ width: 30, height: 30 }}
      />
    );
    // Calculate distance in meters
    // const distance = haversineDistance(
    //   {latitude: 26.88728259276827, longitude: 80.96731346100569},
    //   {
    //     latitude: 26.885243,
    //     longitude: 80.959554,
    //   },
    // );
    // const startTime = new Date(); // Start time
    // // ... Perform the directions request
    // const endTime = new Date(); // End time

    // // Calculate time in seconds
    // const timeInSeconds = (endTime - startTime) / 1000;

    // // Calculate speed in meters per second
    // const speed = distance / timeInSeconds;
    const earthRadius = 6378137;

    const toRadians = value => (value * Math.PI) / 180;

    const convertDistance = (meters, targetUnit = 'm') => {
      const distanceConversion = {
        m: 1,
        mi: 1 / 1609.344,
        km: 0.001,
        cm: 100,
        mm: 1000,
      };
      return distanceConversion[targetUnit] * meters;
    };

    const useDistance = ({ from, to }) => {
      const distance =
        Math.acos(
          Math.sin(toRadians(to.latitude)) *
          Math.sin(toRadians(from.latitude)) +
          Math.cos(toRadians(to.latitude)) *
          Math.cos(toRadians(from.latitude)) *
          Math.cos(toRadians(from.longitude) - toRadians(to.longitude)),
        ) * earthRadius;

      return Math.round(convertDistance(distance, 'km'));
    };

    // Usage
    const distance = useDistance({
      from: { latitude: 26.88728259276827, longitude: 80.96731346100569 },
      to: {
        latitude: 26.77116,
        longitude: 80.94466,
      },
    });


    // console.log(this.state.coordinates);
    debugLog('this.state.coordinates', this.state.coordinates)

    const GOOGLE_API_KEY = 'AIzaSyAbwv5P-iff_vVB7TpstiQ1RI1kvktza48';

    // const [location, setLoaction] = useState({ latitude: 26.77116, longitude: 80.94466 })

    // const getCurrentLocation = () => {
    //   return new Promise((resolve, reject) => {
    //     Geolocation.getCurrentPosition(
    //       (position) => {
    //         const { latitude, longitude } = position.coords;
    //         setLoaction({
    //           latitude: latitude,
    //           longitude: longitude
    //         });
    //         resolve({ latitude, longitude });
    //       },
    //       (error) => {
    //         // You can handle error cases here, or send a custom error message
    //         reject(new Error('Unable to fetch location: ' + error.message));
    //       },
    //       { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
    //     );
    //   });
    // };


    // useEffect(() => {
    //   getCurrentLocation()
    // }, [])

    // debugLog(this.calculateDistance(26.88728259276827,26.885243,80.96731346100569,))
    const region = {
      latitude: 26.77116,
      longitude: 80.94466,
      latitudeDelta: 0.0922,
      longitudeDelta: 0.0421,
    };
    return (
      <SafeAreaView style={myStyle.container}>
        {
        /* <View style={{ flex: 1, }} >

        

              <View style={[myStyle.myshadow, { position: 'absolute', }]}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}  >
                      <TouchableOpacity
                          onPress={() => this.onPressBack()}
                          style={{ justifyContent: 'center', alignItems: 'center', padding: 20, }} >
                          <Image
                              source={require('../../assets/back.png')}
                              style={{ height: 16, width: 16, resizeMode: 'contain' }}
                          />
                      </TouchableOpacity>
                  </View>
              </View>

              {this.state.coordinates != null ? (this.state.coordinates != null) && (

                  <MapView
                      initialRegion={{
                          latitude: this.state.coordinates[0].latitude,
                          longitude: this.state.coordinates[0].longitude,
                          latitudeDelta: LATITUDE_DELTA,
                          longitudeDelta: LONGITUDE_DELTA,
                      }}
                     
                      style={StyleSheet.absoluteFill}
                      ref={c => this.mapView = c}
                      onPress={this.onMapPress}
                  >
              

                      {this.state.coordinates != null ? (this.state.coordinates.length >= 2) && (
                          <MapViewDirections
                              origin={this.state.coordinates[0]}
                              destination={this.state.coordinates[this.state.coordinates.length - 1]}
                              apikey={GOOGLE_MAPS_APIKEY}
                              strokeWidth={5}
                              strokeColor={Colors.blue}
                              optimizeWaypoints={true}
                              onStart={(params) => {
                                  console.log(`Started routing between "${params.origin}" and "${params.destination}"`);
                              }}
                              onReady={result => {
                                  console.log(`Distance: ${result.distance} km`)
                                  console.log(`Duration: ${result.duration} min.`)

                                  this.mapView.fitToCoordinates(result.coordinates, {
                                      edgePadding: {
                                          right: (width / 20),
                                          bottom: (height / 20),
                                          left: (width / 20),
                                          top: (height / 20),
                                      }
                                  });
                              }}
                              onError={(errorMessage) => {
                              }}
                          />
                      ) : null}
                  </MapView>

              ) :
                  <View style={[StyleSheet.absoluteFill, { backgroundColor: '#0002', justifyContent: 'center', alignItems: 'center' }]} >
                      <MapView
                          initialRegion={{
                              latitude: 26.88728259276827,
                              longitude: 80.96731346100569,
                              latitudeDelta: LATITUDE_DELTA,
                              longitudeDelta: LONGITUDE_DELTA,
                          }}

                          style={StyleSheet.absoluteFill}
                          ref={c => this.mapView = c}
                      >

                      </MapView>
                      <View style={{ position: 'absolute', elevation: 10, zIndex: 2, alignItems: 'center', justifyContent: 'center' }} >
                          <ActivityIndicator
                              size='large'
                              color={Colors.blue} />
                      </View>
                  </View>
              }

              <View style={[myStyle.myshadow, { position: 'absolute', bottom: 0, width: '100%', alignSelf: 'center', backgroundColor: '#0000' }]}>
                  {this.state.isPopup ?
                      <View style={[{ padding: 10, borderTopRightRadius: 20, borderTopLeftRadius: 20, backgroundColor: Colors.whiteText, paddingHorizontal: 15 }]} >

                          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}  >

                              <View style={{ flexDirection: 'row', alignItems: 'center' }} >
                                  <Image
                                      style={{ height: 45, width: 45 }}
                                      source={require('../../assets/teacher.png')}
                                  />
                                  <View style={{ paddingLeft: 10 }} >
                                      <Text style={[myStyle.textBold, { color: Colors.textDarkColor }]}> {'Tony Jhons'} </Text>
                                      <Text style={[myStyle.textNormal, { color: 'white', fontSize: 11, backgroundColor: '#6BB893', borderRadius: 10, marginVertical: 5, marginLeft: 2, alignSelf: 'baseline', paddingHorizontal: 5 }]}> {'Picked up'} </Text>
                                      <View style={{ flexDirection: 'row', alignItems: 'center', }} >
                                          <Image
                                              style={{ height: 15, width: 15, resizeMode: 'contain' }}
                                              source={require('../../assets/location_red.png')}
                                          />
                                          <Text style={[myStyle.textNormal, { color: Colors.grayColor, fontSize: 11 }]}> {'Indira Nagar, Lucknow'} </Text>
                                      </View>
                                  </View>
                              </View>

                              <TouchableOpacity
                             
                                  style={{ justifyContent: 'center', alignItems: 'center', borderRadius: 10, borderWidth: 1, backgroundColor: Colors.blue, paddingHorizontal: 10, paddingVertical: 5, borderColor: '#E9E9E9' }} >
                                  <Text style={[myStyle.textBold, { color: Colors.whiteText }]}> {'Call'} </Text>
                              </TouchableOpacity>

                          </View>

                      </View>
                      : null}

                  {this.state.isPopup ?
                      <View style={[{
                          flexDirection: 'row',
                          justifyContent: 'space-around',
                          backgroundColor: 'white',
                          borderTopWidth: 1,
                          borderBottomWidth: 1,
                          borderColor: '#E9E9E9',
                      }]} >
                          <TouchableOpacity
                              
                              style={{ flex: 1, justifyContent: 'center', alignItems: 'center', }} >
                              <Text style={[myStyle.textNormal, { fontSize: 13 }]}>
                                  {'40 mins'}
                              </Text>
                          </TouchableOpacity>

                          <View style={{ height: 35, width: 1, backgroundColor: "gray" }} />

                          <TouchableOpacity
                          
                              style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }} >
                              <Text style={[myStyle.textNormal, { fontSize: 13 }]}>
                                  {'60 KM/H'}
                              </Text>
                          </TouchableOpacity>
                      </View>
                      : null
                  }

                  <TouchableOpacity
                      onPress={() => this.setPopup()}

                      style={{ justifyContent: 'center', alignItems: 'center', paddingVertical: 8, backgroundColor: 'white' }} >
                      <Image
                          style={{ height: 15, width: 15, resizeMode: 'contain' }}
                          source={this.state.isPopup ? require('../../assets/downaro.png'): require('../../assets/up_arrow.png')}
                      />
                  </TouchableOpacity>

              </View>

          </View > */}


        <View style={{ flex: 1 }}>
          <Header
            onPressBack={() => this.onPressBack()}
            title={UpperCase("Map")}
            style={{
              elevation: 4,
              borderBottomLeftRadius: 20,
              borderBottomRightRadius: 20,
              backgroundColor: Colors.whiteText,
              paddingVertical: 20,
              paddingHorizontal: 15,
            }}
          />
          <View style={{ flex: 1 }}>
            <MapView
              style={styles.map}
              initialRegion={region}
            >
              <Marker
                coordinate={{ latitude: 37.78825, longitude: -122.4324 }}
                title="Marker Title"
                description="Marker Description"
              />
            </MapView>
          </View>
          <View style={[myStyle.myshadow, { position: 'absolute', bottom: 0, width: '100%', alignSelf: 'center', backgroundColor: '#0000' }]}>
            {this.state.isPopup ?
              <View style={[{ padding: 10, borderTopRightRadius: 20, borderTopLeftRadius: 20, backgroundColor: Colors.whiteText, paddingHorizontal: 15 }]} >

                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}  >

                  <View style={{ flexDirection: 'row', alignItems: 'center' }} >


                    <Image
                      style={{ height: 45, width: 45 }}
                      source={require('../../assets/teacher.png')}
                    />


                    <View style={{ paddingLeft: 10 }} >
                      <Text style={[myStyle.textBold, { color: Colors.textDarkColor }]}> {'Tony Jhons'} </Text>
                      <Text style={[myStyle.textNormal, { color: 'white', fontSize: 11, backgroundColor: '#6BB893', borderRadius: 10, marginVertical: 5, marginLeft: 2, alignSelf: 'baseline', paddingHorizontal: 5 }]}> {'Picked up'} </Text>
                      <View style={{ flexDirection: 'row', alignItems: 'center', }} >
                        <Image
                          style={{ height: 15, width: 15, resizeMode: 'contain' }}
                          source={require('../../assets/location_red.png')}
                        />
                        <Text style={[myStyle.textNormal, { color: Colors.grayColor, fontSize: 11 }]}> {'Indira Nagar, Lucknow'} </Text>
                      </View>
                    </View>
                  </View>

                  <TouchableOpacity
                    style={{ justifyContent: 'center', alignItems: 'center', borderRadius: 10, borderWidth: 1, backgroundColor: Colors.blue, paddingHorizontal: 10, paddingVertical: 5, borderColor: '#E9E9E9' }} >
                    <Text style={[myStyle.textBold, { color: Colors.whiteText }]}> {'Call'} </Text>
                  </TouchableOpacity>


                </View>

              </View>
              : null}

            {this.state.isPopup ?
              <View style={[{
                flexDirection: 'row',
                justifyContent: 'space-around',
                backgroundColor: 'white',
                borderTopWidth: 1,
                borderBottomWidth: 1,
                borderColor: '#E9E9E9',
              }]} >
                <TouchableOpacity

                  style={{ flex: 1, justifyContent: 'center', alignItems: 'center', }} >
                  <Text style={[myStyle.textNormal, { fontSize: 13 }]}>
                    {'40 mins'}
                  </Text>
                </TouchableOpacity>

                <View style={{ height: 35, width: 1, backgroundColor: "gray" }} />

                <TouchableOpacity

                  style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }} >
                  <Text style={[myStyle.textNormal, { fontSize: 13 }]}>
                    {'60 KM/H'}
                  </Text>
                </TouchableOpacity>
              </View>
              : null
            }

            <TouchableHighlight underlayColor={'none'}
              onPress={() => this.setPopup()}
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                paddingVertical: 12,
                backgroundColor: '#f6f6f6',
                // borderWidth: 1
              }} >
              <Image
                style={{ height: 15, width: 15, resizeMode: 'contain' }}
                source={this.state.isPopup ? require('../../assets/downaro.png') : require('../../assets/up_arrow.png')}
              />
            </TouchableHighlight>

          </View>
        </View>
        <View>
          <BottomNavigation navigation={this.props.navigation} isMap={true} />
        </View>

      </SafeAreaView>

    );
  }
}

export default MapTestingNew;
const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
});
// <SafeAreaView style={myStyle.container}>
//   <MapView
//     style={{height: 600, width: 600}}
//     initialRegion={{
//       latitude: 26.88728259276827,
//       longitude: 80.96731346100569,
//       latitudeDelta: LATITUDE_DELTA,
//       longitudeDelta: LONGITUDE_DELTA,
//     }}>
//     <Marker
//       coordinate={{
//         latitude: 26.88728259276827,
//         longitude: 80.96731346100569,
//       }}>
//       <UserIcon />
//     </Marker>
//     <Circle
//       center={{
//         latitude: 26.88728259276827,
//         longitude: 80.96731346100569,
//       }}
//       radius={1000} // 1 km in meters
//       fillColor="rgba(255,0,0,0.2)" // Red with 20% opacity
//       strokeColor="rgba(255,0,0,0.5)" // Red with 50% opacity
//       strokeWidth={2}
//     />
//     <MapViewDirections
//       origin={{latitude: 26.88728259276827, longitude: 80.96731346100569}}
//       destination={{
//         latitude: 26.885243,
//         longitude: 80.959554,
//       }}
//       apikey={GOOGLE_MAPS_APIKEY}
//       strokeWidth={4}
//       strokeColor={'#333'}
//       optimizeWaypoints={true}
//     />
//     <Marker
//       coordinate={{
//         latitude: 26.885243,
//         longitude: 80.959554,
//       }}>
//       <CustomMarker />
//     </Marker>
{/* <Marker
            coordinate={{
              latitude: 26.889663,
              longitude: 80.967924,
            }}>
            <CustomMarker />
          </Marker>
          <Marker
            coordinate={{
              latitude: 26.889759,
              longitude: 80.96962,
            }}>
            <CustomMarker />
          </Marker>
          <Marker
            coordinate={{
              latitude: 26.890659,
              longitude: 80.971488,
            }}>
            <CustomMarker />
          </Marker> */}
