// import React, {useEffect, useState} from 'react';
// import {
//   ActivityIndicator,
//   Dimensions,
//   FlatList,
//   Image,
//   PixelRatio,
//   SafeAreaView,
//   ScrollView,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View,
// } from 'react-native';
// import {connect} from 'react-redux';
// import {bindActionCreators} from 'redux';
// import Colors from '../../common/Colors';
// import {debugLog} from '../../common/Constants';
// import {myStyle} from '../../common/myStyle';
// import {getPrefs, setPrefs} from '../../common/Prefs';
// import {CustomeButtton} from '../../components/CustomeButtton';
// import Header from '../../components/Header';
// import {
//   setQuestionsIndex,
//   setQuestionsList,
// } from '../../redux_store/actions/indexActionJaswantApi';

// import {
//   hitQuizListApi,
//   setQuizSession,
// } from '../../redux_store/actions/indexActionsQuiz';
// import QuizSheet from '../component/QuizSheet';

// const QuizSheetScreen = props => {
//   const [isLoading, setLoading] = useState(false);
//   const [skiped, setSkiped] = useState(0);
//   const [attempt, setAttempt] = useState(0);

//   useEffect(() => {
//     return () => {
//       setPrefs('skip', '');
//       setPrefs('attempt', '');
//       props.setQuestionsIndex(0);
//     };
//   }, []);

//   useEffect(() => {
//     getPrefs('session').then(value => {
//       if (value != undefined) {
//         var myHeaders = new Headers();
//         myHeaders.append('Content-Type', 'application/json');

//         var raw = JSON.stringify({
//           session_id: value,
//         });

//         var requestOptions = {
//           method: 'POST',
//           headers: myHeaders,
//           body: raw,
//           redirect: 'follow',
//         };

//         setLoading(true);
//         debugLog(raw);
//         // return
//         fetch('http://35.159.9.64:5512/api/get_question_list', requestOptions)
//           .then(response => response.json())
//           .then(result => {
//             setLoading(false);
//             props.setQuestionsList(result);
//             setPrefs('quiz_list', JSON.stringify(result));
//           })
//           .catch(error => {
//             setLoading(false);
//             alert(error);
//             console.log('error', error);
//           });
//       }
//     });
//   }, []);

//   const onPressBack = () => {
//     setPrefs('skip', '');
//     setPrefs('attempt', '');
//     props.setQuestionsIndex(0);
//     props.navigation.goBack();
//   };

//   const onStart = index => {
//     setPrefs('skip', JSON.stringify(skiped));
//     setPrefs('attempt', JSON.stringify(attempt));
//     props.setQuestionsIndex(index);
//     props.navigation.navigate('QuizTestScreen');
//   };
//   let skip = 0;
//   const _renderItem = dataItem => {
//     return (
//       <TouchableOpacity
//         onPress={() => onStart(dataItem.index)}
//         style={{
//           backgroundColor:
//             dataItem.item.status == 0
//               ? '#E9EDF8'
//               : dataItem.item.status == -1
//               ? 'red'
//               : 'green',
//           width: Dimensions.get('window').width / 7.5,
//           height: Dimensions.get('window').width / 7.5,
//           margin: 10,
//           paddingVertical: 15,
//           borderRadius: 11,
//           alignItems: 'center',
//         }}>
//         <Text style={[myStyle.textBold, {fontSize: 14}]}>
//           {dataItem.index + 1}
//         </Text>
//       </TouchableOpacity>
//     );
//   };

//   const renderHeaderItem = data => {
//     getPrefs('skip').then((value) => {
//         if (value != undefined) {
//             setSkiped(value)
//         }
//     })

//     getPrefs('attempt').then((value) => {
//         if (value != undefined) {
//             setAttempt(value)
//         }
//     })

//     let skip = 0;
//     let at = 0;

//     props.questionList.map((item, index) => {
//       if (item.status == -1) {
//         skip = skip + 1;
//       }

//       if (item.status != -1 && item.status != 0) {
//         at = at + 1;
//       }

//       if (index == props.questionList.length - 1) {
//         console.log('hi');
//         console.log(skip);
//         setSkiped(skip);
//         setAttempt(at);
//       }
//     });

//     return (
//       <View
//         style={{
//           flexDirection: 'row',
//           marginTop: 10,
//           marginBottom: 20,
//           marginHorizontal: 10,
//           justifyContent: 'space-between',
//         }}>
//         <Text style={[myStyle.textBold, {fontSize: 14}]}>
//           {'Attempt : ' + attempt + '/' + props.questionList.length}{' '}
//         </Text>
//         <Text style={[myStyle.textBold, {fontSize: 14}]}>
//           {'Skip: ' + skiped}{' '}
//         </Text>
//         <Text style={[myStyle.textBold, {fontSize: 14}]}>{'Time: 30:00'} </Text>
//       </View>
//     );
//   };
//   return (
//     <SafeAreaView style={myStyle.container}>
//       <View style={[myStyle.container]}>
//         <Header
//           onPressBack={onPressBack}
//           // title={props.eLearningSyllabusList.subject_name + " Quiz"}
//           titleStyle={[myStyle.textBold, {fontSize: 14, color: 'black'}]}
//           style={{
//             height: 60,
//             backgroundColor: Colors.whiteText,
//             elevation: 2,
//             borderBottomRightRadius: 20,
//             borderBottomLeftRadius: 20,
//           }}
//         />

//         <View
//           style={{
//             flex: 1,
//             marginHorizontal: 15,
//             paddingBottom: 15,
//             marginTop: 10,
//           }}>
//           <FlatList
//             contentContainerStyle={{marginTop: 25}}
//             data={props.questionList}
//             renderItem={_renderItem}
//             ListHeaderComponent={renderHeaderItem}
//             keyExtractor={(item, index) => 'key' + index}
//             numColumns={5}
//             showsVerticalScrollIndicator={false}
//           />

//           <QuizSheet style={{marginHorizontal: 10}} />

//           <CustomeButtton
//             onPress={() => {
//               isLoading
//                 ? null
//                 : onStart(
//                     props.questionIndex == 0 ? 0 : props.questionIndex - 1,
//                   );
//             }}
//             title={props.questionIndex > 0 ? 'Continue' : 'Start'}
//             style={{marginBottom: 80, marginTop: 30, marginHorizontal: 20}}
//             titleStyle={[myStyle.textBold, {color: 'white', fontSize: 14}]}>
//             {isLoading ? (
//               <ActivityIndicator
//                 style={{marginLeft: 20}}
//                 size="small"
//                 color="white"
//               />
//             ) : null}
//           </CustomeButtton>
//         </View>
//       </View>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({});

// const mapStateToProps = state => {
//   const common = state.indexReducer;
//   const akshita = state.indexReducerAkshita;
//   const quiz = state.indexReducerQuiz;
//   const jaswant = state.indexReducerJaswant;

//   return {
//     quizComplexity: akshita.quizComplexity,
//     eLearningSyllabusList: akshita.eLearningSyllabusList,

//     quizSession: quiz.quizSession,
//     questionList: jaswant.questionList,
//     questionIndex: jaswant.questionIndex,
//   };
// };

// const mapDispatchToProps = dispatch => {
//   return bindActionCreators(
//     {
//       setQuizComplexity: list => setQuizComplexity(list),
//       hitQuizListApi: param => hitQuizListApi(param),

//       setQuizSession: details => setQuizSession(details),
//       setQuestionsList: list => setQuestionsList(list),
//       setQuestionsIndex: index => setQuestionsIndex(index),
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  ActivityIndicator,
  Alert,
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
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import Colors from '../../common/Colors';
import { API_BASE_URL, API_QUIZ_URL, debugLog } from '../../common/Constants';
import { myStyle } from '../../common/myStyle';
import { getPrefs, setPrefs } from '../../common/Prefs';
import { CustomeButtton } from '../../components/CustomeButtton';
import Header from '../../components/Header';
import {
  setQuestionsIndex,
  setQuestionsList,
} from '../../redux_store/actions/indexActionsJaswant';
import {
  hitQuizListApi,
  setQuizSession,
} from '../../redux_store/actions/indexActionsQuiz';

import QuizSheet from '../component/QuizSheet';
import AsyncStorage from '@react-native-async-storage/async-storage';
// const QuizSheetScreen = ({
//   setQuestionsIndex,
//   setQuestionsList,
//   questionList,
//   questionIndex,
//   navigation,
// }) => {
//   const [isLoading, setLoading] = useState(false);
//   const [skiped, setSkiped] = useState(0);
//   const [attempt, setAttempt] = useState(0);

//   useEffect(() => {
//     return () => {
//       setPrefs('skip', '');
//       setPrefs('attempt', '');
//       setQuestionsIndex(0);
//     };
//   }, []);

//   useEffect(() => {
//     getPrefs('session').then(value => {
//       if (value != undefined) {
//         var myHeaders = new Headers();
//         myHeaders.append('Content-Type', 'application/json');

//         var raw = JSON.stringify({
//           session_id: value,
//         });

//         debugLog('=====>' + raw);
//         var requestOptions = {
//           method: 'POST',
//           headers: myHeaders,
//           body: raw,
//           redirect: 'follow',
//         };

//         setLoading(true);
//         // return
//         fetch(API_QUIZ_URL + 'get_question_list', requestOptions)
//           .then(response => response.json())
//           .then(result => {
//             debugLog("result",result);
//             setLoading(false);
//             setQuestionsList(result);
//             setPrefs('quiz_list', JSON.stringify(result));
//           })
//           .catch(error => {
//             setLoading(false);
//             alert(error);
//             console.log('error', error);
//           });
//       }
//     });
//   }, []);

//   const onPressBack = () => {
//     setPrefs('skip', '');
//     setPrefs('attempt', '');
//     setQuestionsIndex(0);
//     // navigation.goBack()
//   };

//   const onStart = index => {
//     setPrefs('skip', JSON.stringify(skiped));
//     setPrefs('attempt', JSON.stringify(attempt));
//     setQuestionsIndex(index);
//     navigation.navigate('QuizTestScreen');
//   };

//   const _renderItem = dataItem => {
//     return (
//       <TouchableOpacity
//         onPress={() => onStart(dataItem.index)}
//         style={{
//           backgroundColor:
//             dataItem.item.status == 0
//               ? '#E9EDF8'
//               : dataItem.item.status == -1
//               ? 'red'
//               : 'green',
//           width: Dimensions.get('window').width / 6.8,
//           height: Dimensions.get('window').width / 6.8,
//           margin: 5,
//           paddingVertical: 15,
//           borderRadius: 11,
//           alignItems: 'center',
//           justifyContent: 'center',
//         }}>
//         <Text style={[myStyle.textBold, {fontSize: 14}]}>
//           {dataItem.index + 1}
//         </Text>
//       </TouchableOpacity>
//     );
//   };

//   const renderHeaderItem = data => {
//     getPrefs('skip').then(value => {
//       if (value != undefined) {
//         setSkiped(value);
//       }
//     });

//     getPrefs('attempt').then(value => {
//       if (value != undefined) {
//         setAttempt(value);
//       }
//     });

//     let skip = 0;
//     let at = 0;
//     questionList.map((item, index) => {
//       if (item.status == -1) {
//         skip = skip + 1;
//       }

//       if (item.status != -1 && item.status != 0) {
//         at = at + 1;
//       }

//       if (index == questionList.length - 1) {
//         setSkiped(skip);
//         setAttempt(at);
//       }
//     });

//     return (
//       <View
//         style={{
//           flexDirection: 'row',
//           marginTop: 10,
//           marginBottom: 20,
//           marginHorizontal: 10,
//           justifyContent: 'space-between',
//         }}>
//         <Text style={[myStyle.textBold, {fontSize: 14}]}>
//           {'Attempt : ' + attempt + '/' + questionList.length}{' '}
//         </Text>
//         <Text style={[myStyle.textBold, {fontSize: 14}]}>
//           {'Skip: ' + skiped}{' '}
//         </Text>
//         <Text style={[myStyle.textBold, {fontSize: 14}]}>{'Time: 30:00'} </Text>
//       </View>
//     );
//   };
//   return (
//     <SafeAreaView style={myStyle.container}>
//       <View style={[myStyle.container]}>
//         <Header
//           onPressBack={onPressBack}
//           title={' Quiz'}
//           titleStyle={[myStyle.textBold, {fontSize: 14, color: 'black'}]}
//           style={{
//             height: 60,
//             backgroundColor: Colors.whiteText,
//             elevation: 2,
//             borderBottomRightRadius: 20,
//             borderBottomLeftRadius: 20,
//           }}
//         />

//         <View
//           style={{
//             flex: 1,
//             marginHorizontal: 15,
//             paddingBottom: 15,
//             marginTop: 10,
//           }}>
//           <View style={{justifyContent: 'center', alignItems: 'center'}}>
//             <FlatList
//               data={questionList}
//               renderItem={_renderItem}
//               ListHeaderComponent={renderHeaderItem}
//               keyExtractor={(item, index) => 'key' + index}
//               numColumns={5}
//               showsVerticalScrollIndicator={false}
//             />
//           </View>
// <QuizSheet style={{marginHorizontal: 10}} />

//           <CustomeButtton
//             onPress={() => {
//               isLoading
//                 ? null
//                 : onStart(questionIndex == 0 ? 0 : questionIndex - 1);
//             }}
//             title={questionIndex > 0 ? 'Continue' : 'Start'}
//             style={{marginBottom: 80, marginTop: 30, marginHorizontal: 20}}
//             titleStyle={[myStyle.textBold, {color: 'white', fontSize: 14}]}>
//             {isLoading ? (
//               <ActivityIndicator
//                 style={{marginLeft: 20}}
//                 size="small"
//                 color="white"
//               />
//             ) : null}
//           </CustomeButtton>
//         </View>
//       </View>
//     </SafeAreaView>
//   );
// };
const QuizSheetScreen = ({
  setQuestionsIndex,
  setQuestionsList,
  questionList,
  questionIndex,
  navigation,
}) => {
  const [isLoading, setLoading] = useState(false);
  const [skiped, setSkiped] = useState(0);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    return () => {
      AsyncStorage.multiRemove(['skip', 'attempt']);
      setQuestionsIndex(0);
    };
  }, []);

  // Fetch question list from API
  useEffect(() => {
    const fetchQuestions = async () => {
      const sessionId = await AsyncStorage.getItem('session');
      if (sessionId) {
        const myHeaders = new Headers({
          'Content-Type': 'application/json',
        });

        const raw = JSON.stringify({ session_id: sessionId });

        setLoading(true);
        try {
          const response = await fetch(API_QUIZ_URL + 'get_question_list', {
            method: 'POST',
            headers: myHeaders,
            body: raw,
          });

          const result = await response.json();
          setQuestionsList(result);
          AsyncStorage.setItem('quiz_list', JSON.stringify(result));
        } catch (error) {
          alert('Failed to fetch questions');
          console.error('Error:', error);
        } finally {
          setLoading(false);
        }
      }
    };

    fetchQuestions();
  }, []);

  // Compute skip and attempt counts
  const computeStats = useCallback(() => {
    let skip = 0;
    let at = 0;

    questionList.forEach(item => {
      if (item.status === -1) skip++;
      else if (item.status !== 0) at++;
    });

    setSkiped(skip);
    setAttempt(at);
  }, [questionList]);

  useEffect(() => {
    computeStats();
  }, [computeStats]);


  const onPressBack = () => {
    Alert.alert(
      "Confirm Exit",
      "Are you sure you want to go back?",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "OK",
          onPress: async () => {
            await AsyncStorage.multiRemove(['skip', 'attempt']);
            setQuestionsIndex(0);
            navigation.goBack(); // Uncomment if navigation is needed
          }
        }
      ]
    );
  };


  const onStart = index => {
    AsyncStorage.multiSet([
      ['skip', JSON.stringify(skiped)],
      ['attempt', JSON.stringify(attempt)],
    ]);
    setQuestionsIndex(index);
    navigation.navigate('QuizTestScreen');
  };

  const _renderItem = ({ item, index }) => (
    <TouchableOpacity
      onPress={() => onStart(index)}
      style={{
        backgroundColor:
          item.status === 0 ? '#E9EDF8' : item.status === -1 ? 'red' : 'green',
        width: Dimensions.get('window').width / 6.8,
        height: Dimensions.get('window').width / 6.8,
        margin: 5,
        paddingVertical: 15,
        borderRadius: 11,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <Text style={[myStyle.textBold, { fontSize: 14 }]}>{index + 1}</Text>
    </TouchableOpacity>
  );

  const renderHeaderItem = useMemo(() => {
    return (
      <View
        style={{
          flexDirection: 'row',
          marginTop: 10,
          marginBottom: 20,
          marginHorizontal: 10,
          justifyContent: 'space-between',
        }}>
        <Text style={[myStyle.textBold, { fontSize: 14 }]}>
          {`Attempt: ${attempt}/${questionList?.length}`}
        </Text>
        <Text
          style={[myStyle.textBold, { fontSize: 14 }]}>{`Skip: ${skiped}`}</Text>
        <Text style={[myStyle.textBold, { fontSize: 14 }]}>{'Time: 30:00'}</Text>
      </View>
    );
  }, [attempt, skiped, questionList?.length]);

  return (
    <SafeAreaView style={myStyle.container}>
      <View style={myStyle.container}>
        <Header
          onPressBack={onPressBack}
          title="Quiz"
          titleStyle={[myStyle.textBold, { fontSize: 14, color: 'black' }]}
          style={{
            height: 60,
            backgroundColor: Colors.whiteText,
            elevation: 2,
            borderBottomRightRadius: 20,
            borderBottomLeftRadius: 20,
          }}
        />
        <View
          style={{
            flex: 1,
            marginHorizontal: 15,
            paddingBottom: 15,
            marginTop: 10,
          }}>
          <FlatList
            data={questionList}
            renderItem={_renderItem}
            ListHeaderComponent={renderHeaderItem}
            keyExtractor={(item, index) => `key-${index}`}
            numColumns={5}
            showsVerticalScrollIndicator={false}
          />
          <QuizSheet style={{ marginHorizontal: 10 }} />
          <CustomeButtton
            onPress={() =>
              isLoading
                ? null
                : onStart(questionIndex === 0 ? 0 : questionIndex - 1)
            }
            title={questionIndex > 0 ? 'Continue' : 'Start'}
            style={{ marginBottom: 80, marginTop: 30, marginHorizontal: 20 }}
            titleStyle={[myStyle.textBold, { color: 'white', fontSize: 14 }]}>
            {isLoading && (
              <ActivityIndicator
                style={{ marginLeft: 20 }}
                size="small"
                color="white"
              />
            )}
          </CustomeButtton>
        </View>
      </View>
    </SafeAreaView>
  );
};



const styles = StyleSheet.create({});

const mapStateToProps = state => {
  const common = state.indexReducer;
  const akshita = state.indexReducerAkshita;
  const quiz = state.indexReducerQuiz;
  const jaswant = state.indexReducerJaswant;
  return {
    quizComplexity: akshita.quizComplexity,
    // // eLearningSyllabusList: akshita.eLearningSyllabusList,

    quizSession: quiz.quizSession,
    questionList: jaswant.quiz_list,
    questionIndex: jaswant.questionIndex,
  };
};

const mapDispatchToProps = dispatch => {
  return bindActionCreators(
    {
      setQuizComplexity: list => setQuizComplexity(list),
      hitQuizListApi: param => hitQuizListApi(param),

      setQuizSession: details => setQuizSession(details),
      setQuestionsList: list => setQuestionsList(list),
      setQuestionsIndex: index => setQuestionsIndex(index),
    },
    dispatch,
  );
};
export default connect(mapStateToProps, mapDispatchToProps)(QuizSheetScreen);
