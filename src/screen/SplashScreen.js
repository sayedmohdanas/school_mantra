// import React, { Component } from "react";
// import { View, Image, Text, ImageBackground, StyleSheet, SafeAreaView, StatusBar } from "react-native";
// import { debugLog } from "../common/Constants";
// import { getPrefs } from "../common/Prefs";

// class SplashScreen extends Component {

//   componentDidMount() {
//     // setTimeout(() => {
     
//     //   getPrefs('user_login').then((value) => {
//     //     if (value != undefined && value == '1') {
//     //       this.props.navigation.navigate('DashboardScreen');
//     //       // this.props.navigation.navigate('AboutQuizScreen');

//     //       return;
//     //     }
//     //   })

//     //   // getPrefs('mobile_verified').then((value) => {
//     //   //   if (value != undefined && value == '1') {
//     //   //     this.props.navigation.navigate('EmailVerficationScreen');
//     //   //     return;
//     //   //   }
//     //   // })

//     //   // getPrefs('user_signup').then((value) => {
//     //   //   if (value != undefined && value == '1') {
//     //   //     this.props.navigation.navigate('MobileVerficationScreen');
//     //   //     return;
//     //   //   }
//     //   // })

//     //   this.props.navigation.navigate('ViewPagerScreen');

//     // }, 1000)
//     this.user_check()
//   }
// user_check = async () =>{
//   if(await getPrefs('student_login') == null || undefined){
//     this.props.navigation.navigate('LoginScreen')
//   }else if(await getPrefs('student_login') != null || undefined && await getPrefs('user_login') == 1){
//     this.props.navigation.navigate('DashboardScreen');
//   }
// }

//   onMessage = (msg) => {
//     debugLog(msg.nativeEvent.data)
//   }

//   render() {
//     return (
//       <SafeAreaView style={styles.container}>
//         <StatusBar
//           />
//         <ImageBackground source={require('../../assets/app-logo.png')} style={styles.image}>
//         </ImageBackground>

//       </SafeAreaView>
//     )
//   }
// }


// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   image: {
//     flex: 1,
//     resizeMode: "cover",
//     justifyContent: "center"
//   },
//   text: {
//     color: "white",
//     fontSize: 42,
//     fontWeight: "bold",
//     textAlign: "center",
//     backgroundColor: "#000000a0"
//   }
// });

// export default SplashScreen;




// import React, { Component } from 'react';
// import { View, Image, StyleSheet, StatusBar, SafeAreaView } from 'react-native';
// import { getPrefs } from '../common/Prefs';
// import { debugLog } from '../common/Constants';

// class SplashScreen extends Component {
//   componentDidMount() {
//     setTimeout(this.user_check, 3000); // 1-second delay
//   }

//   user_check = async () => {
//     const studentLogin = await getPrefs('student_login');
//     const userLogin = await getPrefs('user_login');

//     debugLog('Student Login:', studentLogin);
//     debugLog('User Login:', userLogin);

//     if (studentLogin == null || studentLogin === undefined) {
//       this.props.navigation.replace('LoginScreen');
//     } else if (userLogin == '1') {
//       this.props.navigation.replace('DashboardScreen');
//     } else {
//       this.props.navigation.replace('LoginScreen');
//     }
//   };

//   render() {
//     return (
//       <SafeAreaView style={styles.container}>
//         <StatusBar backgroundColor="#FFFFFF" barStyle="dark-content" />
//         <Image
//           source={require('../../assets/app-logo.png')}
//           style={styles.logo}
//         />
//       </SafeAreaView>
//     );
//   }
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#FFFFFF',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   logo: {
//     width: 200,
//     height: 200,
//     resizeMode: 'contain',
//   },
// });

// export default SplashScreen;







import React, { Component } from 'react';
import { View, Image, StyleSheet, StatusBar, SafeAreaView } from 'react-native';
import { getPrefs } from '../common/Prefs';
import { debugLog } from '../common/Constants';

class SplashScreen extends Component {
  componentDidMount() {
    setTimeout(this.user_check, 3000); // 3-second splash delay
  }

  user_check = async () => {
    try {
      const schoolCode = await getPrefs('school_code');
      const studentLogin = await getPrefs('student_login');
      const userLogin = await getPrefs('user_login');

      debugLog('School Code:', schoolCode);
      debugLog('Student Login:', studentLogin);
      debugLog('User Login:', userLogin);

      if (!schoolCode) {
        this.props.navigation.replace('SchoolCodeScreen');
      } else if (studentLogin && userLogin === '1') {
        this.props.navigation.replace('DashboardScreen');
      } else {
        this.props.navigation.replace('LoginScreen',{
  schoolCode 
        });
      }
    } catch (error) {
      debugLog('Error in user_check:', error);
      this.props.navigation.replace('SchoolCodeScreen'); // fallback
    }
  };

  render() {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar backgroundColor="#FFFFFF" barStyle="dark-content" />
        <Image
          source={require('../../assets/app-logo.png')}
          style={styles.logo}
        />
      </SafeAreaView>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 200,
    height: 200,
    resizeMode: 'contain',
  },
});

export default SplashScreen;
