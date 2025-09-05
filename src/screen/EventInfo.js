import React, { Component } from "react";
import {
  View,
  Image,
  Text,
  ImageBackground,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Alert,
} from "react-native";
import { connect } from "react-redux";
import Constants, {
  convertToAMPM,
  debugLog,
  monthNamesShort,
} from "../common/Constants";
import { bindActionCreators } from "redux";
import Colors from "../common/Colors";
import { myStyle } from "../common/myStyle";
import { setUpcomingEventList } from "../redux_store/actions/indexActionAkshita";
import Toast from "react-native-toast-message";

class EventInfo extends Component {
  constructor(props) {
    super(props);
    this.state = {
      height: 0,
      apsoluteHeight: 0,
      width: 0,
      is_going: false,
      mayBe: false,
      notGoing: false,
      whos_going_list: this.props.eventDetails[0]?.event_participants.map(
        (e) => {
          return {
            uri: e.promotion_table?.student.profile_pic
              ? Constants.STUDENT_IMAGE_URL +
              "Schools/" +
              this.props.students_details.db_name.split(".")[0] +
              "/Students/" +
              e.promotion_table?.student.profile_pic
              : Constants.STUDENT_IMAGE_URL + "Schools/default_student.png",

            reg_no: e.promotion_table?.id,
          };
        }
      ),
    };
  }
  // for going btn
  onPressGoing = async () => {
    if (!this.state.is_going) {
      let bodyContent = JSON.stringify({
        session_data: {
          db_name: this.props.students_details.db_name.split(".")[0],
          session: this.props.students_details.session_resp[0]?.session_year,
        },
        event_id: this.props.eventDetails[0].id,
        p_id: this.props.students_details.student_details[0].promotion_table
          ?.id,
      });
      let headersList = {
        Accept: "*/*",
        "User-Agent": "Thunder Client (https://www.thunderclient.com)",
        "Content-Type": "application/json",
      };
      let response = await fetch(
        Constants.API_NODE_URL + "add-event-participants",
        {
          method: "POST",
          body: bodyContent,
          headers: headersList,
        }
      );
      let res = await response.json();
      if (res.status == 1) {
        Toast.show({
          type: "success", // Can be 'success', 'error', 'info'
          text1: "Alert!",
          text2: res.message,
        });
        this.setState({
          // is_going: !this.state.is_going,
          is_going: true,
          mayBe: false,
          notGoing: false,
        });
      }
    }
  };

  //for mayBe btn
  onPressMayBe = () => {
    this.setState({
      is_going: false,
      mayBe: true,
      notGoing: false,
    });
  };

  // for notGoing btn
  onPressNotGoing = async () => {
    if (this.state.is_going) {
      let headersList = {
        Accept: "*/*",
        "User-Agent": "Thunder Client (https://www.thunderclient.com)",
        "Content-Type": "application/json",
      };

      let bodyContent = JSON.stringify({
        session_data: {
          db_name: this.props.students_details.db_name.split(".")[0],
          session: this.props.students_details.session_resp[0]?.session_year,
        },
        event_id: this.props.eventDetails[0].id,
        p_id: this.props.students_details.student_details[0].promotion_table
          ?.id,
      });
      let response = await fetch(
        Constants.API_NODE_URL + "remove-event-participants",
        {
          method: "POST",
          body: bodyContent,
          headers: headersList,
        }
      );
      let res = await response.json();
      if (res.status == 1) {
        Toast.show({
          type: "success", // Can be 'success', 'error', 'info'
          text1: "Alert!",
          text2: res.message,
        });
        this.setState({
          is_going: false,
          notGoing: true,
        });
      }
    }
  };

  onPressBack = () => {
    this.props.navigation.goBack();
  };

  // for upcoming Btn
  onPressUpcoming = () => {
    this.setState({
      is_upcoming: true,
      is_past: false,
    });
  };
  //for upcoming Btn
  onPressPast = () => {
    this.setState({
      is_upcoming: false,
      is_past: true,
    });
  };
  // get component layout
  onLayout = (e) => {
    this.setState({
      height: e.nativeEvent.layout.height,
      width: e.nativeEvent.layout.width,
    });
  };
  // get component layout
  onLayoutApsolute = (e) => {
    this.setState({ apsoluteHeight: e.nativeEvent.layout.height });
  };
  // main component
  componentDidMount() {
    const flag_status = this.state.whos_going_list.map((e) => {
      return (
        e.reg_no ==
        this.props.students_details.student_details[0]?.promotion_table?.id
      );
    });
    if (flag_status[0]) {
      this.setState({
        is_going: true,
      });
    } else {
      this.setState({
        is_going: false,
        notGoing: true,
      });
    }
  }
  render() {
    const { is_past } = this.props.route.params;
    let row = this.state.whos_going_list.map((item, index) => {
      console.log('log--image=======>>>>>>',item.uri);
      
      return index < 5 ? (
        index == 4 ? (
          <TouchableOpacity
            style={{
              backgroundColor: "#E9E9E9",
              height: width / 7,
              width: width / 7,
              justifyContent: "center",
              alignItems: "center",
              borderRadius: 15,
            }}
          >
            <Text style={[myStyle.textBold, { fontSize: 14 }]}>
              {" "}
              {this.state.whos_going_list.length - 1 + "+"}
            </Text>
          </TouchableOpacity>
        ) : (
          <Image
            source={{ uri: item.uri }}  
            style={{
              height: width / 7,
              width: width / 7,
              marginRight: 10,
              borderRadius: 15,
            }}
          />
        )
      ) : null;
    });
    // console.log(this.props.eventDetails?.id + '_' + this.props.eventDetails?.title?.replaceAll(/\s+/g, "") + '/');
// console.log('img=================================>>>', Constants.IMAGE_NODE_URL +
//                   this.props.students_details.db_name.split(".")[0] +
//                   "/Website/Events/" + this.props.eventDetails[0]?.id + '_' + this.props.eventDetails[0]?.title?.replaceAll(/\s+/g, "") + '/' +
//                   this.props.eventDetails[0].cover_photo?.replaceAll(" ", ""),);

    return (
      <SafeAreaView style={myStyle.container}>
        <View style={myStyle.container}>
          {/* ********************************************UPCOMING EVENTS************************************** */}
          <View onLayout={(e) => this.onLayout(e)} style={{ flex: 1 }}>
            <ImageBackground
              style={{ height: 300, flex: 1 }}
              source={{
                uri:
                  Constants.IMAGE_NODE_URL +
                  this.props.students_details.db_name.split(".")[0] +
                  "/Website/Events/" + this.props.eventDetails[0]?.id + '_' + this.props.eventDetails[0]?.title?.replaceAll(/\s+/g, "") + '/' +
                  this.props.eventDetails[0].cover_photo?.replaceAll(" ", ""),
              }}
            >
              <TouchableOpacity
                onPress={() => this.props.navigation.goBack()}
                style={{
                  backgroundColor: "#333",
                  height: 40,
                  width: 40,
                  margin: 10,
                  justifyContent: "center",
                  alignItems: "center",
                  borderRadius: 40,
                }}
              >
                <Image
                  style={{
                    height: 20,
                    width: 20,
                    tintColor: "white",
                    resizeMode: "contain",
                  }}
                  source={require("../../assets/back.png")}
                />
              </TouchableOpacity>
            </ImageBackground>
          </View>

          {/* {/********************************** * BOTTOM COMPONENT **********************************} */}

          <View
            style={{
              borderTopRightRadius: 20,
              borderTopLeftRadius: 20,
              backgroundColor: Colors.backgroundColor,
              flex: 1.9,
              marginTop: 15,
              paddingHorizontal: 20,
              paddingVertical: 15,
              // backgroundColor: 'lightgreen'
            }}
          >
            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={[myStyle.textBold, { fontSize: 13, marginTop: 55 }]}>
                {"About"}{" "}
              </Text>

              <Text
                style={[
                  myStyle.textNormal,
                  { fontSize: 13, marginTop: 3, color: Colors.grayColor },
                ]}
              >
                {this.props.eventDetails[0].desc}
              </Text>

              <Text style={[myStyle.textBold, { fontSize: 13, marginTop: 30 }]}>
                {"Host"}{" "}
              </Text>

              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  marginTop: 15,
                }}
              >
                <Image
                  source={require("../../assets/host.png")}
                  style={{ height: 50, width: 50 }}
                />
                <Text
                  style={[
                    myStyle.textBold,
                    { fontSize: 13, marginLeft: 10, textAlign: "center" },
                  ]}
                >
                  {this.props.eventDetails[0].host_name}{" "}
                </Text>
              </View>

              <Text style={[myStyle.textBold, { fontSize: 13, marginTop: 22 }]}>
                {`Who's going?`}{" "}
              </Text>
              <ScrollView horizontal style={{ marginTop: 15 }}>
                {row}
              </ScrollView>

              {/* *******************************************BUTTON*************************************** */}

              {!is_past && (
                <View
                  style={{
                    flexDirection: "row",
                    marginTop: 40,
                    marginBottom: 100,
                  }}
                >
                  <TouchableOpacity
                    style={[
                      this.state.is_going ? styles.btn : styles.active_btn,
                    ]}
                    onPress={() => {
                      this.onPressGoing();
                    }}
                  >
                    <Text
                      style={[
                        myStyle.textNormal,
                        {
                          color: this.state.is_going ? "white" : Colors.blue,
                          fontSize: 14,
                        },
                      ]}
                    >
                      {"Going"}
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[
                      this.state.notGoing ? styles.btn : styles.active_btn,
                    ]}
                    onPress={() => {
                      this.onPressNotGoing();
                    }}
                  >
                    <Text
                      style={[
                        myStyle.textNormal,
                        {
                          color: this.state.notGoing ? "white" : Colors.blue,
                          fontSize: 14,
                        },
                      ]}
                    >
                      {"Not going"}
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            </ScrollView>
          </View>
          {/* ******************************************** ABSOLUTE UI ******************************************** */}
          {/* event top component */}
          <View
            onLayout={(e) => this.onLayoutApsolute(e)}
            style={[
              myStyle.myshadow,
              {
                backgroundColor: Colors.whiteText,
                position: "absolute",
                elevation: 6,
                width: "85%",
                alignSelf: "center",
                top: this.state.height - this.state.apsoluteHeight / 3,
                borderRadius: 20,
                paddingHorizontal: 10,
                paddingVertical: 8,
              },
            ]}
          >
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <View
                style={{
                  paddingHorizontal: 14,
                  paddingVertical: 8,
                  backgroundColor: Colors.blue,
                  borderRadius: 23,
                }}
              >
                <Text
                  style={[
                    myStyle.textBold,
                    { fontSize: 16, color: Colors.whiteText },
                  ]}
                >
                  {
                    monthNamesShort[
                    new Date(
                      this.props.eventDetails[0]?.event_date
                    ).getMonth()
                    ]
                  }{" "}
                  { }
                </Text>
                <Text
                  style={[
                    myStyle.textBold,
                    {
                      fontSize: 20,
                      textAlign: "center",
                      color: Colors.whiteText,
                    },
                  ]}
                >
                  {/* {new Date(this.props.eventDetails[0]?.event_date).getDate()}{" "} */}
                  {new Date(
                    this.props.eventDetails[0]?.event_date
                  ).getUTCDate()}{" "}
                </Text>
              </View>

              <View style={{ paddingLeft: 13, marginLeft: 7 }}>
                <Text
                  style={[
                    myStyle.textBold,
                    {
                      fontSize: 15,
                      color: Colors.textDarkColor,
                      marginLeft: 2,
                    },
                  ]}
                >
                  {" "}
                  {this.props.eventDetails[0]?.title}{" "}
                </Text>
                <Text
                  style={[
                    myStyle.textNormal,
                    {
                      color: Colors.grayColor,
                      fontSize: 12,
                      marginVertical: 3,
                      marginLeft: 2,
                      alignSelf: "baseline",
                      paddingHorizontal: 5,
                    },
                  ]}
                >
                  {" "}
                  {convertToAMPM(this.props.eventDetails[0]?.event_time)}{" "}
                </Text>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <Image
                    style={{
                      height: 12,
                      width: 12,
                      resizeMode: "contain",
                      marginLeft: 7,
                    }}
                    source={require("../../assets/location_red.png")}
                  />
                  <Text
                    style={[
                      myStyle.textNormal,
                      { color: Colors.grayColor, fontSize: 12 },
                    ]}
                  >
                    {" "}
                    {this.props.eventDetails[0].location}{" "}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </SafeAreaView>
    );
  }
}

const { width, height } = Dimensions.get("window");
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundColor,
  },

  btn: {
    height: 50,
    backgroundColor: Colors.blue,
    borderRadius: 18,
    paddingVertical: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
    flex: 1,
  },

  active_btn: {
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.whiteText,
    borderRadius: 18,
    alignSelf: "center",
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: Colors.blue,
    marginRight: 10,
    flex: 1,
  },
});

const mapStateToProps = (state) => {
  const common = state.indexReducer;
  const akshita = state.indexReducerAkshita;
  const jaswant = state.indexReducerJaswant;

  return {
    eventDetails: akshita.eventDetails,
    students_details: common.students_details,
  };
};

const mapDispatchToProps = (dispatch) => {
  return bindActionCreators(
    {
      setUpcomingEventList: (eventList) => setUpcomingEventList(eventList),
    },
    dispatch
  );
};

export default connect(mapStateToProps, mapDispatchToProps)(EventInfo);
