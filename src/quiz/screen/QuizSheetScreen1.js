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
// import {debugLog} from '../common/Constants';
// import {myStyle} from '../../common/myStyle';
// import {getPrefs, setPrefs} from '../common/Prefs';
// import HeaderComponent from '../component/HeaderComponent';
// import QuizSheet from '../component/QuizSheet';
// import {
//   setAttemptQuiz,
//   setQuestionsIndex,
//   setQuestionsList,
//   setQuizSession,
//   setSkipedQuiz,
// } from '../../redux_store/actions/indexActionsJaswant';
// import {CustomeButtton} from '../../components/CustomeButtton';

// const QuizSheetScreen1 = props => {
//   const [skiped, setSkiped] = useState(0);
//   const [attempt, setAttempt] = useState(0);

//   const _renderItem = dataItem => {
//     return (
//       <TouchableOpacity
//         // onPress={() => onStart(dataItem.index)}
//         onPress={() => props.onContinue(dataItem.index)}
//         style={{
//           backgroundColor:
//             dataItem.item.status == 0
//               ? '#E9EDF8'
//               : dataItem.item.status == -1
//               ? '#EA2A2A'
//               : '#3DC13A',
//           width: Dimensions.get('window').width / 6.8,
//           height: Dimensions.get('window').width / 6.8,
//           margin: 10,
//           paddingVertical: 15,
//           borderRadius: 11,
//           alignItems: 'center',
//           justifyContent: 'center',
//         }}>
//         <Text style={[myStyle.textBold, {fontSize: 14, textAlign: 'center'}]}>
//           {dataItem.index + 1}
//         </Text>
//       </TouchableOpacity>
//     );
//   };

//   const renderHeaderItem = data => {
//     let skip = 0;
//     let at = 0;

//     props.quiz_list.map((item, index) => {
//       if (item.status == -1) {
//         skip = skip + 1;
//       }

//       if (item.status != -1 && item.status != 0) {
//         at = at + 1;
//       }

//       if (index == props.quiz_list.length - 1) {
//         setSkiped(skip);
//         setAttempt(at);
//         props.setAttemptQuiz(at);
//         props.setSkipedQuiz(skip);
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
//           {'Attempt : ' + attempt + '/' + props.quiz_list.length}{' '}
//         </Text>
//         <Text style={[myStyle.textBold, {fontSize: 14}]}>
//           {'Skip: ' + skiped}{' '}
//         </Text>
//         <Text style={[myStyle.textBold, {fontSize: 14}]}>
//           {'Time:'} {props.exam_info.time_alloted} {'min'}{' '}
//         </Text>
//       </View>
//     );
//   };

//   return (
//     <SafeAreaView style={myStyle.container}>
//       <View style={[myStyle.container]}>
//         <HeaderComponent
//           onPressBack={props.onPressBack}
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
//             data={props.quiz_list}
//             renderItem={_renderItem}
//             ListHeaderComponent={renderHeaderItem}
//             keyExtractor={(item, index) => 'key' + index}
//             numColumns={5}
//             showsVerticalScrollIndicator={false}
//           />

//           <QuizSheet style={{marginHorizontal: 10}} />

//           <CustomeButtton
//             isLoading={props.isLoading}
//             // onPress={() => { props.onContinue(props.index) }}
//             onPress={() => {
//               props.onContinue(props.index - 1);
//             }}
//             title="Continue"
//             style={{marginBottom: 80, marginTop: 30, width: '100%'}}
//             titleStyle={[myStyle.textBold, {color: 'white', fontSize: 14}]}
//           />
//         </View>
//       </View>
//     </SafeAreaView>
//   );
// };

// const mapStateToProps = state => {
//   const common = state.indexReducer;
//   const jazz = state.indexReducerJaswant;

//   return {
//     quiz_session: jazz.quiz_session,
//     quiz_list: jazz.quiz_list,
//     quiz_attempt_index: jazz.quiz_attempt_index,
//     exam_info: jazz.exam_info,
//   };
// };

// const mapDispatchToProps = dispatch => {
//   return bindActionCreators(
//     {
//       setQuizSession: details => setQuizSession(details),
//       setQuestionsList: list => setQuestionsList(list),
//       setQuestionsIndex: index => setQuestionsIndex(index),
//       setAttemptQuiz: attempt => setAttemptQuiz(attempt),
//       setSkipedQuiz: skiped => setSkipedQuiz(skiped),
//     },
//     dispatch,
//   );
// };
// export default connect(mapStateToProps, mapDispatchToProps)(QuizSheetScreen1);
import React, {useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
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
import Colors from '../../common/Colors';
import {myStyle} from '../../common/myStyle';
import {getPrefs, setPrefs} from '../common/Prefs';
import HeaderComponent from '../component/HeaderComponent';
import QuizSheet from '../component/QuizSheet';
import {
  setAttemptQuiz,
  setQuestionsIndex,
  setQuestionsList,
  setQuizSession,
  setSkipedQuiz,
} from '../../redux_store/actions/indexActionsJaswant';
import {CustomeButtton} from '../../components/CustomeButtton';

const QuizSheetScreen1 = props => {
  const [skiped, setSkiped] = useState(0);
  const [attempt, setAttempt] = useState(0);

  const dispatch = useDispatch();
  const quizList = useSelector(state => state.indexReducerJaswant.quiz_list);
  const examInfo = useSelector(state => state.indexReducerJaswant.exam_info);

  useEffect(() => {
    let skip = 0;
    let at = 0;

    quizList.forEach(item => {
      if (item.status === -1) {
        skip++;
      }

      if (item.status !== -1 && item.status !== 0) {
        at++;
      }
    });

    setSkiped(skip);
    setAttempt(at);
    dispatch(setAttemptQuiz(at));
    dispatch(setSkipedQuiz(skip));
  }, [quizList, dispatch]);
  const _renderItem = ({item, index}) => {
    return (
      <TouchableOpacity
        onPress={() => props.onContinue(index)}
        style={{
          backgroundColor:
            item.status === 0
              ? '#E9EDF8'
              : item.status === -1
              ? '#F6A21E'
              : '#3DC13A',
          width: Dimensions.get('window').width / 6.8,
          height: Dimensions.get('window').width / 6.8,
          margin: 5,
          paddingVertical: 15,
          borderRadius: 11,
          alignItems: 'center',
          justifyContent: 'center',
          borderWidth: 2,
          borderColor:    item.status === 0
          ? '#E9EDF8'
          : item.status === -1
          ? '#FFA52C'
          : '#50C878',
        }}>
        <Text style={[myStyle.textBold, {fontSize: 14, textAlign: 'center'}]}>
          {index + 1}
        </Text>
      </TouchableOpacity>
    );
  };

  const renderHeaderItem = () => {
    return (
      <View
        style={{
          flexDirection: 'row',
          marginTop: 10,
          marginBottom: 20,
          marginHorizontal: 10,
          justifyContent: 'space-between',
        }}>
        <Text style={[myStyle.textBold, {fontSize: 14}]}>
          {'Attempt : ' + attempt + '/' + quizList.length}{' '}
        </Text>
        <Text style={[myStyle.textBold, {fontSize: 14}]}>
          {'Skip: ' + skiped}{' '}
        </Text>
        <Text style={[myStyle.textBold, {fontSize: 14}]}>
          {'Time:'} {examInfo.time_alloted} {'min'}{' '}
        </Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={myStyle.container}>
      <View style={[myStyle.container]}>
        <HeaderComponent
          onPressBack={props.onPressBack}
          titleStyle={[myStyle.textBold, {fontSize: 14, color: 'black'}]}
          style={{
            height: 50,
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
            // paddingBottom: 15,
            marginTop: 10,
          }}>
          <View style={{justifyContent: 'center', alignItems: 'center'}}>
            <FlatList
              contentContainerStyle={{marginTop: 15}}
              data={quizList}
              renderItem={_renderItem}
              ListHeaderComponent={renderHeaderItem}
              keyExtractor={(item, index) => 'key' + index}
              numColumns={5}
              showsVerticalScrollIndicator={false}
            />
          </View>
          <QuizSheet style={{marginHorizontal: 10}} />

          <CustomeButtton
            isLoading={props.isLoading}
            onPress={() => {
              props.onContinue(props.index - 1);
            }}
            title="Continue"
            style={{marginBottom: 40, marginTop: 20, width: '100%'}}
            titleStyle={[myStyle.textBold, {color: 'white', fontSize: 14}]}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};
export default QuizSheetScreen1;
