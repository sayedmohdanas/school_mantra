import React, { Component } from "react";
import {
  FlatList,
  SafeAreaView,
  View,
  Text,
  Image,
  TouchableHighlight,
} from "react-native";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import Colors from "../common/Colors";
import { myStyle } from "../common/myStyle";
import Header from "../components/Header";
import ELearningSyllabusList_Row from "../row_component/ELearningSyllabusList_Row";
import BottomSheet, { BottomSheetFlatList } from "@gorhom/bottom-sheet";
import SelectDropdown from "react-native-select-dropdown";
import MyDateTimePicker from "../components/DateModal";
import { CustomeButtton } from "../components/CustomeButtton";
import { debugLog } from "../common/Constants";
import { setQuizSession } from "../redux_store/actions/indexActionsJaswant";
import { timeSince } from "../common/CommonFunction";
// import {setQuizSession} from '.././redux_store/actions/indexActionsQuiz';
class SubjectList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isPopUp: false,
      isComingSoon: false,
      filtermodal: false,
      subject_list: [],
      subject_id: "",
      start_date: new Date().setDate(new Date().getDate() - 100),
      end_date: new Date().setDate(new Date().getDate() + 7),
      quizlist: [],
      filter_subject: "",
    };
  }

  snapPoints = ["38%"];

  getsubjectlist() {
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    var raw = JSON.stringify({
      school: {
        class_id: 1,
      },
    });
    var requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow",
    };
    fetch(
      "https://demoapps.in/school/index.php/User_controller/get_subject_list",
      requestOptions
    )
      .then((response) => response.json())
      .then((result) => this.setState({ subject_list: result.school.subject }))
      .catch((error) => console.log("error", error));
  }
  async getquizresult() {
    let headersList = {
      Accept: "*/*",
      "User-Agent": "Thunder Client (https://www.thunderclient.com)",
      "Content-Type": "application/json",
    };

    let bodyContent = JSON.stringify({
      school: {
        stu_id: 4,
      },
    });
    let response = await fetch(
      "https://demoapps.in/school/index.php/User_controller/get_given_quiz",
      {
        method: "POST",
        body: bodyContent,
        headers: headersList,
      }
    );

    let data = await response.json();
    this.setState({ quizlist: data.school.quiz });
  }
  componentDidMount() {
    this.getsubjectlist();
    this.getquizresult();
  }

  handleSheetChange = (index) => {
    console.log("handleSheetChange", index);
  };
  setIsPopUp = () => {
    this.setState({ isPopUp: !this.state.isPopUp });
  };

  setIsComingSoon = () => {
    this.setState({
      isComingSoon: !this.state.isComingSoon,
      isPopUp: !this.state.isPopUp,
    });
  };

  onPressBack = () => {
    this.props.navigation.goBack();
  };
  _renderItem = (dataItem) => {
    return (
      <>
        <TouchableHighlight
          underlayColor={"none"}
          onPress={() => {
            this.props.setQuizSession(dataItem.item.session_id);
            this.props.navigation.navigate("QuizResultScreen");
          }}
          style={[
            myStyle.myshadow,
            {
              height: 60,
              borderRadius: 17,
              backgroundColor: Colors.whiteText,
              elevation: 4,
              paddingHorizontal: 14,
              marginVertical: 8,
              marginHorizontal: 5,
            },
          ]}
        >
          <View style={{ flexDirection: "row", flex: 1 }}>
            <View
              style={{
                flex: 1,
                justifyContent: "center",
              }}
            >
              <Text style={[myStyle.textBold, { fontSize: 14 }]}>
                {dataItem.item.subject_name}
              </Text>
              <Text
                style={[myStyle.textMedium, { fontSize: 12, marginTop: 3 }]}
              >
                {dataItem.item.chapter_name}
              </Text>
            </View>
            <View style={{ justifyContent: "center" }}>
              <Text style={[myStyle.textBold, { fontSize: 13 }]}>
                {"Result"} {dataItem.item.result}
              </Text>
              <Text
                style={[
                  myStyle.textMedium,
                  { fontSize: 11, textAlign: "right", marginTop: 3 },
                ]}
              >
                {timeSince(new Date(dataItem.item.date_time))}
                {" ago"}
              </Text>
            </View>
          </View>
        </TouchableHighlight>
      </>
    );
  };

  onPressQuiz = (dataRow) => {
    // this.props.setELearningQuizDesc(dataRow)
    this.props.navigation.navigate("AboutQuizScreen");
  };

  onPressWatchVideo = () => {
    // this.props.setELearningQuizDesc(dataRow)
    this.props.navigation.navigate("VideoListScreen");
  };
  filter_data(arr, start, end, sub) {
    if (sub == "") {
      return arr.filter((obj) => {
        const date = new Date(obj.date_time);
        return date >= new Date(start) && date <= new Date(end);
      });
    } else {
      return arr.filter((obj) => {
        const date = new Date(obj.date_time);
        return (
          date >= new Date(start) &&
          date <= new Date(end) &&
          obj.subject_name == sub
        );
      });
    }
  }
  render() {
    const {
      filtermodal,
      subject_list,
      quizlist,
      start_date,
      end_date,
      subject_id,
    } = this.state;
    return (
      <SafeAreaView style={myStyle.container}>
        <View style={myStyle.container}>
          <Header
            onPressBack={this.onPressBack}
            title={"Quiz Report"}
            style={{
              height: 70,
              backgroundColor: Colors.whiteText,
              borderBottomRightRadius: 20,
              borderBottomLeftRadius: 20,
            }}
            filter={require("../../assets/filters.png")}
            onPressFilter={() => {
              this.setState({ filtermodal: true });
            }}
          />
          <View style={{ flex: 1, marginTop: 16, marginHorizontal: 16 }}>
            <FlatList
              contentContainerStyle={{ paddingBottom: 0 }}
              data={this.filter_data(
                quizlist,
                start_date,
                end_date,
                subject_id
              )}
              showsVerticalScrollIndicator={false}
              renderItem={this._renderItem}
              keyExtractor={(item, index) => "key" + index}
            />
          </View>

          {filtermodal && (
            <BottomSheet
              snapPoints={this.snapPoints}
              onChange={this.handleSheetChange}
              style={[
                myStyle.myshadow,
                {
                  backgroundColor: Colors.whiteText,
                  elevation: 5,
                  borderTopLeftRadius: 20,
                  borderTopRightRadius: 20,
                },
              ]}
            >
              <View style={{ flex: 1, marginHorizontal: 16 }}>
                <View>
                  <Text
                    style={[
                      myStyle.textBold,
                      { fontSize: 13, paddingVertical: 6 },
                    ]}
                  >
                    {"Select Subject"}
                  </Text>
                  <SelectDropdown
                    rowTextStyle={{
                      color: Colors.textColor,
                      textAlign: "left",
                      fontSize: 14,
                    }}
                    buttonTextAfterSelection={(item, index) => {
                      return item.subject_name;
                    }}
                    rowTextForSelection={(item, index) => {
                      return item.subject_name;
                    }}
                    data={subject_list}
                    renderDropdownIcon={() => {
                      return (
                        <>
                          <Image
                            source={require("../../assets/drop_off.png")}
                            resizeMode={"contain"}
                            style={{ height: 16, width: 16 }}
                          />
                        </>
                      );
                    }}
                    searchPlaceHolder={"Search Here..."}
                    dropdownStyle={{
                      borderRadius: 10,
                      // height: 50,
                      backgroundColor: Colors.whiteText,
                      textAlign: "left",
                      fontSize: 8,
                    }}
                    selectedRowStyle={{
                      backgroundColor: "rgba(0, 0, 0, 0.04)",
                    }}
                    selectedRowTextStyle={{
                      color: Colors.blue,
                      fontSize: 11,
                    }}
                    buttonTextStyle={{
                      fontSize: 13,
                      // fontFamily: Font.Helvetica_medium,
                      color: Colors.textColor,
                      textAlign: "left",
                    }}
                    buttonStyle={{
                      borderRadius: 10,
                      height: 50,
                      backgroundColor: Colors.whiteText,
                      borderWidth: 1,
                      width: "100%",
                      borderColor: Colors.grayColor,
                    }}
                    onSelect={(e) => {
                      this.setState({ subject_id: e.subject_name });
                    }}
                  />
                </View>
                <View style={{ flex: 1, flexDirection: "row" }}>
                  <View style={{ flex: 1, marginHorizontal: 5 }}>
                    <MyDateTimePicker
                      title={"From"}
                      get_date={(e) => {
                        this.setState({ start_date: e });
                      }}
                      date_time={this.state.start_date}
                    />
                  </View>
                  <View style={{ flex: 1, marginHorizontal: 5 }}>
                    <MyDateTimePicker
                      title={"To"}
                      get_date={(e) => {
                        this.setState({ end_date: e });
                      }}
                      date_time={this.state.end_date}
                    />
                  </View>
                </View>
                <View style={{ flex: 1, flexDirection: "row" }}>
                  <View style={{ flex: 1, marginHorizontal: 5 }}>
                    <CustomeButtton
                      onPress={() =>
                        this.setState({
                          quizlist: quizlist.filter((e) => {
                            return e.subject_name == this.state.subject_id;
                          }),
                        })
                      }
                      title="Filter"
                      style={{ marginTop: 15 }}
                    />
                  </View>
                  <View style={{ flex: 1, marginHorizontal: 5 }}>
                    <CustomeButtton
                      title="Close"
                      onPress={() => this.setState({ filtermodal: false })}
                      style={{
                        backgroundColor: Colors.grayColor,
                        marginTop: 15,
                      }}
                    />
                  </View>
                </View>
              </View>
            </BottomSheet>
          )}
        </View>
      </SafeAreaView>
    );
  }
}

const mapStateToProps = (state) => {
  const jaswant = state.indexReducerJaswant;
  return {
    eLearningSyllabusList: jaswant.eLearningSyllabusList,
    quiz_session: jaswant.quiz_session,
  };
};

const mapDispatchToProps = (dispatch) => {
  return bindActionCreators(
    {
      // setELearningQuizDesc: (list) => setELearningQuizDesc(list)
      setQuizSession: (list) => setQuizSession(list),
    },
    dispatch
  );
};

export default connect(mapStateToProps, mapDispatchToProps)(SubjectList);
