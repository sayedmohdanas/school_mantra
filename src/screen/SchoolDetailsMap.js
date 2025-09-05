// import Geolocation from '@react-native-community/geolocation';
// import React, {Component} from 'react';
// import {ActivityIndicator, Dimensions,StyleSheet, View, Text,Image} from 'react-native';
// import MapView , { Marker } from 'react-native-maps';
// import MapViewDirections from 'react-native-maps-directions';
// import Colors from '../common/Colors';
// import { GOOGLE_MAPS_APIKEY, debugLog} from '../common/Constants';
// import {CustomeMarker} from '../components/CustomeMarker';
// import { TouchableHighlight } from 'react-native';
// const {width, height} = Dimensions.get('window');
// const ASPECT_RATIO = width / height;
// const LATITUDE = 0;
// const LONGITUDE = 0;
// const LATITUDE_DELTA = 0.0922;
// const LONGITUDE_DELTA = LATITUDE_DELTA * ASPECT_RATIO;

// export default class SchoolDetailsMap extends Component {
//   constructor(props) {
//     super(props);

//     this.state = {
//       coordinates: null,
//       currentPosition: 0,
//       isPopup: false,
//     };

//     this.mapView = null;
//   }

//   componentDidMount() {
//     // to get current position of map
//     Geolocation.getCurrentPosition(
//       position => {
//         this.setState({
//           coordinates: [position.coords],
//         });
//       },
//       error => console.log(error.message),
//       {enableHighAccuracy: true, timeout: 2000, maximumAge: 300},
//     );
//     this.watchID = Geolocation.watchPosition(position => {
//       this.setState({
//         coordinates: [position.coords],
//       });
//       debugLog('watchId:::::::::');
//       debugLog(position);
//     });
//     debugLog(this.state.coordinates);
//   }

//   componentWillUnmount() {
//     Geolocation.clearWatch(this.watchID);
//   }

//   onMapPress = e => {
//     this.setState({
//       coordinates: [...this.state.coordinates, e.nativeEvent.coordinate],
//     });
//     debugLog(e.nativeEvent.coordinate);
//   };

//   // popup for the bus details
//   setPopup = () => {
//     this.setState({isPopup: !this.state.isPopup});
//   };
//   render() {
//     const UserIcon = () => (
//       <Image
//       source={require('../../assets/graduation-hat.png')}
//       style={{width: 30, height: 30}}
//     />
//     );
//     const SchoolIcon = () => (

//       <Image
//       source={require('../../assets/profile1.png')}
//       style={{width: 20, height: 20,resizeMode:"center"}}
//     />
//     );
//     try {
//       return (
//         <View underlayColor={"none"} style={{height: width / 2.8,borderRadius:20,justifyContent:"center"}}>
//           {/* {this.state.coordinates != null ? (
//             this.state.coordinates != null && (
//               <MapView
//                 initialRegion={{
//                   latitude: this.state.coordinates[0].latitude,
//                   longitude: this.state.coordinates[0].longitude,
//                   latitudeDelta: LATITUDE_DELTA,
//                   longitudeDelta: LONGITUDE_DELTA,
//                 }}
//                 style={[{height: width / 3,borderRadius:30}]}
//                 ref={c => (this.mapView = c)}
//                 onPress={this.onMapPress}>

//               </MapView>
//             )
//           ) : (
//             <View style={[{height: width / 3, width: width-90}]}>
//               <MapView
//                 initialRegion={{
//                   latitude: 26.88728259276827,
//                   longitude: 80.96731346100569,
//                   latitudeDelta: LATITUDE_DELTA,
//                   longitudeDelta: LONGITUDE_DELTA,
//                 }}
//                 style={[{height: width / 3,borderRadius:30}]}
//                 ref={c => (this.mapView = c)}></MapView>
//               <View
//                 style={{
//                   position: 'absolute',
//                   elevation: 10,
//                   zIndex: 2,
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                 }}>
//                 <ActivityIndicator size="large" color={Colors.blue} />
//               </View>
//             </View>
//           )} */}
//            <TouchableHighlight   style={styles.container}>
//       <MapView
//       onPress={this.props.onPress}
//        initialRegion={{
//         latitude: 26.886092,
//         longitude: 80.958980,
//         latitudeDelta: LATITUDE_DELTA,
//         longitudeDelta: LONGITUDE_DELTA,
//       }}
//         style={styles.map}        
//       >
//            <Marker
//             coordinate={{latitude: 26.88728259276827, longitude: 80.96731346100569}}>
//             {/* <SchoolIcon/> */}
//           </Marker>
//           <MapViewDirections
//             origin={{latitude: 26.88728259276827, longitude: 80.96731346100569}}
//             destination={{
//               latitude: 26.885243,
//               longitude: 80.959554,
//             }}
//             apikey={GOOGLE_MAPS_APIKEY}
//             strokeWidth={4}
//             strokeColor={'#333'}
//             optimizeWaypoints={true}
//           />
//            <Marker
//             coordinate={{
//               latitude: 26.885243,
//               longitude: 80.959554,
//             }}>
//             {/* <UserIcon /> */}
//           </Marker>
//     </MapView>
//      </TouchableHighlight>
//     </View>
//       );
//     } catch (error) {
//       debugLog(error);
//     }
//   }
// }
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     borderRadius: 20, // Apply your desired borderRadius here
//     overflow: 'hidden', // Clip the child within the rounded container
//     elevation:9,
//     shadowColor:Colors.whiteText
//   },
//   map: {
//     flex: 1,
//   },
// });
//   {/* {this.state.coordinates.map((coordinate, index) => (
//                   <MapView.Marker
//                     key={`coordinate_${index}`}
//                     coordinate={coordinate}
//                     pinColor={Colors.red}
//                     ref={marker => {
//                       this.marker = marker;
//                     }}
//                     flat
//                     style={{
//                       transform: [
//                         {
//                           rotate: '100deg',
//                         },
//                       ],
//                     }}>
//                     {index == 0 ? (
//                       <CustomeMarker index={index} />
//                     ) : (
//                       <CustomeMarker />
//                     )}
//                   </MapView.Marker>
//                 ))} */}

//                 {/* {this.state.coordinates != null
//                   ? this.state.coordinates.length >= 2 && (
//                       <MapViewDirections
//                         origin={this.state.coordinates[0]}
//                         // waypoints={ (this.state.coordinates.length > 2) ? this.state.coordinates.slice(1, -1): null}
//                         destination={
//                           this.state.coordinates[
//                             this.state.coordinates.length - 1
//                           ]
//                         }
//                         apikey={GOOGLE_MAPS_APIKEY}
//                         strokeWidth={3}
//                         strokeColor={Colors.blue}
//                         optimizeWaypoints={true}
//                         onStart={params => {
//                           console.log(
//                             `Started routing between "${params.origin}" and "${params.destination}"`,
//                           );
//                         }}
//                         onReady={result => {
//                           console.log(`Distance: ${result.distance} km`);
//                           console.log(`Duration: ${result.duration} min.`);

//                           this.mapView.fitToCoordinates(result.coordinates, {
//                             edgePadding: {
//                               right: width / 20,
//                               bottom: height / 20,
//                               left: width / 20,
//                               top: height / 20,
//                             },
//                           });
//                         }}
//                         onError={errorMessage => {
//                           // console.log('GOT AN ERROR');
//                         }}
//                       />
//                     )
//                   : null} */}



























//anas

// import Geolocation from '@react-native-community/geolocation';
// import React, { Component } from 'react';
// import {
//   ActivityIndicator,
//   Dimensions,
//   StyleSheet,
//   View,
//   Image,
//   TouchableHighlight,
// } from 'react-native';
// import MapView, { Marker } from 'react-native-maps';
// import MapViewDirections from 'react-native-maps-directions';
// import Colors from '../common/Colors';
// import { GOOGLE_MAPS_APIKEY, debugLog } from '../common/Constants';

// const { width, height } = Dimensions.get('window');
// const ASPECT_RATIO = width / height;
// const LATITUDE_DELTA = 0.092;
// const LONGITUDE_DELTA = LATITUDE_DELTA * ASPECT_RATIO;

// export default class SchoolDetailsMap extends Component {
//   constructor(props) {
//     super(props);
//     this.state = {
//       currentCoords: null,
//     };
//     this.mapView = null;
//   }

//   componentDidMount() {
//     Geolocation.getCurrentPosition(
//       position => {
//         this.setState({ currentCoords: position.coords });
//       },
//       error => console.log('Geolocation error:', error.message),
//       { enableHighAccuracy: true, timeout: 2000, maximumAge: 300 }
//     );

//     this.watchID = Geolocation.watchPosition(position => {
//       this.setState({ currentCoords: position.coords });
//     });
//   }

//   componentWillUnmount() {
//     Geolocation.clearWatch(this.watchID);
//   }

//   isValidCoord = coord =>
//     coord &&
//     typeof coord.latitude === 'number' &&
//     typeof coord.longitude === 'number' &&
//     !isNaN(coord.latitude) &&
//     !isNaN(coord.longitude);

//   render() {
//     const { onPress, originCoords, destinationCoords } = this.props;

//     const fallbackOrigin = this.state.currentCoords || {
//       latitude: 26.887282,
//       longitude: 80.967313,
//     };

//     const fallbackDestination = {
//       latitude: 26.885243,
//       longitude: 80.959554,
//     };

//     const origin = originCoords || fallbackOrigin;
//     const destination = destinationCoords || fallbackDestination;

//     return (
//       <View style={{ height: width / 2.8, borderRadius: 20, justifyContent: 'center' }}>
//         <TouchableHighlight style={styles.container}  underlayColor="transparent">
//           <MapView
//             initialRegion={{
//               latitude: origin.latitude,
//               longitude: origin.longitude,
//               latitudeDelta: LATITUDE_DELTA,
//               longitudeDelta: LONGITUDE_DELTA,
//             }}
//             onPress={onPress}
//             style={styles.map}
//             ref={ref => (this.mapView = ref)}
//           >
//             {this.isValidCoord(origin) && (
//               <Marker coordinate={origin}>
//                 <Image
//                   // source={require('../../assets/graduation-hat.png')}
//                   source={require('../../assets/profile1.png')}
//                   style={{ width: 20, height: 20, resizeMode: 'center', tintColor: 'red' }}

//                 />
//               </Marker>
//             )}

//             {this.isValidCoord(destination) && (
//               <Marker coordinate={destination}>
//                 <Image
//                   // source={require('../../assets/profile1.png')}
//                   source={require('../../assets/graduation-hat.png')}

//                   style={{ width: 30, height: 30, tintColor: 'white' }}
//                 />
//               </Marker>
//             )}

//             {this.isValidCoord(origin) && this.isValidCoord(destination) && (
//               <MapViewDirections
//                 origin={origin}
//                 destination={destination}
//                 apikey={GOOGLE_MAPS_APIKEY}
//                 strokeWidth={4}
//                 strokeColor={'#333'}
//                 optimizeWaypoints={true}
//                 onError={err => debugLog('Map Directions error:', err)}
//               />
//             )}
//           </MapView>
//         </TouchableHighlight>

//         {!this.state.currentCoords && (
//           <View
//             style={{
//               position: 'absolute',
//               elevation: 10,
//               zIndex: 2,
//               alignItems: 'center',
//               justifyContent: 'center',
//               height: width / 3,
//               width: width - 90,
//             }}
//           >
//             <ActivityIndicator size="large" color={Colors.blue} />
//           </View>
//         )}
//       </View>
//     );
//   }
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     borderRadius: 20,
//     overflow: 'hidden',
//     elevation: 9,
//     shadowColor: Colors.whiteText,
//   },
//   map: {
//     flex: 1,
//   },
// });






















import Geolocation from '@react-native-community/geolocation';
import React, { Component } from 'react';
import {
  ActivityIndicator,
  Dimensions,
  StyleSheet,
  View,
  Image,
  TouchableHighlight,
} from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import MapViewDirections from 'react-native-maps-directions';
import Colors from '../common/Colors';
import { GOOGLE_MAPS_APIKEY, debugLog } from '../common/Constants';

const { width, height } = Dimensions.get('window');

export default class SchoolDetailsMap extends Component {
  constructor(props) {
    super(props);
    this.state = {
      currentCoords: null,
    };
    this.mapView = null;
  }

  componentDidMount() {
    Geolocation.getCurrentPosition(
      position => {
        this.setState({ currentCoords: position.coords });
      },
      error => console.log('Geolocation error:', error.message),
      { enableHighAccuracy: true, timeout: 2000, maximumAge: 300 }
    );

    this.watchID = Geolocation.watchPosition(position => {
      this.setState({ currentCoords: position.coords });
    });
  }

  componentWillUnmount() {
    Geolocation.clearWatch(this.watchID);
  }

  componentDidUpdate(prevProps, prevState) {
    const { originCoords, destinationCoords } = this.props;
    console.log('anas=======>>',destination);
    
    const origin = originCoords || prevState.currentCoords;
    const destination = destinationCoords || {
      latitude: 26.885243,
      longitude: 80.959554,
    };

    if (
      this.mapView &&
      this.isValidCoord(origin) &&
      this.isValidCoord(destination) &&
      (prevProps.originCoords !== originCoords ||
        prevProps.destinationCoords !== destinationCoords)
    ) {
      this.mapView.fitToCoordinates([origin, destination], {
        edgePadding: { top: 50, right: 50, bottom: 50, left: 50 },
        animated: true,
      });
    }
  }

  isValidCoord = coord =>
    coord &&
    typeof coord.latitude === 'number' &&
    typeof coord.longitude === 'number' &&
    !isNaN(coord.latitude) &&
    !isNaN(coord.longitude);

  render() {
    const { onPress, originCoords, destinationCoords } = this.props;

    const fallbackOrigin = this.state.currentCoords || {
      latitude: 26.887282,
      longitude: 80.967313,
    };

    const fallbackDestination = {
      latitude: 26.885243,
      longitude: 80.959554,
    };

    const origin = originCoords || fallbackOrigin;
    const destination = destinationCoords || fallbackDestination;

    return (
      <View style={{ height: width / 2.8, borderRadius: 20, justifyContent: 'center' }}>
        <TouchableHighlight style={styles.container} underlayColor="transparent">
          <MapView
            initialRegion={{
              latitude: origin.latitude,
              longitude: origin.longitude,
              latitudeDelta: 1, // Initial region zoom out a bit
              longitudeDelta: 1,
            }}
            onPress={onPress}
            style={styles.map}
            ref={ref => (this.mapView = ref)}
          >
            {this.isValidCoord(origin) && (
              <Marker coordinate={origin}>
                <Image
                  source={require('../../assets/profile1.png')}
                  style={{ width: 20, height: 20, resizeMode: 'center', tintColor: 'red' }}
                />
              </Marker>
            )}

            {this.isValidCoord(destination) && (
              <Marker coordinate={destination}>
                <Image
                  source={require('../../assets/graduation-hat.png')}
                  style={{ width: 30, height: 30, tintColor: 'white' }}
                />
              </Marker>
            )}

            {this.isValidCoord(origin) && this.isValidCoord(destination) && (
              <MapViewDirections
                origin={origin}
                destination={destination}
                apikey={GOOGLE_MAPS_APIKEY}
                strokeWidth={4}
                strokeColor={'#333'}
                optimizeWaypoints={true}
                onError={err => debugLog('Map Directions error:', err)}
              />
            )}
          </MapView>
        </TouchableHighlight>

        {!this.state.currentCoords && (
          <View
            style={{
              position: 'absolute',
              elevation: 10,
              zIndex: 2,
              alignItems: 'center',
              justifyContent: 'center',
              height: width / 3,
              width: width - 90,
            }}
          >
            <ActivityIndicator size="large" color={Colors.blue} />
          </View>
        )}
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 9,
    shadowColor: Colors.whiteText,
  },
  map: {
    flex: 1,
  },
});
