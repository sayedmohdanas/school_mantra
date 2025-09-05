import React, {Component} from 'react';
import {
  View,
  Image,
  Text,
  SafeAreaView,
  TouchableOpacity,
  FlatList,
  Dimensions,
  ScrollView,
} from 'react-native';
import {connect, useSelector} from 'react-redux';
import {bindActionCreators} from 'redux';
import Colors from '../../common/Colors';
import Constants, {API_QUIZ_URL, debugLog} from '../../common/Constants';
import {myStyle} from '../../common/myStyle';
import {setQuizResultList} from '../../redux_store/actions/indexActionAkshita';
import {hitgetresultApi} from '../../redux_store/actions/indexActionApi';
import AnswerRow from '../row/AnswerRow';
import AnswerQuizRow from './ResultQuizRow';
class QuizResultScreen extends Component {
  constructor(props) {
    super(props);
    this.get_question = this.get_question.bind(this);
    this.state = {
      isPopUp: false,
      skipped: [],
      attempt: [],
      nonattempt: [],
      flatList_data: [],
      selected_question: [],
      allquestion: [],
      selected_ques_index: 0,
    };
    
  }

 

  setIsPopUp = () => {
    this.setState({isPopUp: !this.state.isPopUp});
  };
  onPressBack = () => {
    this.props.navigation.navigate('StudentDetailsScreen');
  };
  // onPressResultRow = () => {
  //     this.props.navigation.navigate('QuizResultScreen')
  // }
  _renderItem = ({attempt, skipped, nonattempt}) => {
    const mappedData = Object.entries(attempt).map(([q_id, answers]) => {
      const [answer] = answers;
      const {a_id, is_correct} = answer;

      return {
        q_id,
        a_id,
        is_correct,
      };
    });

    const countByIsCorrect = mappedData.reduce(
      (acc, {q_id, is_correct}) => {
        if (is_correct) {
          acc.trueCount[q_id] = (acc.trueCount[q_id] || 0) + 1;
        } else {
          acc.falseCount[q_id] = (acc.falseCount[q_id] || 0) + 1;
        }
        return acc;
      },
      {trueCount: {}, falseCount: {}},
    );

    return (
      <View style={{}}>
        <View
          style={[
            myStyle.myshadow,
            {
              backgroundColor: 'white',
              elevation: 3,
              // paddingVertical: 10,
              borderRadius: 20,
              // paddingHorizontal: 7,
              marginHorizontal: 14,
              marginVertical: 16,
            },
          ]}>
          <View
            style={{
              width: '95%',
              marginVertical: 14,
              //   borderWidth: 1,
              //   borderColor: Colors.lightGray,
              alignSelf: 'center',
            }}
          />
          <View
            style={{
              flexDirection: 'row',
              marginHorizontal: 16,
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
            <Text style={[myStyle.textNormal, {fontSize: 14}]}>
              {`Score: `}
              <Text style={[myStyle.textBold, {fontSize: 14}]}>
                {parseFloat(
                  (Object.entries(countByIsCorrect.trueCount).length / 6) * 100,
                ).toFixed(2)}
                {'%'}
              </Text>
            </Text>
            <Text style={[myStyle.textNormal, {fontSize: 14}]}>
              {`Attempt:`}{' '}
              <Text style={[myStyle.textBold, {fontSize: 14}]}>
                {Object.entries(attempt).length + '/' + 6}
              </Text>
            </Text>
          </View>

          <View
            style={{
              flexDirection: 'row',
              marginTop: 20,
              justifyContent: 'space-around',
              alignItems: 'center',
              marginBottom: 10,
              marginHorizontal: 2,
            }}>
            <TouchableOpacity
              onPress={() => {
                if (Object.entries(skipped).length > 0) {
                  this.setState({flatList_data: Object.entries(skipped)});
                  this.setState({
                    selected_ques_index: Object.entries(skipped)[0][0],
                  });
                  this.setState({
                    selected_question: this.state.allquestion.filter(e => {
                      return e.q_id == Object.entries(skipped)[0][0];
                    }),
                  });
                } else {
                  this.setState({flatList_data: []});
                  this.setState({
                    selected_ques_index: [],
                  });
                  this.setState({
                    selected_question: [],
                  });
                }
              }}
              style={{
                flex: 1,
                height: Dimensions.get('window').width / 4.8,
                borderRadius: 20,
                margin: 4,
                borderWidth: 1,
                borderColor: Colors.orangeColor,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: Colors.lightorange,
              }}>
              <Text style={[myStyle.textBold, {fontSize: 16}]}>
                {Object.entries(skipped).length}{' '}
              </Text>
              <Text style={[myStyle.textNormal, {fontSize: 13}]}>
                {'Skip'}{' '}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                if (Object.entries(this.test(attempt).falseCount).length > 0) {
                  this.setState({
                    flatList_data: Object.entries(
                      this.test(attempt).falseCount,
                    ),
                  });
                  this.setState({
                    selected_ques_index: Object.entries(
                      this.test(attempt).falseCount,
                    )[0][0],
                  });
                  this.setState({
                    selected_question: this.state.allquestion.filter(e => {
                      return (
                        e.q_id ==
                        Object.entries(this.test(attempt).falseCount)[0][0]
                      );
                    }),
                  });
                } else {
                  this.setState({flatList_data: []});
                  this.setState({
                    selected_ques_index: [],
                  });
                  this.setState({
                    selected_question: [],
                  });
                }
              }}
              style={{
                flex: 1,
                height: Dimensions.get('window').width / 4.8,
                borderRadius: 20,
                margin: 4,
                borderWidth: 1,
                borderColor: Colors.red,
                backgroundColor: Colors.lightRed,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <Text style={[myStyle.textBold, {fontSize: 16}]}>
                {Object.entries(countByIsCorrect.falseCount).length}{' '}
              </Text>
              <Text style={[myStyle.textNormal, {fontSize: 13}]}>
                {'Wrong'}{' '}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                if (Object.entries(this.test(attempt).trueCount).length > 0) {
                  this.setState({
                    flatList_data: Object.entries(this.test(attempt).trueCount),
                  });
                  this.setState({
                    selected_ques_index: Object.entries(
                      this.test(attempt).trueCount,
                    )[0][0],
                  });
                  this.setState({
                    selected_question: this.state.allquestion.filter(e => {
                      return (
                        e.q_id ==
                        Object.entries(this.test(attempt).trueCount)[0][0]
                      );
                    }),
                  });
                } else {
                  this.setState({flatList_data: []});
                  this.setState({
                    selected_ques_index: [],
                  });
                  this.setState({
                    selected_question: [],
                  });
                }
              }}
              style={{
                flex: 1,
                height: Dimensions.get('window').width / 4.8,
                borderRadius: 20,
                margin: 4,
                borderWidth: 1,
                borderColor: Colors.greenColor,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: Colors.lightGreen,
              }}>
              <Text style={[myStyle.textBold, {fontSize: 16}]}>
                {Object.entries(countByIsCorrect.trueCount).length}{' '}
              </Text>
              <Text
                style={[
                  myStyle.textNormal,
                  {fontSize: 14, textAlign: 'center'},
                ]}>
                {'Correct'}{' '}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                if (Object.entries(nonattempt).length > 0) {
                  this.setState({
                    flatList_data: Object.entries(nonattempt),
                  });
                  this.setState({
                    selected_ques_index: Object.entries(nonattempt)[0][0],
                  });
                  this.setState({
                    selected_question: this.state.allquestion.filter(e => {
                      return e.q_id == Object.entries(nonattempt)[0][0];
                    }),
                  });
                } else {
                  this.setState({flatList_data: []});
                  this.setState({
                    selected_ques_index: [],
                  });
                  this.setState({
                    selected_question: [],
                  });
                }
              }}
              style={{
                flex: 1,
                height: Dimensions.get('window').width / 4.8,
                borderRadius: 20,
                margin: 4,
                borderWidth: 1,
                borderColor: Colors.grayColor,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#E9E9E9',
              }}>
              <Text style={[myStyle.textBold, {fontSize: 16}]}>
                {Object.entries(nonattempt).length}
              </Text>
              <Text style={[myStyle.textNormal, {fontSize: 13}]}>
                {'Surrender'}
              </Text>
            </TouchableOpacity>
          </View>
          {/* <View
            style={{
              backgroundColor: Colors.blue,
              // marginHorizontal: 12,
              paddingLeft: 20,
              paddingVertical: 20,
              paddingTop: 20,
              borderBottomLeftRadius: 20,
              borderBottomRightRadius: 20,
              elevation: 10,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <View>
                <Text
                  style={[
                    myStyle.textNormal,
                    { fontSize: 12, color: "#7983DF" },
                  ]}
                >
                  {"Remark"}{" "}
                </Text>
                <Text
                  style={[
                    myStyle.textNormal,
                    { fontSize: 18, color: Colors.whiteText },
                  ]}
                >
                  {"Keep It Up"}{" "}
                </Text>
              </View>
              <Image
                style={{ height: 40, width: 40, marginRight: 10 }}
                source={require("../../../assets/spark.png")}
              />
            </View>
          </View> */}
        </View>
      </View>
    );
  };

  async get_result() {
    let headersList = {
      Accept: '*/*',
      'User-Agent': 'Thunder Client (https://www.thunderclient.com)',
      'Content-Type': 'application/json',
    };

    let bodyContent = JSON.stringify({
      session_id: this.props.quiz_session,
    });
    let response = await fetch(API_QUIZ_URL + 'get-user-result', {
      method: 'POST',
      body: bodyContent,
      headers: headersList,
    });

    let data = await response.json();
    const skippedQuestionsByQId = {};
    const markedAnswersByQId = {};
    const nonAttemptedQuestionsByQId = {};

    for (const question of data) {
      const {q_id, selected_ans, is_correct} = question;

      if (selected_ans === -1) {
        if (skippedQuestionsByQId.hasOwnProperty(q_id)) {
          skippedQuestionsByQId[q_id]++;
        } else {
          skippedQuestionsByQId[q_id] = 1;
        }
      } else if (selected_ans !== 0) {
        if (is_correct === 1) {
          const isAnswerCorrect = question.a_id === selected_ans;

          if (markedAnswersByQId.hasOwnProperty(q_id)) {
            markedAnswersByQId[q_id].push({
              a_id: selected_ans,
              is_correct: isAnswerCorrect,
            });
          } else {
            markedAnswersByQId[q_id] = [
              {a_id: selected_ans, is_correct: isAnswerCorrect},
            ];
          }
        } else {
          if (!markedAnswersByQId.hasOwnProperty(q_id)) {
            markedAnswersByQId[q_id] = [];
          }
        }
      } else {
        if (nonAttemptedQuestionsByQId.hasOwnProperty(q_id)) {
          nonAttemptedQuestionsByQId[q_id]++;
        } else {
          nonAttemptedQuestionsByQId[q_id] = 1;
        }
      }
    }
    this.setState({
      skipped: skippedQuestionsByQId,
      nonattempt: nonAttemptedQuestionsByQId,
      attempt: markedAnswersByQId,
      allquestion: data,
    });
  }
  componentDidMount() {
    this.get_result();
  }
  getcorr_wrong(attempt) {
    return Object.entries(attempt).map(([q_id, answers]) => {
      const [answer] = answers;
      const {a_id, is_correct} = answer;

      return {
        q_id,
        a_id,
        is_correct,
      };
    });
  }
  test(attempt) {
    const countByIsCorrect = this.getcorr_wrong(attempt).reduce(
      (acc, {q_id, is_correct}) => {
        if (is_correct) {
          acc.trueCount[q_id] = (acc.trueCount[q_id] || 0) + 1;
        } else {
          acc.falseCount[q_id] = (acc.falseCount[q_id] || 0) + 1;
        }
        return acc;
      },
      {trueCount: {}, falseCount: {}},
    );
    return countByIsCorrect;
  }
  get_question = async qid => {
    let headersList = {
      Accept: '*/*',
      'User-Agent': 'Thunder Client (https://www.thunderclient.com)',
      'Content-Type': 'application/json',
    };

    let bodyContent = JSON.stringify({
      q_id: qid,
      save_q_id: '',
      save_a_id: '',
    });

    let response = await fetch(API_QUIZ_URL + 'get_question', {
      method: 'POST',
      body: bodyContent,
      headers: headersList,
    });

    this.setState({selected_question: await response.json()});
  };

  render_questionindex = ({item}) => {
    return (
      <>
        <TouchableOpacity
          onPress={() => {
            this.setState({selected_ques_index: item[0]});
            // this.get_question(item[0]);
            this.setState({
              selected_question: this.state.allquestion.filter(e => {
                return e.q_id == item[0];
              }),
            });
          }}
          style={{
            backgroundColor: '#E9EDF8',
            width: Dimensions.get('window').width / 6.8,
            height: Dimensions.get('window').width / 6.8,
            margin: 4,
            paddingVertical: 15,
            borderRadius: 11,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Text style={[myStyle.textBold, {fontSize: 14, textAlign: 'center'}]}>
            {item[0]}
          </Text>
        </TouchableOpacity>
      </>
    );
  };
  _renderOption = dataItem => {
    return (
      <>
        <AnswerRow
          dataItem={dataItem}
          question_index={this.state.selected_ques_index}
          filter_answer={this.state.selected_question}
        />
      </>
    );
  };
  renderHeader = () => {
    return <AnswerQuizRow get_question={this.state.selected_question} />;
  };

  render() {
    const {attempt, skipped, nonattempt, flatList_data, selected_question} =
      this.state;
    return (
      <SafeAreaView style={myStyle.container}>
        <ScrollView>
          <View style={myStyle.container}>
            {/* **************************************header*********************************************** */}
            <View
              style={[
                myStyle.myshadow,
                {
                  borderBottomRightRadius: 20,
                  borderBottomLeftRadius: 20,
                  backgroundColor: 'white',
                  elevation: 3,
                  paddingVertical: 12,
                  paddingBottom: 20,
                },
              ]}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}>
                <TouchableOpacity onPress={() => this.onPressBack()}>
                  <Image
                    style={{
                      height: 17,
                      width: 17,
                      marginLeft: 20,
                      resizeMode: 'contain',
                    }}
                    source={require('../../../assets/back.png')}
                  />
                </TouchableOpacity>
                <Text style={[myStyle.textBold, {fontSize: 14}]}>
                  {/* {this.props.eLearningSyllabusList.subject_name + ' Quiz'}{' '} */}
                </Text>
                {/* <TouchableOpacity
                  onPress={() =>
                    this.props.navigation.navigate('QuizSolutionListScreen')
                  }>
                  <Image
                    style={{height: 17, width: 17, marginRight: 10}}
                    source={require('../../../assets/right_mark.png')}
                  />
                </TouchableOpacity> */}
              </View>
              <Text
                style={[
                  myStyle.textBold,
                  {fontSize: 14, textAlign: 'center', marginTop: 10},
                ]}>
                {'Quiz - ' + new Date().getFullYear()}{' '}
              </Text>
            </View>

            {this._renderItem({attempt, skipped, nonattempt})}
            <View style={{marginHorizontal: 20}}>
              <FlatList
                data={flatList_data}
                showsHorizontalScrollIndicator={true}
                renderItem={this.render_questionindex}
                horizontal
              />
            </View>
          </View>
          <View style={{marginHorizontal: 20}}>
            <FlatList
              ListHeaderComponent={this.renderHeader}
              data={selected_question}
              renderItem={this._renderOption}
            />
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }
}

const mapStateToProps = state => {
  const akshita = state.indexReducerAkshita;
  const jaswant = state.indexReducerJaswant;
  return {
    quiz_session: jaswant.quiz_session,
    eLearningSyllabusList: akshita.eLearningSyllabusList,
  };
};
const mapDispatchToProps = dispatch => {
  return bindActionCreators(
    {
      setQuizResultList: list => setQuizResultList(list),
      hitgetresultApi: param => hitgetresultApi(param),
    },
    dispatch,
  );
};
export default connect(mapStateToProps, mapDispatchToProps)(QuizResultScreen);
