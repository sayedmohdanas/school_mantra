// /**
//  * Sample React Native App
//  * https://github.com/facebook/react-native
//  *
//  * @format
//  */

// import { NewAppScreen } from '@react-native/new-app-screen';
// import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
// import {
//   SafeAreaProvider,
//   useSafeAreaInsets,
// } from 'react-native-safe-area-context';

// function App() {
//   const isDarkMode = useColorScheme() === 'dark';

//   return (
//     <SafeAreaProvider>
//       <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
//       <AppContent />
//     </SafeAreaProvider>
//   );
// }

// function AppContent() {
//   const safeAreaInsets = useSafeAreaInsets();

//   return (
//     <View style={styles.container}>
//       <NewAppScreen
//         templateFileName="App.tsx"
//         safeAreaInsets={safeAreaInsets}
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
// });

// export default App;
import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import {
  StyleSheet,
  Platform,
  PermissionsAndroid,
  Alert,
} from 'react-native';
import { Provider } from 'react-redux';
import store from './src/redux_store/store';
import DashboardScreen from './src/screen/DashboardScreen';
import LoginHomeScreen from './src/screen/LoginHomeScreen';
import LoginScreen from './src/screen/LoginScreen';
import MobileVerficationScreen from './src/screen/MobileVerficationScreen';
import ProfileScreen, { ProfileScreen1Memo } from './src/screen/ProfileScreen';
import SignupScreen from './src/screen/SignupScreen';
import SplashScreen from './src/screen/SplashScreen';
import SuccessScreen from './src/screen/SuccessScreen';
import VarificationScreen from './src/screen/VarificationScreen';
import StudentDetailsScreen from './src/screen/StudentDetailsScreen';
import ViewPagerScreen from './src/screen/ViewPagerScreen';
import LectureTimeTableScreen from './src/screen/LectureTimeTableScreen';
import TeacherScreen from './src/screen/TeacherScreen';
import AddStudentScreen from './src/screen/AddStudentScreen';
import { FeeScreen1Memo } from './src/screen/FeeScreen1';
import { FeeStructureScreenMemo } from './src/screen/FeeStructureScreen';
import PaymentScreen from './src/screen/PaymentScreen';
import InvoiceScreen from './src/screen/InvoiceScreen';
import MapTestingNew from './src/screen/MapTestingNew';
import ChangePasswordScreen from './src/screen/ChangePasswordScreen';
import ForgotPasswordScreen from './src/screen/ForgotPasswordScreen';
import MoreScreen from './src/screen/MoreScreen';
import MoreNoticationScreen from './src/screen/MoreNoticationScreen';
import { FeeSlipMemo } from './src/screen/FeeSlip';
import NotificationScreen from './src/screen/NotificationScreen';
import ReportCardListScreen from './src/screen/ReportCardListScreen';
import ReportCardScreen from './src/screen/ReportCardScreen';
import ClassTestScreen1 from './src/screen/ClassTestScreen1';
import GalleryScreen from './src/screen/GalleryScreen';
import ShowImageScreen from './src/screen/ShowImageScreen';
import SelectedGalleryList from './src/screen/SelectedGalleryList';
import EventScreen from './src/screen/EventScreen';
import EventInfo from './src/screen/EventInfo';
import SchoolDetailsScreen from './src/screen/SchoolDetailsScreen';
import EmailVerficationScreen from './src/screen/EmailVerficationScreen ';

import InvoiceListScreen from './src/screen/InvoiceListScreen';
import VideoPlayerScreen from './src/video_player/screens/VideoPlayerScreen';
import VideoListScreen from './src/video_player/screens/VideoListScreen';
import QuizFinalSubmitPopUp from './src/components/QuizFinalSubmitPopUp';
import ELearningScreen from './src/quiz/screen/ELearningScreen';
import ELearningSyllabus from './src/quiz/screen/ELearningSyllabus';
import AboutQuizScreen from './src/quiz/screen/AboutQuizScreen';
import QuizTestScreen from './src/quiz/screen/QuizTestScreen';
import QuizSheetScreen from './src/quiz/screen/QuizSheetScreen';
import QuizResultScreen from './src/quiz/screen/QuizResultScreen';
import SubjectList from './src/screen/SubjectList';
import QuizSolutionListScreen from './src/quiz/screen/QuizSolutionListScreen';
import ImageListScreen from './src/screen/ImageListScreen';
import AssignmentList from './src/screen/AssignmentList';
import AssignmentDetailScreen from './src/screen/AssignmentDetailScreen';
import LeaveApplicationScreen from './src/screen/LeaveApplicationScreen';
import ShowImage from './src/screen/ShowImage';
// import CallScreen from "./src/screen/CallScreen";
import MyStatusBar from './src/components/MyStausBar';
import ExamSchedule from './src/screen/ExamSchedule';
import ParentFeedBack from './src/screen/ParentFeedBack';
// import Toast from 'react-native-toast-message';
import FeeReciept from './src/quiz/screen/FeeReciept';
// import {MyCalanderMemo} from './src/screen/MyCalanderMemo';
import DummyScreen from './src/screen/DummyScreen';
// import messaging from '@react-native-firebase/messaging';
import DriverLocationScreen from './src/screen/DriverLocationScreen';
// import firebase from '@react-native-firebase/app';
import MyCalanderMemo from './src/screen/MyCalanderMemo';
import { SafeAreaView } from "react-native-safe-area-context";
import SchoolCodeScreen from './src/screen/SchoolCodeScreen';
import OtpInputScreen from './src/screen/OtpInputScreen';

const App = () => {
  const Stack = createStackNavigator();
  // const linking = {
  //   prefixes: ['fightzonedeeplink://'],
  //   config: {
  //     screens: {
  //       DashboardScreen: 'DashboardScreen',
  //       NotificationScreen: 'NotificationScreen',
  //       TeacherScreen: 'TeacherScreen/:id',
  //     },
  //   },
  // };
  // if (!firebase.apps.length) {
  //   firebase.initializeApp({
  //     databaseURL: 'https://school-application-62bc7-default-rtdb.firebaseio.com/',
  //   });
  // } else {
  //   firebase.app(); // if already initialized, use the existing one
  // }

  const requestNotificationPermission = async () => {
    if (Platform.OS === 'android') {
      try {
        PermissionsAndroid.check('android.permission.POST_NOTIFICATIONS')
          .then(response => {
            if (!response) {
              PermissionsAndroid.request(
                'android.permission.POST_NOTIFICATIONS',
                {
                  title: 'Notification',
                  message:
                    'App needs access to your notification ' +
                    'so you can get Updates',
                  buttonNeutral: 'Ask Me Later',
                  buttonNegative: 'Cancel',
                  buttonPositive: 'OK',
                },
              );
            }
          })
          .catch(err => {
            console.log('Notification Error=====>', err);
          });
      } catch (err) {
        console.log(err);
      }
    }
  };
  // Request permission for push notifications
  async function requestUserPermission() {
    // Alert.alert('hi')

    const authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    if (enabled) {
      // Alert.alert('hello')
      getFCMToken();
      console.log('Notification permission granted.');
    } else {
      Alert.alert('yes')

      console.log('Notification permission denied.');
    }
  }

  // Get the FCM Token
  async function getFCMToken() {
    try {
      const token = await messaging().getToken();
      if (token) {
        console.warn('FCM Token:', token);
        return token; // You can store this token in your database if needed
      } else {
        console.log('Failed to get FCM token.');
      }
    } catch (error) {
      console.log('Error fetching FCM token:', error);
    }
  }

  useEffect(() => {
    requestNotificationPermission();
    requestUserPermission();
  }, []);

  return (
    <>
      <Provider store={store}>
        {/* <View style={styles.container}> */}
        {/* <StatusBar
            backgroundColor={Colors.whiteText}
            barStyle="dark-content"
          />
          <MyStatusBar backgroundColor={Colors.whiteText} /> */}
        <SafeAreaView style={{ flex: 1 }}>
          <NavigationContainer >
            {/* <Toast /> */}
            <Stack.Navigator
              screenOptions={{ animationEnabled: false, headerShown: false }}>


              {/* <Stack.Screen name="DummyScreen" component={DummyScreen} /> */}

              <Stack.Screen name="SplashScreen" component={SplashScreen} />
              <Stack.Screen name="SchoolCodeScreen" component={SchoolCodeScreen} />
              <Stack.Screen name="OtpInputScreen" component={OtpInputScreen} />

              <Stack.Screen
                name="DashboardScreen"
                component={DashboardScreen}
              />

              <Stack.Screen name="LoginScreen" component={LoginScreen} />
              <Stack.Screen
                name="LoginHomeScreen"
                component={LoginHomeScreen}
              />
              <Stack.Screen name="ExamSchedule" component={ExamSchedule} />

              <Stack.Screen
                name="QuizResultScreen"
                component={QuizResultScreen}
              />

              <Stack.Screen
                name="ViewPagerScreen"
                component={ViewPagerScreen}
              />
              <Stack.Screen
                name="NotificationScreen"
                component={NotificationScreen}
              />
              <Stack.Screen name="SignupScreen" component={SignupScreen} />
              <Stack.Screen
                name="ChangePasswordScreen"
                component={ChangePasswordScreen}
              />
              <Stack.Screen
                name="ForgotPasswordScreen"
                component={ForgotPasswordScreen}
              />
              <Stack.Screen
                name="MobileVerficationScreen"
                component={MobileVerficationScreen}
              />
              <Stack.Screen
                name="EmailVerficationScreen"
                component={EmailVerficationScreen}
              />
              <Stack.Screen
                name="VarificationScreen"
                component={VarificationScreen}
              />
              <Stack.Screen name="SuccessScreen" component={SuccessScreen} />
              <Stack.Screen
                name="ProfileScreen"
                component={ProfileScreen1Memo}
              />
              <Stack.Screen
                name="StudentDetailsScreen"
                component={StudentDetailsScreen}
              />
              <Stack.Screen
                name="LectureTimeTableScreen"
                component={LectureTimeTableScreen}
              />
              <Stack.Screen name="TeacherScreen" component={TeacherScreen} />
              <Stack.Screen
                name="AddStudentScreen"
                component={AddStudentScreen}
              />
              <Stack.Screen name="FeeScreen1Memo" component={FeeScreen1Memo} />
              <Stack.Screen name="FeeSlipMemo" component={FeeSlipMemo} />
              <Stack.Screen
                name="FeeStructureScreenMemo"
                component={FeeStructureScreenMemo}
              />
              <Stack.Screen name="PaymentScreen" component={PaymentScreen} />
              <Stack.Screen name="InvoiceScreen" component={InvoiceScreen} />
              <Stack.Screen name="MapTestingNew" component={MapTestingNew} />
              <Stack.Screen name="MoreScreen" component={MoreScreen} />
              <Stack.Screen
                name="MoreNoticationScreen"
                component={MoreNoticationScreen}
              />
              <Stack.Screen name="GalleryScreen" component={GalleryScreen} />
              <Stack.Screen
                name="ShowImageScreen"
                component={ShowImageScreen}
              />
              <Stack.Screen
                name="SelectedGalleryList"
                component={SelectedGalleryList}
              />
              <Stack.Screen name="EventScreen" component={EventScreen} />
              <Stack.Screen name="EventInfo" component={EventInfo} />
              <Stack.Screen
                name="SchoolDetailsScreen"
                component={SchoolDetailsScreen}
              />
              <Stack.Screen
                name="InvoiceListScreen"
                component={InvoiceListScreen}
              />
              <Stack.Screen name="AssignmentList" component={AssignmentList} />
              <Stack.Screen
                name="AssignmentDetail"
                component={AssignmentDetailScreen}
              />
              <Stack.Screen name="ShowImage" component={ShowImage} />
              <Stack.Screen
                name="LeaveApplication"
                component={LeaveApplicationScreen}
              />
              <Stack.Screen
                name="ReportCardListScreen"
                component={ReportCardListScreen}
              />
              <Stack.Screen
                name="ReportCardScreen"
                component={ReportCardScreen}
              />
              <Stack.Screen
                name="ClassTestScreen1"
                component={ClassTestScreen1}
              />
              <Stack.Screen
                name="ELearningScreen"
                component={ELearningScreen}
              />
              <Stack.Screen
                name="ELearningSyllabus"
                component={ELearningSyllabus}
              />
              <Stack.Screen
                name="AboutQuizScreen"
                component={AboutQuizScreen}
              />
              <Stack.Screen name="MyCalanderMemo" component={MyCalanderMemo} />
              <Stack.Screen
                name="QuizSheetScreen"
                component={QuizSheetScreen}
              />

              <Stack.Screen name="QuizTestScreen" component={QuizTestScreen} />

              <Stack.Screen
                name="QuizSolutionListScreen"
                component={QuizSolutionListScreen}
              />

              <Stack.Screen
                name="QuizFinalSubmitPopUp"
                component={QuizFinalSubmitPopUp}
              />
              <Stack.Screen
                name="VideoPlayerScreen"
                component={VideoPlayerScreen}
              />
              <Stack.Screen
                name="VideoListScreen"
                component={VideoListScreen}
              />
              <Stack.Screen name="Subjectlist" component={SubjectList} />
              <Stack.Screen name="ImageList" component={ImageListScreen} />
              <Stack.Screen name="ParentFeedBack" component={ParentFeedBack} />
              <Stack.Screen name="FeeReciept" component={FeeReciept} />
            </Stack.Navigator>
            {/* <Stack.Screen name="DriverLocationScreen" component={DriverLocationScreen} /> */}
            {/*

            {/* <Toast /> */}
          </NavigationContainer>
        </SafeAreaView>
        {/* </View> */}
      </Provider>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
});
export default App;
// import React from 'react';

// // Import Required Components
// import {
//   StyleSheet,
//   Text,
//   View,
//   TouchableOpacity,
//   PermissionsAndroid,
//   Image,
//   Platform,
// } from 'react-native';

// // Import RNFetchBlob for the file download
// import RNFetchBlob from 'rn-fetch-blob';

// const App = () => {
//   const REMOTE_IMAGE_PATH =
//     'https://www.africau.edu/images/default/sample.pdf'
//   const checkPermission = async () => {

//     // Function to check the platform
//     // If iOS then start downloading
//     // If Android then ask for permission

//     if (Platform.OS === 'ios') {
//       downloadImage();
//     } else {
//       try {
//         const granted = await PermissionsAndroid.request(
//           PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
//           {
//             title: 'Storage Permission Required',
//             message:
//               'App needs access to your storage to download Photos',
//           }
//         );
//         if (granted === PermissionsAndroid.RESULTS.GRANTED) {
//           // Once user grant the permission start downloading
//           console.log('Storage Permission Granted.');
//           downloadImage();
//         } else {
//           // If permission denied then show alert
//           alert('Storage Permission Not Granted');
//         }
//       } catch (err) {
//         // To handle permission related exception
//         console.warn(err);
//       }
//     }
//   };

//   const downloadImage = () => {
//     // Main function to download the image

//     // To add the time suffix in filename
//     let date = new Date();
//     // Image URL which we want to download
//     let image_URL = REMOTE_IMAGE_PATH;
//     // Getting the extention of the file
//     let ext = getExtention(image_URL);
//     ext = '.' + ext[0];
//     // Get config and fs from RNFetchBlob
//     // config: To pass the downloading related options
//     // fs: Directory path where we want our image to download
//     const { config, fs } = RNFetchBlob;
//     let PictureDir = fs.dirs.PictureDir;
//     let options = {
//       fileCache: true,
//       addAndroidDownloads: {
//         // Related to the Android only
//         useDownloadManager: true,
//         notification: true,
//         path:
//           PictureDir +
//           '/image_' +
//           Math.floor(date.getTime() + date.getSeconds() / 2) +
//           ext,
//         description: 'Image',
//       },
//     };
//     config(options)
//       .fetch('GET', image_URL)
//       .then(res => {
//         // Showing alert after successful downloading
//         console.log('res -> ', JSON.stringify(res));
//         alert('Image Downloaded Successfully.');
//       });
//   };

//   const getExtention = filename => {
//     // To get the file extension
//     return /[.]/.exec(filename) ?
//              /[^.]+$/.exec(filename) : undefined;
//   };

//   return (
//     <View style={styles.container}>
//       <View style={{ alignItems: 'center' }}>
//         <Text style={{ fontSize: 20, textAlign: 'center' }}>
//            Image Download
//         </Text>
//       </View>
//       <Image
//         source={{
//           uri: REMOTE_IMAGE_PATH,
//         }}
//         style={{
//           width: '100%',
//           height: 100,
//           resizeMode: 'contain',
//           margin: 5
//         }}
//       />
//       <TouchableOpacity
//         style={styles.button}
//         onPress={checkPermission}>
//         <Text style={styles.text}>
//           Download Image
//         </Text>
//       </TouchableOpacity>
//     </View>
//   );
// };

// export default App;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//    // justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#F5FCFF',
//     paddingTop:30
//   },
//   button: {
//     width: '70%',
//     padding: 10,
//     backgroundColor: '#00BFFF',
//     margin: 10,
//     height:50
//   },
//   text: {
//     color: '#fff',
//     fontSize: 20,
//     textAlign: 'center',
//     padding: 5,
//   },
// });
