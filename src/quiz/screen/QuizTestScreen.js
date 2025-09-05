import React, { Component } from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Alert,
} from 'react-native';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import Colors from '../../common/Colors';
import { NetworkUtils } from '../../common/common';
import { debugLog } from '../../common/Constants';
// import { CustomeButtton } from "../../component/CustomeButton";
import QuizSubmitPopUp from '../component/QuizSubmitPopUp';
import QuizTimeOutPopup1 from '../component/QuizTimeOutPopup1';
import {
  hitGetQuestionApi,
  hitGetQuestionListApi,
  hitSaveAnswerApi,
} from '../../redux_store/actions/indexActionApi';
import {
  setAttemptQuiz,
  setGetQuestion,
  setIsClickedOption,
  setIsLoadingPrevious,
  setIsLoadingReview,
  setIsLoadingSaveAndNext,
  setIsLoadingSaveAndSubmit,
  setIsLoadingSkip,
  setIsPrevious,
  setIsSaveAndNext,
  setIsSubmit,
  setProgress,
  setProgressInterval,
  setQuestionsIndex,
  setQuestionsList,
  setQuizDetails,
  setQuizSession,
  setSelectedAnswer,
  setSelectedQusId,
  setSkipedQuiz,
  setSubmitLoading,
  setTime,
  setTotalSeconds,
  setTotalTime,
  setUpdateQuizList,
  setUpdateQuizOptionList,
} from '../../redux_store/actions/indexActionsJaswant';
import TestOptionRow from '../row/TestOptionRow';
import TestQuizRow from '../row/TestQuizRow';
import QuizSheetScreen1 from './QuizSheetScreen1';
import { myStyle } from '../../common/myStyle';
import { CustomeButtton } from '../../components/CustomeButtton';
import { Loader } from '../../components/Loader';
import { forceTouchHandlerName } from 'react-native-gesture-handler/lib/typescript/handlers/ForceTouchGestureHandler';
import { NavigationRouteContext } from '@react-navigation/native';

class QuizTestScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      time: {
        h: 0,
        m: 0,
      },
      s: 0,

      bgColor: '#4ECEAF',
      isQuizSheet: false,
      isLoadingFirstTime: false,
      isEndPop: false,
      progress: 0,
      loader: false,
    };
    this.timer = 0;
    this.startTimer = this.startTimer.bind(this);
    this.countDown = this.countDown.bind(this);
  }

  secondsToTime(secs) {
    let hours = Math.floor(secs / (60 * 60));

    let divisor_for_minutes = secs % (60 * 60);
    let minutes = Math.floor(divisor_for_minutes / 60);

    let divisor_for_seconds = divisor_for_minutes % 60;
    let seconds = Math.ceil(divisor_for_seconds);

    let obj = {
      h: hours,
      m: minutes,
      s: seconds,
    };

    if (this.state.time.s == 0 && obj.m < this.props.total_time.m) {
      debugLog('====>');
      this.props.setProgress(
        this.props.progress + this.props.total_time.progressIterval,
      );
    }

    // for progress bg color change on given time
    if (obj.m < 6) {
      this.setState({ bgColor: '#ffcf46' });
    }

    if (obj.m < 3) {
      this.setState({ bgColor: '#f75252' });
    }

    if (obj.m == 0 && obj.s == 0) {
      // this.onSubmitAndTimeOut(I)
      this.onSaveAndSubmit(true);
    }

    return obj;
  }

  // start timer by calling it on any button or within the componentDidMount()
  startTimer() {
    if (this.timer == 0 && this.props.total_seconds > 0) {
      this.timer = setInterval(this.countDown, 1000);
    }
  }

  countDown() {
    let seconds = this.props.total_seconds - 1;
    this.setState({
      time: this.secondsToTime(seconds),
      seconds: seconds,
    });
    this.props.setTotalSeconds(seconds);

    if (seconds == 0) {
      clearInterval(this.timer);
    }
  }

  componentDidMount() {
    // Check internet connection is available or not
    // NetworkUtils().then(res => {
    //   console.log(res.isConnected);
    //   if (res.isConnected !== true) {
    //     Alert.alert('Please check your internet connection!');
    //   }
    // });
    // reset progress
    setInterval(() => {
      // if (this.state.progress === 10 * 60) {
      //   clearInterval(this.interval);
      // } else {
      this.setState(prevState => ({
        progress: prevState.progress + 1,
      }));
      // }
    }, 1000); // 1 second interval
    this.props.setIsClickedOption(false);

    let timeLeftVar = this.secondsToTime(this.props.total_seconds);
    this.setState({ time: timeLeftVar });
    this.getFirstQuiz();
    this.startTimer();
  }

  componentWillUnmount() {
    clearInterval(this.timer);
    this.props.setProgress(0);
  }

  // manage skip and attempt count by calling this method inside onSaveAndNext and onNext
  setSkipAttempt = () => {
    let skip = 0;
    let at = 0;
    this.props.quiz_list.map((item, index) => {
      if (item.status == -1) {
        skip = skip + 1;
      }
      if (item.status != -1 && item.status != 0) {
        at = at + 1;
      }
      if (index == this.props.quiz_list.length - 1) {
        this.props.setAttemptQuiz(at);
        this.props.setSkipedQuiz(skip);
      }
    });
  };

  // call this method in componentDidMont() for the first time quistione and it's options
  getFirstQuiz = () => {
    let question_id = 0;
    if (this.props.quiz_attempt_index < this.props.quiz_list.length) {
      question_id = this.props.quiz_list[this.props.quiz_attempt_index].q_id;
    }

    let params = {
      q_id: question_id,
      save_q_id: '',
      save_a_id: '',
    };
    this.setState({ isLoadingFirstTime: true });
    this.props.hitGetQuestionApi(params).then(res => {
      debugLog(res);
      this.props.setQuizDetails(res);
      this.props.setGetQuestion(res);
      this.setState({ isQuizSheet: false });
      this.props.setQuestionsIndex(this.props.quiz_attempt_index + 1);
      this.startTimer();
    });
  };

  // call this method on SaveAndNext button
  saveAndNext = () => {
    let question_id = 0;
    if (this.props.quiz_attempt_index < this.props.quiz_list.length) {
      question_id = this.props.quiz_list[this.props.quiz_attempt_index].q_id;
    }

    let params = {
      q_id: question_id,
      save_q_id: this.props.get_question.q_id,
      save_a_id: this.props.save_a_id,
    };

    this.props.setIsLoadingSaveAndNext(true);
    this.setState({ loader: true });
    this.props.hitGetQuestionApi(params).then(res => {
      this.setState({ loader: false });
      this.props.setUpdateQuizList(this.props.quiz_attempt_index - 1, 1);

      this.props.setQuestionsIndex(this.props.quiz_attempt_index + 1);
      this.props.setQuizDetails(res);
      this.props.setGetQuestion(res);
      this.props.setIsLoadingSaveAndNext(false);
      this.props.setIsClickedOption(false);
      this.setSkipAttempt();
    });
  };

  // call this method onSkip button
  onSkip = () => {
    let question_id = 0;
    if (this.props.quiz_attempt_index < this.props.quiz_list.length) {
      question_id = this.props.quiz_list[this.props.quiz_attempt_index].q_id;
    }

    let params = {
      q_id: question_id,
      save_q_id: this.props.get_question.q_id,
      save_a_id: -1,
    };

    this.props.setIsLoadingSkip(true);
    this.setState({ loader: true });
    this.props.hitGetQuestionApi(params).then(res => {
      this.setState({ loader: false });
      this.props.setUpdateQuizList(this.props.quiz_attempt_index - 1, -1);
      this.props.setQuestionsIndex(this.props.quiz_attempt_index + 1);
      this.props.setIsLoadingSkip(false);
      this.props.setQuizDetails(res);
      this.props.setGetQuestion(res);
      this.props.setIsClickedOption(false);
      this.setSkipAttempt();
    });
  };

  onPrevious = () => {
    let question_id = 0;
    this.props.quiz_list.map((item, index) => {
      if (item.q_id == this.props.get_question.q_id) {
        question_id = this.props.quiz_list[index - 1].q_id;
      }
    });

    let params = {
      q_id: question_id,
      save_q_id: this.props.get_question.q_id,
      save_a_id: this.props.get_question.prev_a_id,
    };

    this.props.setIsLoadingPrevious(true);
    this.props.hitGetQuestionApi(params).then(res => {
      this.props.setIsLoadingPrevious(false);
      this.props.setIsPrevious(true);
      this.props.setGetQuestion(res);
      this.props.setQuizDetails(res);
      this.props.setQuestionsIndex(this.props.quiz_attempt_index - 1);
    });
  };

  onSaveAndSubmit = isTimeup => {
    let params = {
      save_q_id: this.props.get_question.q_id,
      save_a_id: this.props.isClickedOption ? this.props.save_a_id : -1,
    };

    this.setState({ isLoadingSaveAndSubmit: true });
    this.props.setIsLoadingSaveAndSubmit(true);

    this.props.hitSaveAnswerApi(params).then(res => {
      clearInterval(this.timer);
      this.props.setUpdateQuizList(
        this.props.quiz_attempt_index - 1,
        this.props.isClickedOption ? this.props.save_a_id : -1,
      );
      this.props.setIsClickedOption(false);
      this.props.setIsLoadingSaveAndSubmit(false);

      isTimeup ? this.setState({ isEndPop: true }) : this.props.setIsSubmit(true);
    });
  };

  onSubmitAndFinish = () => {
    this.props.setIsSubmit(false);
    this.props.setSubmitLoading(false);
    this.props.setProgress(0);
    // this.props.navigation.navigate('QuizFinalSubmitPopUp');
    this.props.navigation.navigate('QuizResultScreen');
  };

  onReviwAnswer = () => {
    this.props.setIsLoadingReview(true);
    this.setState({ isLoadingFirstTime: false });
    this.props
      .hitGetQuestionListApi(this.props.quiz_session)
      .then(res => {
        this.props.setQuestionsList(res);
        this.props.setIsLoadingReview(false);
        this.props.setIsSubmit(false);
        this.setState({ isQuizSheet: true });
      })
      .catch(error => {
        debugLog(error);
      });
  };

  onOptionPress = (index, data) => {
    this.props.setIsSaveAndNext(true);
    this.props.setSelectedAnswer(data.a_id);

    this.props.setUpdateQuizOptionList(
      index,
      this.props.get_question.prev_a_id,
    );
    this.props.setIsClickedOption(!this.props.isClickedOption);
  };

  _renderItem = dataItem => {
    if (dataItem.item.selected_option == true) {
      this.props.setIsClickedOption(true);
    }
    return (
      <TestOptionRow
        dataItem={dataItem}
        get_question={this.props.get_question}
        isSaveAndNext={this.props.isSaveAndNext}
        onUpdateOption={this.onOptionPress}
      />
    );
  };

  renderHeader = () => {
    return (
      <TestQuizRow
        get_question={this.props.get_question}
        quiz_attempt_index={this.props.quiz_attempt_index}
      />
    );
  };

  onContinue = index => {
    console.log(this.props.quiz_list.length, ';', index);

    let question_id = 0;
    if (index < this.props.quiz_list.length) {
      question_id = this.props.quiz_list[index].q_id;
    }

    var myHeaders = new Headers();
    myHeaders.append('Content-Type', 'application/json');

    var params = {
      q_id: question_id,
      save_q_id: '',
      save_a_id: '',
    };

    this.setState({ isLoadingFirstTime: true });
    this.props.hitGetQuestionApi(params).then(res => {
      this.props.setQuizDetails(res);
      this.props.setGetQuestion(res);
      this.setState({ isLoadingFirstTime: false, isQuizSheet: false });
      this.props.setQuestionsIndex(index + 1);
    });
  };

  render() {
    const { progress, loader } = this.state;
    return (
      <SafeAreaView style={myStyle.container}>
        <View style={[myStyle.container]}>
          {/* HEADER */}
          <View
            style={{
              borderBottomRightRadius: 20,
              borderBottomLeftRadius: 20,
              backgroundColor: 'white',
              elevation: 3,
              paddingVertical: 12,
              paddingBottom: 20,
              paddintTop: 12,
            }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <TouchableOpacity
                onPress={() => this.onReviwAnswer()}
                style={{ position: 'absolute', left: 0, padding: 15 }}>
                <Image
                  source={require('../../../assets/back.png')}
                  style={{ height: 17, width: 17, resizeMode: 'contain' }}
                />
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  Alert.alert(
                    "Confirm Quit",
                    "Are you sure you want to quit?",
                    [
                      {
                        text: "Cancel",
                        style: "cancel"
                      },
                      {
                        text: "OK",
                        onPress: () => {
                          // Perform quit action here (e.g., navigate back, reset state)
                          console.log("User confirmed quit");
                          this.props.navigation.navigate('StudentDetailsScreen');
                          // navigation.goBack(); // Uncomment if navigation is needed
                        }
                      }
                    ]
                  );
                }}
                style={{ position: 'absolute', left: 50, padding: 15 }}>
                <View style={{ flexDirection: 'row', backgroundColor: '#ed736f', padding: 4, borderRadius: 10 }}>
                  {/* <Image
                    source={require('../../../assets/quit.png')}
                    style={{ height: 17, width: 17, resizeMode: 'contain' }}
                  /> */}
                  <Text style={{ color: 'white', }}>Quit</Text>
                </View>
              </TouchableOpacity>

              <Text style={[myStyle.textBold, { fontSize: 14 }]}>
                {'English'}
              </Text>

              <TouchableOpacity
                onPress={() => {
                  Alert.alert(
                    "Confirm",
                    "Are you sure you want to Finish?",
                    [
                      {
                        text: "Cancel",
                        style: "cancel"
                      },
                      {
                        text: "OK",
                        onPress: () => {
                          let lastIndex = this.props.quiz_list.length - 1

                          console.log('last index-==>', lastIndex)
                          console.log('this.props.quiz_list.length', this.props.quiz_list.length)

                            ;
                          let question_id = 0;

                          if (lastIndex >= 0) {
                            question_id = this.props.quiz_list[lastIndex].q_id;

                            console.log('quesrion id =>', question_id)
                          }

                          let params = {
                            q_id: question_id,
                            save_q_id: this.props.get_question.q_id,
                            save_a_id: this.props.save_a_id,
                          };


                          this.props.setIsLoadingSaveAndNext(true);
                          this.setState({ loader: true });

                          this.props.hitGetQuestionApi(params).then(res => {
                            this.setState({ loader: false });
                            // this.props.setUpdateQuizList(lastIndex - 1, 1);

                            this.props.setQuestionsIndex(lastIndex);
                            this.props.setQuizDetails(res);
                            this.props.setGetQuestion(res);
                            this.props.setIsLoadingSaveAndNext(false);
                            this.props.setIsClickedOption(false);
                            this.setSkipAttempt();
                          });
                        }
                      }
                    ]
                  );
                }}
                style={{ position: 'absolute', right: 50, padding: 15 }}>
                <View style={{ flexDirection: 'row', backgroundColor: 'green', padding: 4, borderRadius: 10 }}>
                  {/* <Image
                    source={require('../../../assets/quit.png')}
                    style={{ height: 17, width: 17, resizeMode: 'contain' }}
                  /> */}
                  <Text style={{ color: 'white', }}>Finish</Text>
                </View>
              </TouchableOpacity>


            </View>
            <View
              style={{
                flexDirection: 'row',
                marginTop: 42,
                justifyContent: 'space-around',
              }}>
              <TouchableOpacity onPress={() => this.onReviwAnswer()}>
                <Text style={[myStyle.textBold, { fontSize: 14 }]}>
                  {'Attempt : ' +
                    this.props.attempt_quiz +
                    '/' +
                    this.props.quiz_list.length}{' '}
                </Text>
              </TouchableOpacity>
              <Text
                onPress={() => this.onReviwAnswer()}
                style={[myStyle.textBold, { fontSize: 14 }]}>
                {'Skip : ' + this.props.skiped_quiz}{' '}
              </Text>
            </View>
            <View style={{ marginHorizontal: 20 }}>
              <View style={styles.container}>
                <View
                  style={[
                    styles.inner,
                    {
                      backgroundColor: this.state.bgColor,
                      width: `${(progress / (10 * 60)) * 100}%`,

                    },
                  ]}
                />
                <Text style={styles.label}>
                  {this.state.time.m} {' : '} {this.state.time.s}
                  {' / '}
                  {this.props.total_time.m} {'min'}
                </Text>
                <TouchableOpacity
                  style={{
                    right: 10,
                    elevation: 15,
                    zIndex: 1,
                    position: 'absolute',
                  }}>
                  <Image
                    style={{
                      height: 22,
                      width: 22,
                      resizeMode: 'contain',
                      tintColor: Colors.whiteText,
                    }}
                    source={require('../../../assets/timer.png')}
                  />
                </TouchableOpacity>
              </View>
            </View>
          </View>
          {/* *******************************CLOSE********************************** */}

          <View style={{ flex: 1, marginHorizontal: 15, marginVertical: 10 }}>
            {/* <View style={styles.progressBar}>
              <View
                style={[styles.progress, {width: `${(progress / 60) * 100}%`}]}
              />
            </View> */}

            <FlatList
              contentContainerStyle={{ paddingBottom: 200 }}
              ListHeaderComponent={this.renderHeader}
              data={this.props.quiz_details}
              renderItem={this._renderItem}
              keyExtractor={(item, index) => 'key' + index}
              showsVerticalScrollIndicator={false}
            />

            <View
              style={{
                flexDirection: 'row',
                height: 40,
                flex: 1,
                marginVertical: 30,
                justifyContent: 'space-around',
                alignItems: 'center',
              }}>
              {this.props.quiz_attempt_index > 1 ? (
                <CustomeButtton
                  isLoading={this.props.isLoadingPrevious}
                  onPress={() => {
                    this.onPrevious();
                  }}
                  title="Previous"
                  style={{
                    backgroundColor: Colors.blue,
                    width: '25%',
                    alignSelf: 'center',
                    elevation: 0,
                  }}
                  titleStyle={[
                    myStyle.textNormal,
                    { fontSize: 14, color: 'white' },
                  ]}
                />
              ) : null}

              {this.props.quiz_attempt_index < this.props.quiz_list.length ? (
                <CustomeButtton
                  disabled={this.props.isClickedOption ? false : true}
                  isLoading={this.props.isLoadingSaveAndNext}
                  onPress={() => {
                    this.props.isClickedOption ? this.saveAndNext() : null;
                  }}
                  title={'Save & Next'}
                  style={{
                    backgroundColor: this.props.isClickedOption
                      ? Colors.blue
                      : Colors.lightGray,
                    elevation: 0,
                    width: '30%',
                    marginVertical: 20,
                    alignSelf: 'center',
                  }}
                  titleStyle={[
                    myStyle.textBold,
                    {
                      color: this.props.isClickedOption
                        ? 'white'
                        : Colors.textColor,
                      fontSize: 14,
                    },
                  ]}
                />
              ) : null}

              {this.props.quiz_attempt_index <=
                this.props.quiz_list.length - 1 ? (
                <CustomeButtton
                  isLoading={this.props.isLoadingSkip}
                  onPress={() => {
                    this.onSkip();
                  }}
                  title="Skip"
                  style={{
                    backgroundColor: Colors.blue,
                    width: '20%',
                    alignSelf: 'center',
                    elevation: 0,
                  }}
                  titleStyle={[
                    myStyle.textNormal,
                    { fontSize: 14, color: 'white' },
                  ]}
                />
              ) : null}

              {this.props.quiz_attempt_index + 1 ==
                this.props.quiz_list.length + 1 ? (
                <CustomeButtton
                  // disabled={this.props.isClickedOption}
                  isLoading={this.props.isLoadingSaveAndSubmit}
                  onPress={() => {
                    // this.props.isClickedOption
                    //   ? this.onSaveAndSubmit(false)
                    //   : '';
                    this.onSaveAndSubmit(false)
                  }}
                  title={'Save & Submits'}
                  style={{
                    backgroundColor: this.props.isClickedOption
                      ? Colors.blue
                      : Colors.lightGray,
                    elevation: 0,
                    marginVertical: 20,
                    width: '40%',
                    alignSelf: 'center',
                  }}
                  titleStyle={[
                    myStyle.textBold,
                    { color: 'white', fontSize: 14 },
                  ]}
                />
              ) : null}
            </View>
          </View>

          {this.props.isSubmit ? (
            <QuizSubmitPopUp
              isLoading={this.props.isLoadingReview}
              isSubmitLoading={this.props.submitLoading}
              onPress={() => {
                this.props.setIsSubmit(false);
              }}
              onReviwAnswer={() => {
                this.onReviwAnswer();
              }}
              onSubmitExam={() => {
                this.onSubmitAndFinish();
              }}
            />
          ) : null}

          {this.state.isQuizSheet ? (
            <View
              style={{
                position: 'absolute',
                width: width,
                height: height,
                elevation: 15,
                zIndex: 2,
              }}>
              <QuizSheetScreen1
                onPressBack={() => {
                  this.setState({ isQuizSheet: false });
                }}
                onContinue={this.onContinue}
                index={this.props.quiz_attempt_index}
                isLoading={this.state.isLoadingFirstTime}
              />
            </View>
          ) : null}
        </View>

        {this.state.isEndPop ? (
          <QuizTimeOutPopup1
            isLoading={this.props.isLoadingReview}
            isSubmitLoading={this.props.submitLoading}
            onOk={() => {
              this.setState({ isEndPop: false });
              this.props.setProgress(0);
              this.onSaveAndSubmit(false);
              // this.props.navigation.goBack('');
            }}
            onSubmitExam={() => {
              this.onSubmitAndFinish();
            }}
          />
        ) : null}
        {loader && <Loader />}
      </SafeAreaView>
    );
  }
}

const { width, height } = Dimensions.get('window');
const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    marginTop: 10,
    alignSelf: 'center',
    backgroundColor: Colors.blue,
    height: 30,
    width: '100%',
    borderRadius: 30,
    overflow: 'hidden',
  },
  inner: {
    height: '100%',
    backgroundColor: '#4caf50',
  },
  label: {
    fontSize: 16,
    color: Colors.whiteText,
    position: 'absolute',
    zIndex: 1,
    elevation: 15,
    marginLeft: 10,
  },
});

const mapStateToProps = state => {
  const common = state.indexReducer;
  const akshita = state.indexReducerAkshita;
  const quiz = state.indexReducerQuiz;
  const jaswant = state.indexReducerJaswant;

  return {
    quiz_session: jaswant.quiz_session,
    quiz_list: jaswant.quiz_list,
    quiz_attempt_index: jaswant.quiz_attempt_index,

    quiz_details: jaswant.quiz_details,
    get_question: jaswant.get_question,

    skiped_quiz: jaswant.skiped_quiz,
    attempt_quiz: jaswant.attempt_quiz,

    save_a_id: jaswant.save_a_id,
    save_q_id: jaswant.save_q_id,

    isClickedOption: jaswant.isClickedOption,
    // by akshita
    isSubmit: jaswant.isSubmit,
    isLoadingReview: jaswant.isLoadingReview,
    isLoadingPrevious: jaswant.isLoadingPrevious,
    isLoadingSaveAndNext: jaswant.isLoadingSaveAndNext,
    isLoadingSkip: jaswant.isLoadingSkip,
    isLoadingSaveAndSubmit: jaswant.isLoadingSaveAndSubmit,
    submitLoading: jaswant.submitLoading,
    isPrevious: jaswant.isPrevious,
    isSaveAndNext: jaswant.isSaveAndNext,
    progress: jaswant.progress,
    time: jaswant.time,
    total_time: jaswant.total_time,
    total_seconds: jaswant.total_seconds,
  };
};

const mapDispatchToProps = dispatch => {
  return bindActionCreators(
    {
      setQuizSession: details => setQuizSession(details),
      setQuestionsList: list => setQuestionsList(list),
      setQuizDetails: details => setQuizDetails(details),
      setQuestionsIndex: index => setQuestionsIndex(index),
      setAttemptQuiz: attempt => setAttemptQuiz(attempt),
      setSkipedQuiz: skiped => setSkipedQuiz(skiped),
      setUpdateQuizOptionList: (index, previos_id) =>
        setUpdateQuizOptionList(index, previos_id),
      setGetQuestion: details => setGetQuestion(details),
      setSelectedAnswer: save_a_id => setSelectedAnswer(save_a_id),
      setIsClickedOption: isTrue => setIsClickedOption(isTrue),
      // by akshita
      hitGetQuestionApi: params => hitGetQuestionApi(params),
      setIsSubmit: details => setIsSubmit(details),
      setIsLoadingReview: list => setIsLoadingReview(list),
      setIsLoadingPrevious: details => setIsLoadingPrevious(details),
      setIsLoadingSaveAndNext: index => setIsLoadingSaveAndNext(index),
      setIsLoadingSkip: attempt => setIsLoadingSkip(attempt),
      setIsLoadingSaveAndSubmit: skiped => setIsLoadingSaveAndSubmit(skiped),
      setSubmitLoading: index => setSubmitLoading(index),
      setIsPrevious: details => setIsPrevious(details),
      setIsSaveAndNext: isTrue => setIsSaveAndNext(isTrue),

      setProgressInterval: interval => setProgressInterval(interval),
      setProgress: progress => setProgress(progress),
      setTotalTime: t => setTotalTime(t),
      setTime: t => setTime(t),
      setTotalSeconds: seconds => setTotalSeconds(seconds),

      setSelectedQusId: save_q_id => setSelectedQusId(save_q_id),
      setUpdateQuizList: (index, skip_attempt) =>
        setUpdateQuizList(index, skip_attempt),
      hitSaveAnswerApi: param => hitSaveAnswerApi(param),
      hitGetQuestionListApi: param => hitGetQuestionListApi(param),
    },
    dispatch,
  );
};
export default connect(mapStateToProps, mapDispatchToProps)(QuizTestScreen);
