// import { GoogleSignin, statusCodes } from '@react-native-community/google-signin';
import { StackActions } from '@react-navigation/routers';
import React, { Component } from 'react';
import {
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Button,
  NativeModules,
  Alert,
  Image,
} from 'react-native';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import Colors from '../common/Colors';
import Constants, { debugLog } from '../common/Constants';
import { myStyle } from '../common/myStyle';
import { getPrefs, setPrefs } from '../common/Prefs';
import { CustomeButtton } from '../components/CustomeButtton';
import { LoginHeader } from '../components/LoginHeader';
import MyInput from '../components/MyInput';
import { hitLoginApi } from '../redux_store/actions/indexActionApi';
import { setUserId } from '../redux_store/actions/indexActions';
import {
  setLoginInfo,
  setMobile,
  setPass,
  setShowPass,
  setStudentDetails,
  setStudentDetailsList,
} from '../redux_store/actions/indexActionsJaswant';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Loader } from '../components/Loader';
import DeviceInfo from 'react-native-device-info';
import messaging from '@react-native-firebase/messaging';
import SchoolHeader from '../components/SchoolHeadeer';
import FooterComponent from '../components/FooterComponent';
import LoginInputField from '../components/LoginInputField';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from '../common/metriecs';

const { HelloPT } = NativeModules;
class LoginScreen extends Component {
  constructor(props) {
    super(props);
    const { schoolCode } = this.props.route.params || {}; // get from params safely

    this.state = {
      users: [], // Initialize the 'users' array as an empty array
      loader: false,
      schoolCode: schoolCode || '', // set from param or fallback to ''
    };
  }

  onChangeTextPass = password => {
    this.props.setPass(password);
  };

  showPassword = () => {
    this.props.setShowPass(!this.props.showpass);
  };

  _validation = () => {
    // const reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    const pass =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{5,})/;
    this.props.navigation.navigate('DashboardScreen');
  };
  getdeviceId = async () => {
    var uniqueId = await DeviceInfo.getUniqueId();
    return uniqueId;
  };
  componentDidMount() {
    // GoogleSignin.configure({
    //     webClientId: "446921249604-7j6885k27e15ivordbn5n1eeis3ormlr.apps.googleusercontent.com", // client ID of type WEB for your server(needed to verify user ID and offline access)
    //     offlineAccess: true, // if you want to access Google API on behalf of the user FROM YOUR SERVER
    //     forceCodeForRefreshToken: true, // [Android] related to `serverAuthCode`, read the docs link below *.
    //     accountName: '', // [Android] specifies an account name on the device that should be used
    // });
    // GoogleSignin.configure();
  }
  // Request permission for push notifications
  async requestUserPermission() {
    const authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    if (enabled) {
      console.log('Notification permission granted.');
    } else {
      console.log('Notification permission denied.');
    }
  }

  // Get the FCM Token
  async getFCMToken() {
    try {
      const token = await messaging().getToken();
      if (token) {
        console.log('FCM Token:', token);
        return token; // You can store this token in your database if needed
      } else {
        console.log('Failed to get FCM token.');
      }
    } catch (error) {
      console.log('Error fetching FCM token:', error);
    }
  }
  componentDidMount() {
    this.requestUserPermission();
  }

  //google signin
  // googleSignIn = async () => {
  //   try {
  //     await GoogleSignin.hasPlayServices();
  //     const info = await GoogleSignin.signIn();
  //     // Hit Api
  //     this.props.navigation.navigate('DashboardScreen');
  //   } catch (error) {
  //     if (error.code === statusCodes.SIGN_IN_CANCELLED) {
  //       // user cancelled the login flow
  //     } else if (error.code === statusCodes.IN_PROGRESS) {
  //       // operation (e.g. sign in) is in progress already
  //     } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
  //       // play services not available or outdated
  //     } else {
  //       // some other error happened
  //     }
  //   }
  // };

  // signOut = async () => {
  //     try {
  //         await GoogleSignin.revokeAccess();
  //         await GoogleSignin.signOut();
  //         // setUserInfo(null); // Remember to remove the user from your app's state as well
  //     } catch (error) {
  //         console.error(error);
  //     }
  // };

  // for login api
  onClickLogin = async () => {
    const res = await getPrefs('student_login');
    if (res != null) {
      this.setState({ users: JSON.parse(res) });
    }
    if (this.props.mobile == '' || this.props.password == '') {
      Alert.alert('Please enter User-Id and password');
      return;
    }
    // console.log(await getPrefs("school_data"));
    const school_data = JSON.parse(await getPrefs("school_data"))
    // console.log("school_data", school_data);
    function getSessionYear(year) {
      const startYear = parseInt(year, 10);
      const endYear = (startYear + 1).toString().slice(-2); // get last 2 digits
      return `${startYear}-${endYear}`;
    }


    let bodyContent = {
      device_token: await this.getdeviceId(),
      user_name: this.props.mobile,
      password: this.props.password,
      // school_code: this.props.route.params.schoolCode,
      school_code: await getPrefs('school_code'),
      session_data: {
        db_name: school_data?.db_name,
        session_year: getSessionYear(new Date().getFullYear()),
      },
    };
    console.log('bodyyyyyyyyyyyyyyyyyyyyyyy', bodyContent);


    // this.setState({loader:true})
    let reqOptions = {
      url: Constants.API_NODE_URL + 'student-login',
      method: 'POST',
      data: bodyContent,
    };

    let response = await axios.request(reqOptions);
    const { data } = response;
    // console.log("data=====>", data);

    // data.db_name = this.props.mobile;
    if (data.status == 1) {
      // if (data.device_exists == 0) {
      let bodyContent = {
        device_token: await this.getdeviceId(),
        fcm_id: await this.getFCMToken(),
        reg_no: data?.student_details[0].id,
        session_data: {
          db_name: data.db_name,
          session_year: data?.session_resp[0]?.session_year,
        },
      };
      this.setState({ loader: true });
      let reqOptions = {
        url: Constants.API_NODE_URL + 'update-st-fcm-id',
        method: 'POST',
        data: bodyContent,
      };

      let response = await axios.request(reqOptions);
      console.log("response", response);
      // }

      this.setState({ loader: false });

      if (
        !this.state.users.some(e =>
          e.student_details.some(e => e.id == data.student_details[0].id),
        )
      ) {
        console.log('log---data---if--block', data);

        this.props.setStudentDetails(data);

        setPrefs('user_login', '1');

        const updatedUsers = [...this.state.users, data]; // ✅ Build new array

        this.setState({ users: updatedUsers }); // ✅ Set state with new array
        setPrefs('student_login', JSON.stringify(updatedUsers)); // ✅ Store the same array in prefs

        // console.log('Saved student_login:', JSON.stringify(updatedUsers));
        this.props.navigation.navigate('StudentDetailsScreen');
      }
      else {
        setPrefs('user_login', '1');
        console.log('log---data---else--block', data);
        this.props.setStudentDetails(data);

        this.props.navigation.navigate('StudentDetailsScreen');
      }
    } else {
      this.setState({ loader: false });
      Alert.alert(data.message);
    }
  };

  // called on signup btn
  onSignUp = () => { };

  // addUserToState = () => {
  //   var raw = JSON.stringify({
  //     school: {
  //       device_os: 'Android',
  //       device_token: '7A0E4-517dsD-9D908-1EB3C9B8E749',
  //       email: 'harshkumar1493@gmail.com',
  //       email_otp: 18693,
  //       name: 'Harsh Kumar ',
  //       password: '123456',
  //       phone: '7394886868',
  //       sms_otp: 13322,
  //     },
  //   });

  // }
  // parseAndMapData = () => {
  //   const { users } = this.state;

  //   // Parse JSON strings within the array
  //   const parsedData = users.map((jsonString) => JSON.parse(jsonString));

  //   // Map over the resulting objects and display data
  //   return parsedData.map((item, index) => (
  //     <View key={index}>
  //       <Text style={{color:"red"}}>Name: {item.school.name}</Text>
  //       <Text style={{color:"red"}}>Email: {item.school.email}</Text>
  //       {/* Add more fields as needed */}
  //     </View>
  //   ));
  // }
  render() {
    // console.log('schoolcode=>', this.props.route.params)
    const { users } = this.state;
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar
          hidden={false}
          backgroundColor="white"
        // barStyle="dark-content"
        />
        <View style={styles.container}>
          {/* <TouchableOpacity
            style={{
              position: 'absolute',
              top: responsiveHeight(8),
              left: responsiveWidth(5),
              zIndex: 1,
              padding: 8
            }}
            onPress={() => this.props.navigation.navigate('SchoolCodeScreen')
            }
          >
            <Image
              source={require('../../assets/assets/back.png')} // your back icon image
              style={{ width: 24, height: 24, resizeMode: 'contain' }}
            />
          </TouchableOpacity> */}
          <ScrollView style={styles.container}>
            <View style={{ paddingHorizontal: responsiveWidth(30), marginTop: responsiveHeight(40), }}>

              {/* <View style={{marginHorizontal:responsiveWidth(30),backgroundColor:'red'}}>

              </View> */}

              <SchoolHeader />

              <View style={styles.loginHeader}>
                <Text style={styles.heading}>Welcome</Text>
                <Text style={styles.subText}>
                  Enter your details to sign in to your account.
                </Text>
              </View>


              {/* <MyInput
                label="School Code"
                value={this.state.schoolCode}
                onChangeText={schoolCode => {
                  this.setState({ schoolCode: schoolCode });
                }}
                keyboardType="email-address"
                style={{ marginTop: 120 }}
              /> */}

              {/* <MyInput
                label="Enter User-Id"
                value={this.props.mobile}
                onChangeText={mobile => {
                  this.props.setMobile(mobile);
                }}
                keyboardType="email-address"
                style={{ marginTop: 14 }}
              /> */}
              <LoginInputField
                placeholder="Enter User-Id"
                value={this.props.mobile}
                onChangeText={mobile => {
                  this.props.setMobile(mobile);
                }}
                keyboardType="email-address"
                containerStyle={{ marginTop: responsiveHeight(15) }}
                leftIcon={require('../../assets/pin.png')} // ← your image path here
              />

              {/* <MyInput
                type="password"
                label="Your Password"
                value={this.props.password}
                onChangeText={password => {
                  this.onChangeTextPass(password);
                }}
                keyboardType="email-address"
                maxLength={15}
                // secureTextEntry={this.props.showpass}
                secureTextEntry={true}
                onPress={() => this.showPassword()}
                showpass={this.props.showpass}
                style={{ marginTop: 20, alignItems: 'center' }}
              /> */}
              <LoginInputField
                placeholder="Your Password"
                value={this.props.password}
                onChangeText={(password) => this.onChangeTextPass(password)}
                // keyboardType="email-address"
                maxLength={15}
                leftIcon={require('../../assets/lockedIcon.png')}
                isPassword
                containerStyle={{ marginTop: responsiveHeight(15) }}
              />


              <CustomeButtton
                onPress={() => {
                  this.onClickLogin();
                }}
                title="Login"
                style={{ marginTop: responsiveHeight(20) }}
              />
              <View style={{flexDirection:'row',justifyContent:'space-between'}}>

 <TouchableOpacity
                style={{ marginTop: 20, }}
                onPress={() =>
                  this.props.navigation.navigate('SchoolCodeScreen')
                }>
                <Text
                  style={[
                    myStyle.textBold,
                    { color: Colors.blue, fontSize: 12 },
                  ]}>
                  {'Change School Code'}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{ marginTop: 20 }}
                onPress={() =>
                  this.props.navigation.navigate('ForgotPasswordScreen')
                }>
                <Text
                  style={[
                    myStyle.textBold,
                    { color: Colors.blue, fontSize: 12 },
                  ]}>
                  {'Forgot Password?'}
                </Text>
              </TouchableOpacity>
              </View>

              {/* <CustomeButtton
                onPress={this.googleSignIn}
                title="Continue with Google"
                style={{marginTop: 50}}
                icon_left={require('../../assets/google1.png')}
                txtStyle={{color: '#E45F37'}}
              /> */}

              {/* <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'center',
                  marginTop: 60,
                }}>
                <Text
                  style={[
                    myStyle.textNormal,
                    {color: Colors.grayColor, fontSize: 12},
                  ]}>
                  {"Don't have an account?"}
                </Text>
                <TouchableOpacity onPress={() => this.onSignUp()}>
                  <Text
                    style={[
                      myStyle.textBold,
                      {color: Colors.signuptextcolor, fontSize: 12},
                    ]}>
                    {' Sign up'}
                  </Text>
                </TouchableOpacity>
              </View> */}
              <View></View>
            </View>
          </ScrollView>
          <FooterComponent />
          {this.state.loader && <Loader />}
        </View>

      </SafeAreaView>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundColor,
  },

  view2: {
    height: 50,
    borderRadius: 20,
    backgroundColor: Colors.textinputcolor,
    marginTop: 120,
    paddingLeft: 40,
    elevation: 1,
  },

  btn: {
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.blue,
    marginTop: 30,
    borderRadius: 20,
  },
  loginHeader: {
    marginTop: responsiveHeight(20),          // roughly equivalent to responsiveHeight(40)
    paddingHorizontal: responsiveWidth(14),   // roughly equivalent to responsiveWidth(10)
  },
  heading: {
    fontSize: responsiveFontSize(26),            // direct value instead of responsiveFontSize(26)
    fontWeight: 'bold',
  },
  subText: {
    fontSize: responsiveFontSize(14),            // direct value
    // marginBottom: 20,        // roughly equivalent to responsiveHeight(8)
    color: '#777',
  },

});

const mapStateToProps = state => {
  let common = state.indexReducer;
  let jas = state.indexReducerJaswant;

  return {
    is_loading: common.is_loading,
    user_id: common.user_id,

    mobile: jas.mobile,
    password: jas.password,
    showpass: jas.showpass,
    loginInfo: common.loginInfo,
    students_list: jas.students_list,
  };
};

const mapDispatchToProps = dispatch => {
  return bindActionCreators(
    {
      setMobile: mobile => setMobile(mobile),
      setPass: password => setPass(password),
      setShowPass: showpass => setShowPass(showpass),
      hitLoginApi: param => hitLoginApi(param),
      setLoginInfo: login_info => setLoginInfo(login_info),
      setUserId: id => setUserId(id),
      setStudentDetails: students_details =>
        setStudentDetails(students_details),
      setStudentDetailsList: list => setStudentDetailsList(list),
    },
    dispatch,
  );
};

export default connect(mapStateToProps, mapDispatchToProps)(LoginScreen);









