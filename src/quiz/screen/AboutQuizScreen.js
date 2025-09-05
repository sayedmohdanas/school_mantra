// import React, { Component } from "react";
// import { ActivityIndicator, Dimensions, FlatList, Image, PixelRatio, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
// import { TextInput } from "react-native-gesture-handler";
// import WebView from "react-native-webview";
// import { connect } from "react-redux";
// import { bindActionCreators } from "redux";
// import Colors from "../../common/Colors";
// import { debugLog } from "../../common/Constants";
// import { myStyle } from "../../common/myStyle";
// import { setPrefs } from "../../common/Prefs";
// import { CustomeButtton } from "../../components/CustomeButtton";
// import Header from "../../components/Header";
// import { setQuizSession } from "../../redux_store/actions/indexActionsQuiz";
// import CheckBox from "../component/CheckBox";
// import QuizComplexityComponent from "../component/QuizComplexityComponent";
// import ELearningSyllabusQuiz_Row from "../row/ELearningSyllabusQuiz_Row";

// class AboutQuizScreen extends Component {
//     constructor(props) {
//         super(props);
//         this.state = {
//             is_check: false,
//             on_simple: true,
//             on_moderate: false,
//             on_hard: false,
//             isLoading: false,

//             coupan_code: '',
//             quizInfo: '',
//             complexity_type: '',
//             description: '',
//             introduction: '',
//             time_alloted: '',
//             total_questions: '',
//             max_marks: '',
//             tnc: ''

//         }
//     }

//     componentDidMount() {
//         var myHeaders = new Headers();
//         myHeaders.append("Content-Type", "application/json");

//         var raw = JSON.stringify({
//             "school": {
//                 "stu_id": "Android",
//                 "exam_id": 3,
//                 "coupon_code": 1222
//             }
//         });

//         var requestOptions = {
//             method: 'POST',
//             headers: myHeaders,
//             body: raw,
//             redirect: 'follow'
//         };

//         fetch("https://demoapps.in/school/index.php/user_controller/exam_info", requestOptions)
//             .then(response => response.json())
//             .then(response => {
//                 let _response = response.school;
//                 console.log('oooooooooooooooooooo');
//                 console.log(_response)
//                 setPrefs('about_quiz', JSON.stringify(_response))
//                 this.setState({
//                     quizInfo: _response,
//                     description: _response.description,
//                     introduction: _response.introduction,
//                     time_alloted: _response.time_alloted,
//                     total_questions: _response.total_questions,
//                     max_marks: _response.max_marks,
//                     complexity_type: _response.complexity_type,
//                     tnc: _response.tnc
//                 })
//             })
//             .catch(error => console.log('error', error));
//     }

//     onNext = () => {
//         var myHeaders = new Headers();
//         myHeaders.append("Content-Type", "application/json");

//         var raw = JSON.stringify({
//             "user_id": 1,
//             "coupon_code": 7789
//         });

//         var requestOptions = {
//             method: 'POST',
//             headers: myHeaders,
//             body: raw,
//             redirect: 'follow'
//         };
//         this.setState({ isLoading: true })
//         fetch("http://35.159.9.64:5512/api/allot_exam", requestOptions)
//             .then(response => response.json())
//             .then(result => {
//                 if (result.status == 1) {
//                     debugLog(result)
//                     setPrefs('session', JSON.stringify(result.session_id))
//                     this.props.setQuizSession(result.session_id)
//                     this.setState({ isLoading: false })
//                     this.props.navigation.navigate('QuizSheetScreen')
//                 } else {
//                     alert(result.msg)
//                     // alert("Coupan code invalid");
//                 }
//             })
//             .catch(error => {
//                 this.setState({ isLoading: false })
//                 alert(error)
//                 console.log('error', error)
//             });
//     }

//     setCheckUncheck = () => {
//         this.setState({ is_check: !this.state.is_check })
//     }

//     onPressBack = () => {
//         this.props.navigation.goBack()
//     }

//     onPressSimple = () => {
//         this.setState({
//             on_simple: true,
//             on_moderate: false,
//             on_hard: false
//         })
//     }
//     onPressModerate = () => {
//         this.setState({
//             on_simple: false,
//             on_moderate: true,
//             on_hard: false
//         })
//     }
//     onPressHard = () => {
//         this.setState({
//             on_simple: false,
//             on_moderate: false,
//             on_hard: true
//         })
//     }

//     _renderItem = (dataItem) => {
//         return (
//             <ELearningSyllabusQuiz_Row
//                 dataRow={dataItem.item}
//             //   onPress={this.onPressElearningSubject}
//             />
//         )
//     }
//     onClickNext = () => {
//         this.props.navigation.navigate('QuizSheetScreen')
//     }

//     renderLoadingView = () => {
//         return (
//             <View style={{
//                 borderRadius: 10,
//                 backgroundColor: "white",
//                 flex: 1,
//             }}>
//                 <ActivityIndicator
//                     size={"large"}
//                     color={Colors.textColor}
//                     hidesWhenStopped={true}
//                 />
//             </View>
//         );
//     }

//     render() {
//         return (
//             <SafeAreaView style={myStyle.container}>
//                 <Header onPressBack={() => this.onPressBack()}
//                     // title={this.props.eLearningSyllabusList.subject_name}
//                     style={{
//                         height: 62, elevation: 3, backgroundColor: Colors.whiteText,
//                         borderBottomRightRadius: 20, borderBottomLeftRadius: 20
//                     }}
//                 />
//                 <ScrollView
//                     showsVerticalScrollIndicator={false}
//                     style={[myStyle.container]}>

//                     <View style={{ flex: 1, marginHorizontal: 15, paddingVertical: 20, }}>

//                         <View style={{ flexDirection: 'row', alignItems: 'center', }}>

//                             <Text
//                                 style={[myStyle.textBold, { fontSize: 14, marginBottom: 3, marginRight: 20 }]}>
//                                 {'Enter Coupan Code'}
//                             </Text>

//                             <TextInput
//                                 placeholder="Enter Coupan Code here"
//                                 onChangeText={(txt) => this.setState({
//                                     coupan_code: txt
//                                 })}
//                                 keyboardType="number-pad"
//                             />
//                         </View>

//                         {/*
//                         <Text style={[myStyle.textBold, { fontSize: 14, marginBottom: 10 }]}>
//                             {'Complexity'}
//                         </Text> */}

//                         {/* <QuizComplexityComponent
//                             complexity_type={this.state.complexity_type}
//                             onPressSimple={() => this.onPressSimple()}
//                             onPressModerate={() => this.onPressModerate()}
//                             onPressHard={() => this.onPressHard()}

//                             on_simple={this.state.on_simple}
//                             on_moderate={this.state.on_moderate}
//                             on_hard={this.state.on_hard}
//                         /> */}

//                         <View style={{ marginTop: 20, }} >
//                             <Text style={[myStyle.textBold, { fontSize: 14, }]}>
//                                 {'Description'}
//                             </Text>

//                             <Text style={[myStyle.textNormal, { fontSize: 14, marginTop: 3, color: Colors.grayColor }]}>
//                                 {this.state.description}
//                             </Text>

//                             <Text style={[myStyle.textBold, { fontSize: 14, marginTop: 30 }]}>
//                                 {'Instruction'}
//                             </Text>
//                             {/* <Text style={[myStyle.textNormal, { fontSize: 14, marginTop: 5, color: Colors.grayColor }]}>
//                                 {this.state.introduction}
//                             </Text> */}

//                             <WebView
//                                 originWhitelist={['*']}
//                                 source={{ html: this.state.introduction }}
//                                 style={[StyleSheet.absoluteFill, {
//                                     // height:170,
//                                     // height: Dimensions.get('window').height / 5,
//                                     flex: 1,
//                                     backgroundColor: Colors.backgroundColor,
//                                 }]}
//                                 renderLoading={this.renderLoadingView}
//                                 javaScriptEnabled={true}
//                                 domStorageEnabled={true}
//                                 scalesPageToFit={(Platform.OS === 'android') ? false : true}
//                             />

//                         </View>

//                         <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 25 }}>
//                             <Text style={[myStyle.textBold, { fontSize: 15 }]}>{'Time: ' + this.state.time_alloted + ' mins'} </Text>
//                             <Text style={[myStyle.textBold, { fontSize: 15 }]}>{'Question: ' + this.state.total_questions} </Text>
//                         </View>
//                         <Text style={[myStyle.textBold, { fontSize: 15, marginTop: 12 }]}>{'Maximum Marks: ' + this.state.max_marks} </Text>

//                         <CheckBox
//                             onPress={() => this.setCheckUncheck()}
//                             is_check={this.state.is_check}
//                             onPressUrl={() => this.props.navigation.navigate('QuizTncScreen', {
//                                 tnc: this.state.tnc
//                             })}
//                         />

//                         {this.state.is_check ?

//                             <CustomeButtton
//                                 onPress={() => { this.onNext() }}
//                                 title='Next'
//                                 style={{ marginTop: 45, marginHorizontal: 20 }}
//                             >
//                                 {this.state.isLoading ? <ActivityIndicator style={{ marginLeft: 20 }} size="small" color="white" /> : null}
//                             </CustomeButtton>

//                             :

//                             <CustomeButtton
//                                 // onPress={() => { this.onNext() }}
//                                 disabled={true}
//                                 title='Next'
//                                 style={{ marginTop: 45, marginHorizontal: 20, backgroundColor: Colors.btncolor, elevation: 0 }}
//                                 titleStyle={{ color: Colors.grayColor, fontSize: 14 }}
//                             >
//                             </CustomeButtton>
//                         }

//                     </View>

//                 </ScrollView >
//             </SafeAreaView >

//         )
//     }
// }

// const styles = StyleSheet.create({

// });

// const mapStateToProps = (state) => {
//     const common = state.indexReducer;
//     const akshita = state.indexReducerAkshita;
//     const quiz = state.indexReducerQuiz;

//     return {
//         quizComplexity: akshita.quizComplexity,
//         eLearningSyllabusList: akshita.eLearningSyllabusList,
//         quizSession: quiz.quizSession
//     };
// };

// const mapDispatchToProps = (dispatch) => {
//     return bindActionCreators(
//         {
//             setQuizComplexity: (list) => setQuizComplexity(list),
//             setQuizSession: (details) => setQuizSession(details),
//         }, dispatch);
// };
// export default connect(mapStateToProps, mapDispatchToProps)(AboutQuizScreen);
import React, { Component } from 'react';
import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  Image,
  PixelRatio,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { TextInput } from 'react-native-gesture-handler';
import WebView from 'react-native-webview';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import Colors from '../../common/Colors';
import { debugLog, API_BASE_URL, API_QUIZ_URL } from '../../common/Constants';
import { myStyle } from '../../common/myStyle';
import { setPrefs } from '../../common/Prefs';
import { CustomeButtton } from '../../components/CustomeButtton';
import Header from '../../components/Header';
import { setQuizSession } from '../../redux_store/actions/indexActionsQuiz';
import CheckBox from '../component/CheckBox';
import QuizComplexityComponent from '../component/QuizComplexityComponent';
import ELearningSyllabusQuiz_Row from '../row/ELearningSyllabusQuiz_Row';
import {
  setAlotExam,
  setCoupanCode,
  setExamInfo,
  setIsChecked,
  setIsInternet,
  setTotalSeconds,
  setTotalTime,
} from '../../redux_store/actions/indexActionsJaswant';
import {
  hitAlotExamApi,
  hitExamInfoApi,
} from '../../redux_store/actions/indexActionApi';
import { UpperCase } from '../../common/CommonFunction';
import RenderHTML from 'react-native-render-html';
class AboutQuizScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      is_check: false,
      on_simple: true,
      on_moderate: false,
      on_hard: false,
      isLoading: false,

      coupan_code: '',
      quizInfo: '',
      complexity_type: '',
      description: '',
      introduction: '',
      time_alloted: '',
      total_questions: '',
      max_marks: '',
      tnc: '',
    };
  }

  componentDidMount() {
    var myHeaders = new Headers();
    myHeaders.append('Content-Type', 'application/json');

    var raw = JSON.stringify({
      school: {
        stu_id: 'Android',
        exam_id: 3,
        coupon_code: 1222,
      },
    });
    debugLog(raw);
    var requestOptions = {
      method: 'POST',
      headers: myHeaders,
      body: raw,
      redirect: 'follow',
    };

    fetch(
      'https://demoapps.in/school/index.php/user_controller/exam_info',
      requestOptions,
    )
      .then(response => response.json())
      .then(response => {
        let _response = response.school;
        console.log('oooooooooooooooooooo');
        console.log(_response);
        setPrefs('about_quiz', JSON.stringify(_response));
        this.setState({
          quizInfo: _response,
          description: _response.description,
          introduction: _response.introduction,
          time_alloted: _response.time_alloted,
          total_questions: _response.total_questions,
          max_marks: _response.max_marks,
          complexity_type: _response.complexity_type,
          tnc: _response.tnc,
        });
      })
      .catch(error => console.log('error', error));
  }

  onNext = () => {
    var myHeaders = new Headers();
    myHeaders.append('Content-Type', 'application/json');

    var raw = JSON.stringify({
      user_id: 4,
      coupon_code: 34322,
      name: 'tt',
      mobile: 980980988,
      subject_id: this.props.route.params.subject_id,
      chapter_id: this.props.route.params.chapter_id,
    });
    debugLog(raw)
    var requestOptions = {
      method: 'POST',
      headers: myHeaders,
      body: raw,
      redirect: 'follow',
    };
    this.setState({ isLoading: true });
    console.log(API_QUIZ_URL + 'allot_exam');

    fetch(API_QUIZ_URL + 'allot_exam', requestOptions)
      .then(response => response.json())
      .then(result => {
        debugLog(result);
        if (result.status == 1) {
          setPrefs('session', JSON.stringify(result.session_id));
          this.props.setQuizSession(result.session_id);
          this.setState({ isLoading: false });
          this.props.setTotalSeconds(10 * 60);
          // this.props.setTotalSeconds(180)
          this.getTotalTime(10 * 60);
          this.props.navigation.navigate('QuizSheetScreen');
        } else {
          alert(result.msg);
          // alert("Coupan code invalid");
        }
      })
      .catch(error => {
        this.setState({ isLoading: false });
        alert(error);
        console.log('error', error);
      });
  };
  getTotalTime(secs) {
    let hours = Math.floor(secs / (60 * 60));

    let divisor_for_minutes = secs % (60 * 60);
    let minutes = Math.floor(divisor_for_minutes / 60);

    let divisor_for_seconds = divisor_for_minutes % 60;
    let seconds = Math.ceil(divisor_for_seconds);

    let obj = {
      h: hours,
      m: minutes,
      s: seconds,
      progressIterval: 100 / minutes,
    };
    // store calculated time in redux using setTotalTime
    this.props.setTotalTime(obj);
    console.log(obj);
  }
  setCheckUncheck = () => {
    this.setState({ is_check: !this.state.is_check });
  };

  onPressBack = () => {
    this.props.navigation.goBack();
  };

  onPressSimple = () => {
    this.setState({
      on_simple: true,
      on_moderate: false,
      on_hard: false,
    });
  };
  onPressModerate = () => {
    this.setState({
      on_simple: false,
      on_moderate: true,
      on_hard: false,
    });
  };
  onPressHard = () => {
    this.setState({
      on_simple: false,
      on_moderate: false,
      on_hard: true,
    });
  };

  _renderItem = dataItem => {
    return (
      <ELearningSyllabusQuiz_Row
        dataRow={dataItem.item}
      //   onPress={this.onPressElearningSubject}
      />
    );
  };
  onClickNext = () => {
    this.props.navigation.navigate('QuizSheetScreen');
  };

  renderLoadingView = () => {
    return (
      <View
        style={{
          borderRadius: 10,
          backgroundColor: 'white',
          flex: 1,
        }}>
        <ActivityIndicator
          size={'large'}
          color={Colors.textColor}
          hidesWhenStopped={true}
        />
      </View>
    );
  };

  render() {
    return (
      <SafeAreaView style={myStyle.container}>
        <Header
          onPressBack={() => this.onPressBack()}
          title={UpperCase(this.props.route.params.chapter_name)}
          style={{
            height: 62,
            elevation: 3,
            backgroundColor: Colors.whiteText,
            borderBottomRightRadius: 20,
            borderBottomLeftRadius: 20,
            marginBottom: 2,
          }}
        />
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={[myStyle.container]}>
          <View style={{ flex: 1, marginHorizontal: 15, paddingVertical: 10 }}>
            {/* <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text
                style={[
                  myStyle.textBold,
                  {fontSize: 14, marginBottom: 3, marginRight: 20},
                ]}>
                {'Enter Coupan Code'}
              </Text>

              <TextInput
                placeholder="Enter Coupan Code here"
                onChangeText={txt =>
                  this.setState({
                    coupan_code: txt,
                  })
                }
                placeholderTextColor={Colors.placeHolderColor}
                style={{
                  color: Colors.placeHolderColor,
                  // borderWidth: 1,
                  borderColor: Colors.grayColor,
                  height: 40,
                }}
                keyboardType="number-pad"
              />
            </View> */}

            <Text style={[myStyle.textBold, { fontSize: 14, marginBottom: 5, marginTop: 10 }]}>
              {'Complexity'}
            </Text>

            <QuizComplexityComponent
              complexity_type={this.state.complexity_type}
              onPressSimple={() => this.onPressSimple()}
              onPressModerate={() => this.onPressModerate()}
              onPressHard={() => this.onPressHard()}
              on_simple={this.state.on_simple}
              on_moderate={this.state.on_moderate}
              on_hard={this.state.on_hard}
            />

            <View style={{ marginTop: 20 }}>
              <Text style={[myStyle.textBold, { fontSize: 14 }]}>
                {'Description'}
              </Text>

              <Text
                style={[
                  myStyle.textNormal,
                  { fontSize: 14, marginTop: 3, color: Colors.grayColor },
                ]}>
                {this.state.description}
              </Text>

              <Text style={[myStyle.textBold, { fontSize: 14, marginTop: 30 }]}>
                {'Instruction'}
              </Text>

              <RenderHTML source={{ html: this.state.introduction }}
                tagsStyles={{
                  p: { fontSize: 13, color: Colors.grayColor },
                  b: { fontSize: 13, color: Colors.grayColor },
                }}
              />


            </View>

            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: 25,
              }}>
              <Text style={[myStyle.textBold, { fontSize: 15 }]}>
                {'Time: ' + this.state.time_alloted + ' mins'}{' '}
              </Text>
              <Text style={[myStyle.textBold, { fontSize: 15 }]}>
                {'Question: ' + this.state.total_questions}{' '}
              </Text>
            </View>
            <Text style={[myStyle.textBold, { fontSize: 15, marginTop: 12 }]}>
              {'Maximum Marks: ' + this.state.max_marks}{' '}
            </Text>

            <CheckBox
              onPress={() => this.setCheckUncheck()}
              is_check={this.state.is_check}
            // onPressUrl={() =>
            //   this.props.navigation.navigate('QuizTncScreen', {
            //     tnc: this.state.tnc,
            //   })
            // }
            />

            {this.state.is_check ? (
              <CustomeButtton
                onPress={() => {
                  this.onNext();
                }}
                title="Next"
                style={{ marginTop: 45, marginHorizontal: 20 }}>
                {this.state.isLoading ? (
                  <ActivityIndicator
                    style={{ marginLeft: 20 }}
                    size="small"
                    color="white"
                  />
                ) : null}
              </CustomeButtton>
            ) : (
              <CustomeButtton
                // onPress={() => { this.onNext() }}
                disabled={true}
                title="Next"
                style={{
                  marginTop: 45,
                  marginHorizontal: 20,
                  backgroundColor: Colors.btncolor,
                  elevation: 0,
                }}
                titleStyle={{
                  color: Colors.grayColor,
                  fontSize: 14,
                }}></CustomeButtton>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }
}

const styles = StyleSheet.create({});

// const mapStateToProps = (state) => {
//     const common = state.indexReducer;
//     const akshita = state.indexReducerAkshita;
//     const quiz = state.indexReducerQuiz;

//     return {
//         quizComplexity: akshita.quizComplexity,
//         eLearningSyllabusList: akshita.eLearningSyllabusList,
//         quizSession: quiz.quizSession
//     };
// };

// const mapDispatchToProps = (dispatch) => {
//     return bindActionCreators(
//         {
//             setQuizComplexity: (list) => setQuizComplexity(list),
//             setQuizSession: (details) => setQuizSession(details),
//         }, dispatch);
// };
// export default connect(mapStateToProps, mapDispatchToProps)(AboutQuizScreen);
// import React, {Component} from 'react';
// import {
//   ActivityIndicator,
//   SafeAreaView,
//   ScrollView,
//   StyleSheet,
//   Text,
//   View,
//   TextInput,
//   Dimensions,
//   TouchableOpacity,
//   Image,
// } from 'react-native';
// import WebView from 'react-native-webview';
// import {connect} from 'react-redux';
// import {bindActionCreators} from 'redux';
// import Constants, {debugLog} from '../common/Constants';
// import {myStyle} from '../common/myStyle';
// import {setPrefs} from '../common/Prefs';
// import ELearningSyllabusQuiz_Row from '../row/ELearningSyllabusQuiz_Row';

// import HeaderComponent from '../component/HeaderComponent';
// import {CustomeButtton} from '../component/CustomeButton';
// import Colors from '../common/Colors';
// import CheckBox from '../component/CheckBox';
// import {StackActions} from '@react-navigation/routers';
// import {NetworkUtils} from '../common/common';
// import InternetNotConnectedPupup from '../component/InternetNotConnectedPupup';

// class AboutQuizScreen extends Component {
//   constructor(props) {
//     super(props);
//     this.state = {
//       is_check: false,
//       on_simple: true,
//       on_moderate: false,
//       on_hard: false,
//       isLoading: false,
//     };
//   }

//   componentDidMount() {
//     // Check internet connection
//     NetworkUtils().then(res => {
//       if (res.isConnected == false) {
//         this.props.setIsInternet(true);
//       }
//     });

//     // body of about_quiz api
//     let params = {
//       school: {
//         stu_id: this.props.user_id,
//         exam_id: 3,
//       },
//     };

//     this.setState({isLoading: true});

//     // pass about_quiz body to fetch api
//     this.props.hitExamInfoApi(params).then(res => {
//       if (res.school.status == 1) {
//         this.setState({isLoading: false});

//         setPrefs('about_quiz', JSON.stringify(res.school));
//         this.props.setExamInfo(res.school);
//         this.props.setTotalSeconds(res.school.time_alloted * 60);
//         // this.props.setTotalSeconds(180)
//         this.getTotalTime(res.school.time_alloted * 60);
//         // this.getTotalTime(180)
//       } else {
//         alert('Something went wrong!');
//       }
//     });
//   }

//   // calculate total time for the quiz

//   // hit api of alot_exam
//   onNext = () => {
//     // body of alot_exam
//     let param = {
//       user_id: this.props.user_id,
//       coupon_code: this.props.coupan_code,
//     };

//     // call action method for hitting api alot_exam
//     // pass above param  to hitAlotExamApi
//     debugLog(param);
//     this.props.hitAlotExamApi(param).then(response => {
//       debugLog(response);
//       if (response.status == 1) {
//         // saving response in redux
//         this.props.setQuizSession(response.session_id);
//         this.props.setAlotExam(response);
//         this.props.navigation.dispatch(StackActions.replace('QuizSheetScreen'));
//       } else {
//         alert(response.msg);
//       }
//     });
//   };

//   setCheckUncheck = () => {
//     this.setState({is_check: !this.state.is_check});
//   };

//   onPressBack = () => {
//     this.props.navigation.goBack();
//   };

//   onPressSimple = () => {
//     this.setState({
//       on_simple: true,
//       on_moderate: false,
//       on_hard: false,
//     });
//   };
//   onPressModerate = () => {
//     this.setState({
//       on_simple: false,
//       on_moderate: true,
//       on_hard: false,
//     });
//   };
//   onPressHard = () => {
//     this.setState({
//       on_simple: false,
//       on_moderate: false,
//       on_hard: true,
//     });
//   };

//   // component for flatlist render item
//   _renderItem = dataItem => {
//     return (
//       <ELearningSyllabusQuiz_Row
//         dataRow={dataItem.item}
//         //   onPress={this.onPressElearningSubject}
//       />
//     );
//   };
//   onClickNext = () => {
//     this.props.navigation.navigate('QuizSheetScreen');
//   };

//   // loader for WebView
//   renderLoadingView = () => {
//     return (
//       <View
//         style={{
//           borderRadius: 10,
//           backgroundColor: 'white',
//           flex: 1,
//         }}>
//         <ActivityIndicator
//           size={'large'}
//           color={Colors.textColor}
//           hidesWhenStopped={true}
//         />
//       </View>
//     );
//   };

//   render() {
//     return (
//       <SafeAreaView style={myStyle.container}>
//         <HeaderComponent
//           onPressBack={() => this.onPressBack()}
//           // title={this.props.eLearningSyllabusList.subject_name}
//           style={{
//             height: 62,
//             elevation: 3,
//             backgroundColor: Colors.whiteText,
//             borderBottomRightRadius: 20,
//             borderBottomLeftRadius: 20,
//           }}
//         />
//         <ScrollView
//           showsVerticalScrollIndicator={false}
//           style={[myStyle.container]}>
//           <View style={{flex: 1, marginHorizontal: 15, paddingVertical: 20}}>
//             <View style={{flexDirection: 'row', alignItems: 'center'}}>
//               <Text
//                 style={[
//                   myStyle.textBold,
//                   {fontSize: 14, marginBottom: 3, marginRight: 20},
//                 ]}>
//                 {'Enter Coupan Code'}
//               </Text>

//               <TextInput
//                 placeholder="Enter Coupan Code here"
//                 onChangeText={txt => this.props.setCoupanCode(txt)}
//                 keyboardType="number-pad"
//               />
//             </View>

//             {/*
//                         <Text style={[myStyle.textBold, { fontSize: 14, marginBottom: 10 }]}>
//                             {'Complexity'}
//                         </Text> */}

//             {/* <QuizComplexityComponent
//                             complexity_type={this.state.complexity_type}
//                             onPressSimple={() => this.onPressSimple()}
//                             onPressModerate={() => this.onPressModerate()}
//                             onPressHard={() => this.onPressHard()}

//                             on_simple={this.state.on_simple}
//                             on_moderate={this.state.on_moderate}
//                             on_hard={this.state.on_hard}
//                         /> */}

//             <View style={{marginTop: 20}}>
//               <Text style={[myStyle.textBold, {fontSize: 14}]}>
//                 {'Description'}
//               </Text>

//               <Text
//                 style={[
//                   myStyle.textNormal,
//                   {fontSize: 14, marginTop: 3, color: Colors.grayColor},
//                 ]}>
//                 {this.props.exam_info.description}
//               </Text>

//               <Text style={[myStyle.textBold, {fontSize: 14, marginTop: 30}]}>
//                 {'Instruction'}
//               </Text>

//               {this.state.isLoading ? (
//                 <ActivityIndicator size="small" color={Colors.blue} />
//               ) : (
//                 <WebView
//                   originWhitelist={['*']}
//                   source={{html: this.props.exam_info.introduction}}
//                   style={[
//                     {
//                       height: Dimensions.get('window').height / 5,
//                       backgroundColor: Colors.backgroundColor,
//                     },
//                   ]}
//                   renderLoading={this.renderLoadingView}
//                   javaScriptEnabled={true}
//                   domStorageEnabled={true}
//                   scalesPageToFit={Platform.OS === 'android' ? false : true}
//                 />
//               )}
//             </View>

//             <View
//               style={{
//                 flexDirection: 'row',
//                 justifyContent: 'space-between',
//                 marginTop: 25,
//               }}>
//               <Text style={[myStyle.textBold, {fontSize: 15}]}>
//                 {'Time: ' + this.props.exam_info.time_alloted + ' mins'}{' '}
//               </Text>
//               <Text style={[myStyle.textBold, {fontSize: 15}]}>
//                 {'Question: ' + this.props.exam_info.total_questions}{' '}
//               </Text>
//             </View>
//             <Text style={[myStyle.textBold, {fontSize: 15, marginTop: 12}]}>
//               {'Maximum Marks: ' + this.props.exam_info.max_marks}{' '}
//             </Text>

//             <CheckBox
//               onPress={() => this.props.setIsChecked(!this.props.isCheckedQuiz)}
//               is_check={this.props.isCheckedQuiz}
//               onPressUrl={() => this.props.navigation.navigate('QuizTncScreen')}
//             />

//             <CustomeButtton
//               isLoading={this.props.isLoading}
//               onPress={() => {
//                 this.props.isCheckedQuiz ? this.onNext() : null;
//               }}
//               disabled={this.props.isCheckedQuiz ? false : true}
//               title="Next"
//               style={{
//                 marginTop: 45,
//                 marginHorizontal: 20,
//                 backgroundColor: this.props.isCheckedQuiz
//                   ? Colors.blue
//                   : Colors.btncolor,
//                 elevation: this.props.isCheckedQuiz ? 5 : 0,
//                 width: '100%',
//               }}
//               titleStyle={{
//                 color: this.props.isCheckedQuiz
//                   ? Colors.whiteText
//                   : Colors.textColor,
//               }}
//             />
//           </View>
//         </ScrollView>

//         {this.props.isInternet ? (
//           <InternetNotConnectedPupup
//             onOk={() => this.props.setIsInternet(false)}
//           />
//         ) : null}
//       </SafeAreaView>
//     );
//   }
// }

const mapStateToProps = state => {
  const common = state.indexReducer;
  const jazz = state.indexReducerJaswant;

  return {
    isLoading: common.isLoading,
    user_id: common.user_id,
    alot_exam: jazz.alot_exam,
    exam_info: jazz.exam_info,
    quiz_session: jazz.quiz_session,
    coupan_code: jazz.coupan_code,
    isCheckedQuiz: jazz.isCheckedQuiz,
    isInternet: jazz.isInternet,
  };
};

const mapDispatchToProps = dispatch => {
  return bindActionCreators(
    {
      setQuizSession: list => setQuizSession(list),
      setAlotExam: details => setAlotExam(details),
      setExamInfo: details => setExamInfo(details),
      setCoupanCode: coupan => setCoupanCode(coupan),
      setIsChecked: isTrue => setIsChecked(isTrue),

      hitExamInfoApi: param => hitExamInfoApi(param),
      hitAlotExamApi: param => hitAlotExamApi(param),
      setTotalSeconds: seconds => setTotalSeconds(seconds),
      setTotalTime: t => setTotalTime(t),
      setIsInternet: isTrue => setIsInternet(isTrue),
    },
    dispatch,
  );
};
export default connect(mapStateToProps, mapDispatchToProps)(AboutQuizScreen);
